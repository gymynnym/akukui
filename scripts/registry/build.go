package main

import (
	"bytes"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/url"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"slices"
	"strings"
	"sync"
)

const (
	registryName     = "akukui"
	registryHomepage = "https://ui.akuk.in"
)

var (
	extensions    = map[string]string{"react": "tsx", "astro": "astro", "svelte": "svelte"}
	reservedNames = map[string]bool{"theme": true, "preset": true, "index": true, "registry": true}
)

type styleMeta struct {
	ID         string   `json:"id"`
	Frameworks []string `json:"frameworks"`
	Components []string `json:"components"`
}

type registryEntry struct {
	Framework string
	Style     styleMeta
	IsEffects bool
	Dir       string
	Source    string
	Output    string
}

type registryFile struct {
	Path   string `json:"path"`
	Type   string `json:"type"`
	Target string `json:"target"`
}

type registryItem struct {
	Name                 string         `json:"name"`
	Title                string         `json:"title,omitempty"`
	Type                 string         `json:"type"`
	Dependencies         []string       `json:"dependencies,omitempty"`
	RegistryDependencies []string       `json:"registryDependencies"`
	Files                []registryFile `json:"files"`
}

type registryManifest struct {
	Name     string         `json:"name"`
	Homepage string         `json:"homepage"`
	Items    []registryItem `json:"items"`
}

func main() {
	if len(os.Args) != 2 {
		fmt.Fprintln(os.Stderr, "usage: registry <build|validate>")
		os.Exit(1)
	}
	output, err := exec.Command("git", "rev-parse", "--show-toplevel").Output()
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
	root := strings.TrimSpace(string(output))

	switch os.Args[1] {
	case "build":
		err = buildRegistries(root)
	case "validate":
		err = validateRegistries(root)
	default:
		err = fmt.Errorf("unknown registry command: %s", os.Args[1])
	}
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}

func decodeStrictJSON(raw []byte, dst any) error {
	dec := json.NewDecoder(bytes.NewReader(raw))
	dec.DisallowUnknownFields()
	if err := dec.Decode(dst); err != nil {
		return err
	}
	if err := dec.Decode(&struct{}{}); err != io.EOF {
		return errors.New("unexpected trailing JSON data")
	}
	return nil
}

func loadCatalog(root string) ([]registryEntry, error) {
	stylesRoot := filepath.Join(root, "registry", "styles")
	dirEntries, err := os.ReadDir(stylesRoot)
	if err != nil {
		return nil, fmt.Errorf("read styles directory: %w", err)
	}

	var registries []registryEntry
	appendEntries := func(dir string, meta styleMeta, isEffects bool) error {
		if len(meta.Frameworks) == 0 || len(meta.Components) == 0 {
			return fmt.Errorf("%s: frameworks and components must not be empty", dir)
		}
		for _, framework := range meta.Frameworks {
			if _, ok := extensions[framework]; !ok {
				return fmt.Errorf("%s: unsupported framework %q", dir, framework)
			}
			registries = append(registries, registryEntry{
				Framework: framework,
				Style:     meta,
				IsEffects: isEffects,
				Dir:       dir,
				Source:    dir + "/" + framework,
				Output:    "public/r/" + framework + "/" + meta.ID,
			})
		}
		return nil
	}

	for _, entry := range dirEntries {
		if !entry.IsDir() {
			continue
		}
		dir := "registry/styles/" + entry.Name()
		raw, err := os.ReadFile(filepath.Join(root, filepath.FromSlash(dir), "style.json"))
		if err != nil {
			return nil, fmt.Errorf("read %s/style.json: %w", dir, err)
		}
		var meta styleMeta
		if err := json.Unmarshal(raw, &meta); err != nil {
			return nil, fmt.Errorf("parse %s/style.json: %w", dir, err)
		}
		if meta.ID == "effects" || meta.ID != entry.Name() {
			return nil, fmt.Errorf("%s: style ID must match directory name", dir)
		}
		if err := appendEntries(dir, meta, false); err != nil {
			return nil, err
		}
	}

	effectsRaw, err := os.ReadFile(filepath.Join(root, "registry", "effects", "effects.json"))
	if err != nil {
		return nil, fmt.Errorf("read registry/effects/effects.json: %w", err)
	}
	var effects styleMeta
	if err := json.Unmarshal(effectsRaw, &effects); err != nil {
		return nil, fmt.Errorf("parse registry/effects/effects.json: %w", err)
	}
	if effects.ID != "effects" {
		return nil, fmt.Errorf("registry/effects/effects.json: invalid id %q", effects.ID)
	}
	if err := appendEntries("registry/effects", effects, true); err != nil {
		return nil, err
	}
	return registries, nil
}

