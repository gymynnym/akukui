package main

import (
	"encoding/json"
	"os"
	"path/filepath"
	"regexp"
	"slices"
	"strings"
	"testing"
)

func repoRoot(t *testing.T) string {
	t.Helper()
	wd, err := os.Getwd()
	if err != nil {
		t.Fatal(err)
	}
	return filepath.Clean(filepath.Join(wd, "..", ".."))
}

func TestStyleParityAndDistinctSources(t *testing.T) {
	root := repoRoot(t)
	registries, err := loadCatalog(root)
	if err != nil {
		t.Fatal(err)
	}
	for _, framework := range []string{"react", "astro", "svelte"} {
		byStyle := map[string][]string{}
		markups := map[string]bool{}
		themes := map[string]bool{}
		for _, entry := range registries {
			if entry.Framework != framework || entry.IsEffects {
				continue
			}
			sorted := slices.Clone(entry.Style.Components)
			slices.Sort(sorted)
			byStyle[entry.Style.ID] = sorted

			raw, err := os.ReadFile(filepath.Join(root, filepath.FromSlash(entry.Source), "components", "button."+extensions[framework]))
			if err != nil {
				t.Fatal(err)
			}
			source := string(raw)
			if !strings.Contains(source, `data-akukui="`+entry.Style.ID+`"`) {
				t.Fatalf("missing data-akukui in %s/%s", framework, entry.Style.ID)
			}
			markups[strings.ReplaceAll(source, entry.Style.ID, "style")] = true
			css, err := themeCSS(root, entry)
			if err != nil {
				t.Fatal(err)
			}
			themes[css] = true
		}
		if !slices.Contains(byStyle["basic"], "command") {
			t.Fatalf("missing command for %s", framework)
		}
		for _, style := range []string{"glass", "tactile"} {
			if !slices.Equal(byStyle["basic"], byStyle[style]) {
				t.Fatalf("component mismatch between basic and %s for %s", style, framework)
			}
		}
		if len(markups) != len(byStyle) || len(themes) != len(byStyle) {
			t.Fatalf("expected distinct button sources and themes for %s", framework)
		}
	}
}

func TestManifestValidationAndDependencyRules(t *testing.T) {
	root := repoRoot(t)
	registries, err := loadCatalog(root)
	if err != nil {
		t.Fatal(err)
	}
	for _, entry := range registries {
		m, err := loadManifest(root, entry)
		if err != nil {
			t.Fatal(err)
		}
		base := "https://ui.akuk.in/r/" + entry.Framework + "/" + entry.Style.ID + "/"
		for _, item := range m.Items {
			for _, dep := range item.RegistryDependencies {
				if !strings.HasPrefix(dep, base) || !strings.HasSuffix(dep, ".json") {
					t.Fatalf("cross-registry dependency %q in %s", dep, entry.Source)
				}
			}
		}

		raw, err := os.ReadFile(filepath.Join(root, filepath.FromSlash(entry.Source), "registry.json"))
		if err != nil {
			t.Fatal(err)
		}
		var input registryManifest
		if err := decodeStrictJSON(raw, &input); err != nil {
			t.Fatal(err)
		}
		reactUI := entry.Framework == "react" && !entry.IsEffects
		for i, item := range input.Items {
			sourceBytes, err := os.ReadFile(filepath.Join(root, filepath.FromSlash(entry.Source), filepath.FromSlash(item.Files[0].Path)))
			if err != nil {
				t.Fatal(err)
			}
			for _, dep := range []string{"@base-ui/react", "cn"} {
				if strings.Contains(string(sourceBytes), "from '"+dep) != slices.Contains(item.Dependencies, dep) {
					t.Fatalf("import mismatch for %s in %s/%s", dep, entry.Source, item.Name)
				}
			}
			badDeps := input
			badDeps.Items = slices.Clone(input.Items)
			if reactUI {
				badDeps.Items[i].Dependencies = nil
			} else {
				badDeps.Items[i].Dependencies = []string{"@base-ui/react"}
			}
			encoded, _ := json.Marshal(badDeps)
			if _, err := parseManifest(entry, encoded); err == nil {
				t.Fatalf("expected runtime dependency check to fail for %s/%s", entry.Source, item.Name)
			}
		}

		first := input.Items[0]
		badPath := first
		badPath.Files = []registryFile{{Path: "../other/button.tsx", Type: first.Files[0].Type, Target: first.Files[0].Target}}
		badTarget := first
		badTarget.Files = []registryFile{{Path: first.Files[0].Path, Type: first.Files[0].Type, Target: "../other/button.tsx"}}
		crossDep := first
		crossDep.RegistryDependencies = []string{"https://ui.akuk.in/r/react/other/theme.json"}
		for _, replacement := range [][]registryItem{{first, first}, {badPath}, {badTarget}, {crossDep}} {
			candidate := input
			candidate.Items = append(slices.Clone(replacement), input.Items[1:]...)
			encoded, _ := json.Marshal(candidate)
			if _, err := parseManifest(entry, encoded); err == nil {
				t.Fatalf("expected invalid manifest to fail for %s", entry.Source)
			}
		}
	}
}

