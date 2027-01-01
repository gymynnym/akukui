package main

import (
	"bytes"
	"encoding/json"
	"errors"
	"fmt"
	"io/fs"
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
	"runtime"
	"slices"
	"strings"
	"sync"
)

var (
	requiredAssets  = []string{"index.html", "404.html", "sitemap.xml", "llms.txt", "pagefind/pagefind.js"}
	locales         = []string{"en", "ko", "ja"}
	createPresetsRe = regexp.MustCompile(`data-create-presets="([^"]+)"`)
)

type styleManifest struct {
	ID         string   `json:"id"`
	Frameworks []string `json:"frameworks"`
}

type pagefindIndex struct {
	Hash      string `json:"hash"`
	Wasm      string `json:"wasm"`
	PageCount int    `json:"page_count"`
}

type pagefindEntry struct {
	Languages map[string]pagefindIndex `json:"languages"`
}

func main() {
	output, err := exec.Command("git", "rev-parse", "--show-toplevel").Output()
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
	root := strings.TrimSpace(string(output))

	if err := validateWeb(root); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
	fmt.Println("Verified static assets, registry files, Pagefind indexes and Create presets")
}

func validateWeb(root string) error {
	distDir := filepath.Join(root, "dist")
	publicDir := filepath.Join(root, "public")

	var (
		assetsErr   error
		registryErr error
		presetsErr  error
		group       sync.WaitGroup
	)

	group.Go(func() {
		assetsErr = runConcurrent(requiredAssets, func(asset string) error {
			return checkAsset(distDir, asset)
		})
	})

	group.Go(func() {
		registryErr = compareRegistryFiles(publicDir, distDir)
	})

	group.Go(func() {
		presets, err := catalogPresets(filepath.Join(root, "registry", "styles"))
		if err != nil {
			presetsErr = err
			return
		}
		var (
			presetAssetsErr error
			pagefindErr     error
			nested          sync.WaitGroup
		)
		nested.Go(func() {
			presetAssetsErr = runConcurrent(presets, func(preset string) error {
				return checkAsset(distDir, preset)
			})
		})
		nested.Go(func() {
			pagefindErr = checkPagefindAndCreatePages(distDir, presets)
		})
		nested.Wait()
		presetsErr = joinSortedErrors(presetAssetsErr, pagefindErr)
	})

	group.Wait()
	return joinSortedErrors(assetsErr, registryErr, presetsErr)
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

	return joinSortedErrors(errs...)
}

