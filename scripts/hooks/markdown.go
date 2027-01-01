package main

import (
	"fmt"
	"os"
	"path/filepath"
	"strings"

	"github.com/yuin/goldmark"
	"github.com/yuin/goldmark/extension"
	renderer "github.com/yuin/goldmark/renderer/html"
)

var githubMarkdown = goldmark.New(
	goldmark.WithExtensions(extension.GFM),
	goldmark.WithRendererOptions(renderer.WithUnsafe()),
)

func checkMarkdownFiles(root string, check func(source, path string) ([]string, error)) error {
	paths, err := repositoryFiles(root, "validation", func(name string) bool {
		ext := strings.ToLower(filepath.Ext(name))
		return ext == ".md" || ext == ".mdx" || ext == ".markdown"
	})
	if err != nil {
		return err
	}
	failures, err := checkFiles(paths, func(rel string) ([]string, error) {
		source := filepath.FromSlash(rel)
		issues, err := check(source, filepath.Join(root, source))
		if os.IsNotExist(err) {
			return nil, nil
		}
		return issues, err
	})
	if err != nil {
		return err
	}
	if len(failures) > 0 {
		return fmt.Errorf("Markdown validation failed\n%s", strings.Join(failures, "\n"))
	}
	return nil
}