func TestStyleUtilityAndEffectInvariants(t *testing.T) {
	root := repoRoot(t)
	registries, err := loadCatalog(root)
	if err != nil {
		t.Fatal(err)
	}
	disallowedTheme := regexp.MustCompile(`data-slot|::?(before|after)|\.group|@apply`)
	progressKeyframes := map[string]*regexp.Regexp{
		"basic":   regexp.MustCompile(`@keyframes aku-progress-indeterminate`),
		"glass":   regexp.MustCompile(`@keyframes aku-glass-progress-indeterminate`),
		"tactile": regexp.MustCompile(`@keyframes aku-tactile-progress-indeterminate`),
	}
	cssImport := regexp.MustCompile(`import .*\.css`)
	orientAttr := regexp.MustCompile(`data-\[orientation=horizontal\]:`)
	legacyOrient := regexp.MustCompile(`data-(horizontal|vertical):`)
	reducedMotion := regexp.MustCompile(`motion-reduce:animate-\[aku-starlight-sparkle-fade`)

	for _, entry := range registries {
		if !entry.IsEffects {
			css, err := themeCSS(root, entry)
			if err != nil {
				t.Fatal(err)
			}
			keyframes := progressKeyframes[entry.Style.ID]
			utilities := strings.ReplaceAll(css, `[data-slot='popover-`, `[popover-`)
			if disallowedTheme.MatchString(utilities) || (keyframes != nil && !keyframes.MatchString(css)) {
				t.Fatalf("%s theme CSS invariant failed for %s", entry.Style.ID, entry.Framework)
			}
			for _, name := range entry.Style.Components {
				codeBytes, err := os.ReadFile(filepath.Join(root, filepath.FromSlash(entry.Source), "components", name+"."+extensions[entry.Framework]))
				if err != nil {
					t.Fatal(err)
				}
				code := string(codeBytes)
				if entry.Style.ID == "glass" && !strings.Contains(code, "data-akukui") {
					t.Fatalf("missing glass style scope in %s/%s", entry.Framework, name)
				}
				if (!strings.Contains(code, "--aku-") && entry.Style.ID != "glass") || cssImport.MatchString(code) {
					t.Fatalf("%s utility invariant failed for %s/%s", entry.Style.ID, entry.Framework, name)
				}
			}
			if entry.Framework == "react" {
				for _, name := range []string{"tabs", "slider"} {
					codeBytes, err := os.ReadFile(filepath.Join(root, filepath.FromSlash(entry.Source), "components", name+".tsx"))
					if err != nil {
						t.Fatal(err)
					}
					if !orientAttr.MatchString(string(codeBytes)) || legacyOrient.MatchString(string(codeBytes)) {
						t.Fatalf("%s orientation attribute invariant failed for %s", entry.Style.ID, name)
					}
				}
			}
		}
		if entry.IsEffects {
			m, err := loadManifest(root, entry)
			if err != nil {
				t.Fatal(err)
			}
			for _, effect := range m.Items {
				if len(effect.RegistryDependencies) != 0 {
					t.Fatalf("%s must install independently for %s", effect.Name, entry.Framework)
				}
				codeBytes, err := os.ReadFile(filepath.Join(root, filepath.FromSlash(entry.Source), filepath.FromSlash(effect.Files[0].Path)))
				if err != nil {
					t.Fatal(err)
				}
				code := string(codeBytes)
				switch effect.Name {
				case "confetti":
					if len(effect.Files) != 3 || !strings.Contains(code, `aria-hidden="true"`) || !strings.Contains(code, "./confetti-renderer") {
						t.Fatalf("confetti manifest or canvas invariant failed for %s", entry.Framework)
					}
				case "firework":
					if len(effect.Files) != 3 || !strings.Contains(code, `aria-hidden="true"`) || !strings.Contains(code, "./firework-renderer") {
						t.Fatalf("firework manifest or canvas invariant failed for %s", entry.Framework)
					}
				case "starlight":
					if len(effect.Files) != 2 || !reducedMotion.MatchString(code) || !strings.Contains(code, "pointer-events-none") {
						t.Fatalf("starlight accessibility invariant failed for %s", entry.Framework)
					}
				case "wave":
					if len(effect.Files) != 3 || !strings.Contains(code, `aria-hidden="true"`) || !strings.Contains(code, "./wave-renderer") {
						t.Fatalf("wave manifest or canvas invariant failed for %s", entry.Framework)
					}
				}
			}
		}
	}
}
