package main

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func writeFixtureFile(t *testing.T, path, content string) {
	t.Helper()
	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(path, []byte(content), 0o644); err != nil {
		t.Fatal(err)
	}
}

func setupValidWeb(t *testing.T) string {
	t.Helper()
	root := t.TempDir()

	writeFixtureFile(t, filepath.Join(root, "registry/styles/basic/style.json"), `{"id":"basic","frameworks":["react","astro"]}`)

	for _, preset := range []string{"r/react/basic/preset.json", "r/astro/basic/preset.json"} {
		writeFixtureFile(t, filepath.Join(root, "public", preset), `{"name":"preset"}`)
		writeFixtureFile(t, filepath.Join(root, "dist", preset), `{"name":"preset"}`)
	}

	for _, asset := range []string{
		"dist/index.html",
		"dist/404.html",
		"dist/sitemap.xml",
		"dist/llms.txt",
		"dist/pagefind/pagefind.js",
		"dist/pagefind/pagefind.en_hash.pf_meta",
		"dist/pagefind/wasm.en.pagefind",
		"dist/pagefind/pagefind.ko_hash.pf_meta",
		"dist/pagefind/pagefind.ja_hash.pf_meta",
		"dist/pagefind/wasm.unknown.pagefind",
	} {
		writeFixtureFile(t, filepath.Join(root, asset), "ok")
	}

	writeFixtureFile(
		t,
		filepath.Join(root, "dist/pagefind/pagefind-entry.json"),
		`{"languages":{"en":{"hash":"en_hash","wasm":"en","page_count":10},"ko":{"hash":"ko_hash","wasm":null,"page_count":10},"ja":{"hash":"ja_hash","wasm":null,"page_count":10}}}`,
	)

	createHTML := `<div data-create-presets="/r/astro/basic/preset.json,/r/react/basic/preset.json"></div>`
	for _, locale := range []string{"en", "ko", "ja"} {
		writeFixtureFile(t, filepath.Join(root, "dist", locale, "create/index.html"), createHTML)
	}

	return root
}

func TestValidateWebSuccess(t *testing.T) {
	root := setupValidWeb(t)
	if err := validateWeb(root); err != nil {
		t.Fatalf("expected valid web build to pass, got error: %v", err)
	}
}

func TestValidateWebMissingAsset(t *testing.T) {
	root := setupValidWeb(t)
	if err := os.Remove(filepath.Join(root, "dist/404.html")); err != nil {
		t.Fatal(err)
	}
	err := validateWeb(root)
	if err == nil || !strings.Contains(err.Error(), "404.html") {
		t.Fatalf("expected missing 404.html error, got: %v", err)
	}
}

func TestValidateWebRegistryContentMismatch(t *testing.T) {
	root := setupValidWeb(t)
	writeFixtureFile(t, filepath.Join(root, "dist/r/react/basic/preset.json"), `{"name":"changed"}`)
	err := validateWeb(root)
	if err == nil || !strings.Contains(err.Error(), "differs from public") {
		t.Fatalf("expected registry mismatch error, got: %v", err)
	}
}

func TestValidateWebEmptyPagefindIndex(t *testing.T) {
	root := setupValidWeb(t)
	writeFixtureFile(
		t,
		filepath.Join(root, "dist/pagefind/pagefind-entry.json"),
		`{"languages":{"en":{"hash":"en_hash","wasm":"en","page_count":0},"ko":{"hash":"ko_hash","wasm":null,"page_count":10},"ja":{"hash":"ja_hash","wasm":null,"page_count":10}}}`,
	)
	err := validateWeb(root)
	if err == nil || !strings.Contains(err.Error(), "empty Pagefind index for en") {
		t.Fatalf("expected empty Pagefind index error, got: %v", err)
	}
}

func TestValidateWebCreatePresetMismatch(t *testing.T) {
	root := setupValidWeb(t)
	writeFixtureFile(t, filepath.Join(root, "dist/ko/create/index.html"), `<div data-create-presets="/r/react/basic/preset.json"></div>`)
	err := validateWeb(root)
	if err == nil || !strings.Contains(err.Error(), "create presets mismatch for ko") {
		t.Fatalf("expected create presets mismatch error, got: %v", err)
	}
}