func joinSortedErrors(errs ...error) error {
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

func checkAsset(distDir, relPath string) error {
	cleaned := strings.TrimPrefix(relPath, "/")
	fullPath := filepath.Join(distDir, filepath.FromSlash(cleaned))
	info, err := os.Stat(fullPath)
	if err != nil {
		return fmt.Errorf("missing asset %s: %w", relPath, err)
	}
	if !info.Mode().IsRegular() || info.Size() == 0 {
		return fmt.Errorf("asset must be a non-empty file: %s", relPath)
	}
	return nil
}

func listRegistryJSON(baseDir string) ([]string, error) {
	registryDir := filepath.Join(baseDir, "r")
	var files []string
	err := filepath.WalkDir(registryDir, func(path string, entry fs.DirEntry, walkErr error) error {
		if walkErr != nil {
			return walkErr
		}
		if entry.IsDir() || filepath.Ext(entry.Name()) != ".json" {
			return nil
		}
		rel, err := filepath.Rel(baseDir, path)
		if err != nil {
			return err
		}
		files = append(files, filepath.ToSlash(rel))
		return nil
	})
	if err != nil {
		return nil, err
	}
	slices.Sort(files)
	return files, nil
}

func compareRegistryFiles(publicDir, distDir string) error {
	var (
		publicFiles []string
		distFiles   []string
		publicErr   error
		distErr     error
		group       sync.WaitGroup
	)
	group.Go(func() {
		publicFiles, publicErr = listRegistryJSON(publicDir)
	})
	group.Go(func() {
		distFiles, distErr = listRegistryJSON(distDir)
	})
	group.Wait()

	if publicErr != nil {
		return fmt.Errorf("list public registry files: %w", publicErr)
	}
	if len(publicFiles) == 0 {
		return fmt.Errorf("no registry JSON files found under %s", filepath.Join(publicDir, "r"))
	}
	if distErr != nil {
		return fmt.Errorf("list dist registry files: %w", distErr)
	}
	if !slices.Equal(distFiles, publicFiles) {
		return fmt.Errorf("dist registry file list does not match public: got %v, want %v", distFiles, publicFiles)
	}

	return runConcurrent(publicFiles, func(rel string) error {
		relNative := filepath.FromSlash(rel)
		publicContent, err := os.ReadFile(filepath.Join(publicDir, relNative))
		if err != nil {
			return fmt.Errorf("read public file %s: %w", rel, err)
		}
		distContent, err := os.ReadFile(filepath.Join(distDir, relNative))
		if err != nil {
			return fmt.Errorf("read dist file %s: %w", rel, err)
		}
		if !bytes.Equal(publicContent, distContent) {
			return fmt.Errorf("dist registry file differs from public: %s", rel)
		}
		return nil
	})
}

func catalogPresets(stylesRoot string) ([]string, error) {
	entries, err := os.ReadDir(stylesRoot)
	if err != nil {
		return nil, fmt.Errorf("read styles directory: %w", err)
	}

	var presets []string
	for _, entry := range entries {
		if !entry.IsDir() {
			continue
		}
		manifestPath := filepath.Join(stylesRoot, entry.Name(), "style.json")
		raw, err := os.ReadFile(manifestPath)
		if err != nil {
			return nil, fmt.Errorf("read %s: %w", manifestPath, err)
		}
		var style styleManifest
		if err := json.Unmarshal(raw, &style); err != nil {
			return nil, fmt.Errorf("parse %s: %w", manifestPath, err)
		}
		if style.ID == "" || style.ID == "effects" || style.ID != entry.Name() {
			return nil, fmt.Errorf("%s: invalid style ID %q", manifestPath, style.ID)
		}
		if len(style.Frameworks) == 0 {
			return nil, fmt.Errorf("%s: frameworks must not be empty", manifestPath)
		}
		for _, framework := range style.Frameworks {
			presets = append(presets, fmt.Sprintf("/r/%s/%s/preset.json", framework, style.ID))
		}
	}

	slices.Sort(presets)
	return presets, nil
}

func checkPagefindAndCreatePages(distDir string, presets []string) error {
	entryPath := filepath.Join(distDir, "pagefind", "pagefind-entry.json")
	raw, err := os.ReadFile(entryPath)
	if err != nil {
		return fmt.Errorf("read Pagefind entry: %w", err)
	}

	var entry pagefindEntry
	if err := json.Unmarshal(raw, &entry); err != nil {
		return fmt.Errorf("parse Pagefind entry: %w", err)
	}

	return runConcurrent(locales, func(locale string) error {
		index, ok := entry.Languages[locale]
		if !ok || index.PageCount <= 0 {
			return fmt.Errorf("empty Pagefind index for %s", locale)
		}
		if index.Hash == "" {
			return fmt.Errorf("missing Pagefind hash for %s", locale)
		}
		if err := checkAsset(distDir, fmt.Sprintf("pagefind/pagefind.%s.pf_meta", index.Hash)); err != nil {
			return err
		}
		wasm := index.Wasm
		if wasm == "" {
			wasm = "unknown"
		}
		if err := checkAsset(distDir, fmt.Sprintf("pagefind/wasm.%s.pagefind", wasm)); err != nil {
			return err
		}

		createPath := filepath.Join(distDir, locale, "create", "index.html")
		htmlBytes, err := os.ReadFile(createPath)
		if err != nil {
			return fmt.Errorf("read create page for %s: %w", locale, err)
		}
		match := createPresetsRe.FindStringSubmatch(string(htmlBytes))
		if len(match) < 2 {
			return fmt.Errorf("create presets mismatch for %s: missing data-create-presets attribute", locale)
		}
		links := strings.Split(match[1], ",")
		slices.Sort(links)
		if !slices.Equal(links, presets) {
			return fmt.Errorf("create presets mismatch for %s: got %v, want %v", locale, links, presets)
		}
		return nil
	})
}