func themeCSS(root string, entry registryEntry) (string, error) {
	if entry.IsEffects {
		return "", nil
	}
	paths := []string{
		filepath.Join(root, "registry", "shared", "tokens.css"),
		filepath.Join(root, filepath.FromSlash(entry.Dir), "tokens.css"),
	}
	for _, name := range entry.Style.Components {
		local := filepath.Join(root, filepath.FromSlash(entry.Dir), name+".css")
		if _, err := os.Stat(local); err == nil {
			paths = append(paths, local)
		}
	}
	parts := make([]string, len(paths))
	for i, path := range paths {
		content, err := os.ReadFile(path)
		if err != nil {
			return "", fmt.Errorf("read theme css %s: %w", path, err)
		}
		parts[i] = string(content)
	}
	return strings.Join(parts, "\n"), nil
}

func loadManifest(root string, entry registryEntry) (registryManifest, error) {
	raw, err := os.ReadFile(filepath.Join(root, filepath.FromSlash(entry.Source), "registry.json"))
	if err != nil {
		return registryManifest{}, fmt.Errorf("read %s/registry.json: %w", entry.Source, err)
	}
	return parseManifest(entry, raw)
}

func componentDependencies(entry registryEntry, _ string) (packages, local []string) {
	if entry.IsEffects {
		return nil, nil
	}
	local = []string{"./theme.json"}
	if entry.Framework != "react" {
		return nil, local
	}
	if entry.Style.ID == "glass" {
		return []string{"@base-ui/react", "cn"}, local
	}
	return []string{"@base-ui/react"}, local
}

func parseManifest(entry registryEntry, raw []byte) (registryManifest, error) {
	var input registryManifest
	if err := decodeStrictJSON(raw, &input); err != nil {
		return registryManifest{}, fmt.Errorf("%s: %w", entry.Source, err)
	}
	if input.Name != registryName || input.Homepage != registryHomepage {
		return registryManifest{}, fmt.Errorf("%s: unexpected registry name or homepage", entry.Source)
	}

	seen := make(map[string]bool, len(input.Items))
	names := make([]string, 0, len(input.Items))
	for _, item := range input.Items {
		if item.Name == "" || reservedNames[item.Name] || seen[item.Name] {
			return registryManifest{}, fmt.Errorf("%s: duplicate or invalid component %q", entry.Source, item.Name)
		}
		seen[item.Name] = true
		names = append(names, item.Name)
	}
	if len(names) != len(entry.Style.Components) {
		return registryManifest{}, fmt.Errorf("%s: component list mismatch", entry.Source)
	}
	for _, expected := range entry.Style.Components {
		if !seen[expected] {
			return registryManifest{}, fmt.Errorf("%s: missing component %q", entry.Source, expected)
		}
	}

	expectedType := "registry:ui"
	if entry.Framework == "astro" {
		expectedType = "registry:component"
	}
	expectedFileType := "registry:file"
	if entry.Framework == "svelte" {
		expectedFileType = "registry:ui"
	}
	for _, item := range input.Items {
		filenames := []string{item.Name + "." + extensions[entry.Framework]}
		if entry.IsEffects {
			filenames = append(filenames, item.Name+".css")
			if len(item.Files) == 3 {
				filenames = append(filenames, item.Name+"-renderer.ts")
			}
		}
		if item.Title == "" || item.Type != expectedType || len(item.Files) != len(filenames) {
			return registryManifest{}, fmt.Errorf("%s: invalid metadata for %s", entry.Source, item.Name)
		}
		packages, local := componentDependencies(entry, item.Name)
		if !slices.Equal(item.Dependencies, packages) || !slices.Equal(item.RegistryDependencies, local) {
			return registryManifest{}, fmt.Errorf("%s: invalid dependencies for %s", entry.Source, item.Name)
		}
		for i, file := range item.Files {
			filename := filenames[i]
			target := "@ui/" + filename
			if entry.Framework == "svelte" {
				target = filename
			}
			if file.Path != "components/"+filename || file.Target != target || file.Type != expectedFileType {
				return registryManifest{}, fmt.Errorf("%s: invalid file entry for %s", entry.Source, item.Name)
			}
		}

	}

	items := slices.Clone(input.Items)
	if !entry.IsEffects {
		themeTarget := "src/akukui.css"
		if entry.Framework == "svelte" {
			themeTarget = "~/src/akukui.css"
		}
		presetDeps := make([]string, len(names))
		for i, name := range names {
			presetDeps[i] = "./" + name + ".json"
		}
		items = append(items,
			registryItem{
				Name:                 "theme",
				Type:                 "registry:theme",
				RegistryDependencies: []string{},
				Files:                []registryFile{{Path: "akukui.css", Type: "registry:file", Target: themeTarget}},
			},
			registryItem{
				Name:                 "preset",
				Type:                 "registry:block",
				RegistryDependencies: presetDeps,
				Files:                []registryFile{},
			},
		)
	}

	baseURL, err := url.Parse(fmt.Sprintf("%s/r/%s/%s/", input.Homepage, entry.Framework, entry.Style.ID))
	if err != nil {
		return registryManifest{}, err
	}
	for i := range items {
		resolved := make([]string, len(items[i].RegistryDependencies))
		for j, dep := range items[i].RegistryDependencies {
			ref, err := url.Parse(dep)
			if err != nil {
				return registryManifest{}, fmt.Errorf("%s: invalid dependency %q: %w", entry.Source, dep, err)
			}
			resolved[j] = baseURL.ResolveReference(ref).String()
		}
		items[i].RegistryDependencies = resolved
		if items[i].Files == nil {
			items[i].Files = []registryFile{}
		}
	}

	return registryManifest{Name: input.Name, Homepage: input.Homepage, Items: items}, nil
}

