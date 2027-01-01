package main

import (
	"fmt"
	"os"
	"path/filepath"
	"slices"
)

const (
	shadcnItemSchemaURL       = "https://ui.shadcn.com/schema/registry-item.json"
	shadcnSvelteItemSchemaURL = "https://shadcn-svelte.com/schema/registry-item.json"
)

type svelteIndexEntry struct {
	Name                 string   `json:"name"`
	Title                string   `json:"title,omitempty"`
	Type                 string   `json:"type"`
	Dependencies         []string `json:"dependencies,omitempty"`
	DevDependencies      []string `json:"devDependencies,omitempty"`
	RegistryDependencies []string `json:"registryDependencies,omitempty"`
	RelativeURL          string   `json:"relativeUrl"`
}

type builtFile struct {
	Path    string `json:"path,omitempty"`
	Target  string `json:"target"`
	Type    string `json:"type"`
	Content string `json:"content"`
}

type builtItem struct {
	Schema               string      `json:"$schema"`
	Name                 string      `json:"name"`
	Title                string      `json:"title,omitempty"`
	Type                 string      `json:"type"`
	Dependencies         []string    `json:"dependencies,omitempty"`
	DevDependencies      []string    `json:"devDependencies,omitempty"`
	RegistryDependencies []string    `json:"registryDependencies,omitempty"`
	Files                []builtFile `json:"files"`
}

func validateRegistries(root string) error {
	registries, err := loadCatalog(root)
	if err != nil {
		return err
	}
	if err := runConcurrent(registries, func(entry registryEntry) error {
		return validateRegistry(root, entry)
	}); err != nil {
		return err
	}
	for _, entry := range registries {
		fmt.Println("Validated", entry.Output)
	}
	return nil
}

func validateRegistry(root string, entry registryEntry) error {
	expected, err := loadManifest(root, entry)
	if err != nil {
		return err
	}
	css, err := themeCSS(root, entry)
	if err != nil {
		return err
	}

	outputDir := filepath.Join(root, filepath.FromSlash(entry.Output))
	indexName := "registry.json"
	if entry.Framework == "svelte" {
		indexName = "index.json"
	}
	indexRaw, err := os.ReadFile(filepath.Join(outputDir, indexName))
	if err != nil {
		return fmt.Errorf("%s: read %s: %w", entry.Output, indexName, err)
	}
	if err := validateIndex(entry, indexRaw, expected); err != nil {
		return err
	}

	dirEntries, err := os.ReadDir(outputDir)
	if err != nil {
		return fmt.Errorf("%s: read output directory: %w", entry.Output, err)
	}
	actualFiles := make([]string, len(dirEntries))
	for i, d := range dirEntries {
		actualFiles[i] = d.Name()
	}
	expectedFiles := make([]string, 0, len(expected.Items)+1)
	expectedFiles = append(expectedFiles, indexName)
	for _, item := range expected.Items {
		expectedFiles = append(expectedFiles, item.Name+".json")
	}
	slices.Sort(actualFiles)
	slices.Sort(expectedFiles)
	if !slices.Equal(actualFiles, expectedFiles) {
		return fmt.Errorf("%s: output files mismatch: got %v, want %v", entry.Output, actualFiles, expectedFiles)
	}

	sourceDir := filepath.Join(root, filepath.FromSlash(entry.Source))
	return runConcurrent(expected.Items, func(item registryItem) error {
		return validateItem(entry, outputDir, sourceDir, css, item)
	})
}

func validateIndex(entry registryEntry, raw []byte, expected registryManifest) error {
	if entry.Framework == "svelte" {
		var entries []svelteIndexEntry
		if err := decodeStrictJSON(raw, &entries); err != nil {
			return fmt.Errorf("%s/index.json: %w", entry.Output, err)
		}
		if len(entries) != len(expected.Items) {
			return fmt.Errorf("%s/index.json: item count mismatch", entry.Output)
		}
		for i, got := range entries {
			want := expected.Items[i]
			if got.Name != want.Name || got.Title != want.Title || got.Type != want.Type ||
				got.RelativeURL != want.Name+".json" ||
				!slices.Equal(got.Dependencies, want.Dependencies) ||
				len(got.DevDependencies) != 0 ||
				!slices.Equal(got.RegistryDependencies, want.RegistryDependencies) {
				return fmt.Errorf("%s/index.json: entry %s does not match manifest", entry.Output, want.Name)
			}
		}
		return nil
	}

	var got registryManifest
	if err := decodeStrictJSON(raw, &got); err != nil {
		return fmt.Errorf("%s/registry.json: %w", entry.Output, err)
	}
	if got.Name != expected.Name || got.Homepage != expected.Homepage || len(got.Items) != len(expected.Items) {
		return fmt.Errorf("%s/registry.json: header or item count mismatch", entry.Output)
	}
	for i, item := range got.Items {
		want := expected.Items[i]
		if item.Name != want.Name || item.Title != want.Title || item.Type != want.Type ||
			!slices.Equal(item.Dependencies, want.Dependencies) ||
			!slices.Equal(item.RegistryDependencies, want.RegistryDependencies) ||
			!slices.Equal(item.Files, want.Files) {
			return fmt.Errorf("%s/registry.json: item %s does not match manifest", entry.Output, want.Name)
		}
	}
	return nil
}

func validateItem(entry registryEntry, outputDir, sourceDir, css string, item registryItem) error {
	relPath := entry.Output + "/" + item.Name + ".json"
	raw, err := os.ReadFile(filepath.Join(outputDir, item.Name+".json"))
	if err != nil {
		return fmt.Errorf("%s: %w", relPath, err)
	}
	var got builtItem
	if err := decodeStrictJSON(raw, &got); err != nil {
		return fmt.Errorf("%s: %w", relPath, err)
	}

	wantSchema := shadcnItemSchemaURL
	if entry.Framework == "svelte" {
		wantSchema = shadcnSvelteItemSchemaURL
	}
	if got.Schema != wantSchema || got.Name != item.Name || got.Title != item.Title || got.Type != item.Type ||
		!slices.Equal(got.RegistryDependencies, item.RegistryDependencies) ||
		!slices.Equal(got.Dependencies, item.Dependencies) ||
		len(got.DevDependencies) != 0 {
		return fmt.Errorf("%s: metadata mismatch", relPath)
	}

	wantFiles := make([]builtFile, len(item.Files))
	for i, file := range item.Files {
		content := css
		if item.Name != "theme" {
			sourceBytes, err := os.ReadFile(filepath.Join(sourceDir, filepath.FromSlash(file.Path)))
			if err != nil {
				return fmt.Errorf("%s: read source %s: %w", relPath, file.Path, err)
			}
			content = string(sourceBytes)
		}
		filePath := file.Path
		if entry.Framework == "svelte" {
			filePath = ""
		}
		wantFiles[i] = builtFile{Path: filePath, Target: file.Target, Type: file.Type, Content: content}
	}
	if !slices.Equal(got.Files, wantFiles) {
		return fmt.Errorf("%s: embedded files do not match catalog", relPath)
	}
	return nil
}