func buildRegistries(root string) error {
	registries, err := loadCatalog(root)
	if err != nil {
		return err
	}
	staging, err := os.MkdirTemp(root, ".registry-")
	if err != nil {
		return fmt.Errorf("create staging directory: %w", err)
	}
	defer os.RemoveAll(staging)

	packageJSON, err := os.ReadFile(filepath.Join(root, "package.json"))
	if err != nil {
		return fmt.Errorf("read package.json: %w", err)
	}

	if err := runConcurrent(registries, func(entry registryEntry) error {
		return buildRegistry(root, staging, packageJSON, entry)
	}); err != nil {
		return err
	}

	publicDir := filepath.Join(root, "public")
	if err := os.MkdirAll(publicDir, 0o755); err != nil {
		return err
	}
	target := filepath.Join(publicDir, "r")
	if err := os.RemoveAll(target); err != nil {
		return err
	}
	if err := os.Rename(filepath.Join(staging, "public", "r"), target); err != nil {
		return err
	}
	for _, entry := range registries {
		fmt.Println("Built", entry.Output)
	}
	return nil
}

func buildRegistry(root, staging string, packageJSON []byte, entry registryEntry) error {
	data, err := loadManifest(root, entry)
	if err != nil {
		return err
	}
	css, err := themeCSS(root, entry)
	if err != nil {
		return err
	}

	cwd := filepath.Join(staging, filepath.FromSlash(entry.Source))
	if err := os.MkdirAll(filepath.Join(cwd, "components"), 0o755); err != nil {
		return err
	}
	if err := os.WriteFile(filepath.Join(cwd, "package.json"), packageJSON, 0o644); err != nil {
		return err
	}

	sourceDir := filepath.Join(root, filepath.FromSlash(entry.Source))
	for _, item := range data.Items {
		if item.Name == "theme" {
			continue
		}
		for _, file := range item.Files {
			relPath := filepath.FromSlash(file.Path)
			content, err := os.ReadFile(filepath.Join(sourceDir, relPath))
			if err != nil {
				return err
			}
			if err := os.WriteFile(filepath.Join(cwd, relPath), content, 0o644); err != nil {
				return err
			}
		}
	}

	if err := os.WriteFile(filepath.Join(cwd, "akukui.css"), []byte(css), 0o644); err != nil {
		return err
	}
	var manifestBuf bytes.Buffer
	enc := json.NewEncoder(&manifestBuf)
	enc.SetEscapeHTML(false)
	if err := enc.Encode(data); err != nil {
		return err
	}
	if err := os.WriteFile(filepath.Join(cwd, "registry.json"), manifestBuf.Bytes(), 0o644); err != nil {
		return err
	}

	outputRel, err := filepath.Rel(cwd, filepath.Join(staging, filepath.FromSlash(entry.Output)))
	if err != nil {
		return err
	}
	cli, args := "shadcn", []string{"build", "--output", outputRel}
	if entry.Framework == "svelte" {
		cli, args = "shadcn-svelte", []string{"registry", "build", "--output", outputRel}
	}

	cmd := exec.Command(filepath.Join(root, "node_modules", ".bin", cli), args...)
	cmd.Dir = cwd
	if combined, err := cmd.CombinedOutput(); err != nil {
		return fmt.Errorf("%s: %s failed: %w\n%s", entry.Output, cli, err, strings.TrimSpace(string(combined)))
	}
	return nil
}

func runConcurrent[T any](items []T, check func(T) error) error {
	if len(items) == 0 {
		return nil
	}
	workers := min(len(items), runtime.GOMAXPROCS(0))
	jobs := make(chan int, workers)
	errs := make([]error, len(items))

	var group sync.WaitGroup
	for range workers {
		group.Go(func() {
			for i := range jobs {
				errs[i] = check(items[i])
			}
		})
	}
	for i := range items {
		jobs <- i
	}
	close(jobs)
	group.Wait()

	var messages []string
	for _, err := range errs {
		if err == nil {
			continue
		}
		for line := range strings.SplitSeq(err.Error(), "\n") {
			if line != "" {
				messages = append(messages, line)
			}
		}
	}
	if len(messages) == 0 {
		return nil
	}
	slices.Sort(messages)
	return errors.New(strings.Join(messages, "\n"))
}
