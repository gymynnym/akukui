package main

import (
	"bytes"
	"fmt"
	"os"
	"regexp"
	"unicode"
	"unicode/utf8"

	"github.com/yuin/goldmark/ast"
	"github.com/yuin/goldmark/text"
)

var inlineDelimiters = regexp.MustCompile("\\\\.|`+|\\*+|_+|~~")

func checkMarkdownDelimiters(root string) error {
	return checkMarkdownFiles(root, func(source, path string) ([]string, error) {
		content, err := os.ReadFile(path)
		if err != nil {
			return nil, err
		}
		issues := unrenderedDelimiters(content)
		for i, issue := range issues {
			issues[i] = source + ":" + issue
		}
		return issues, nil
	})
}

func unrenderedDelimiters(source []byte) []string {
	root := githubMarkdown.Parser().Parse(text.NewReader(source))
	var issues []string
	_ = ast.Walk(root, func(node ast.Node, entering bool) (ast.WalkStatus, error) {
		if !entering {
			return ast.WalkContinue, nil
		}
		if node.Kind() == ast.KindCodeSpan {
			return ast.WalkSkipChildren, nil
		}
		text, ok := node.(*ast.Text)
		if !ok || text.IsRaw() {
			return ast.WalkContinue, nil
		}
		segment := text.Segment
		for _, match := range inlineDelimiters.FindAllIndex(source[segment.Start:segment.Stop], -1) {
			start, end := segment.Start+match[0], segment.Start+match[1]
			if source[start] == '\\' {
				continue
			}
			if !looksLikeDelimiter(source, start, end) {
				continue
			}
			line := bytes.Count(source[:start], []byte{'\n'}) + 1
			lineStart := bytes.LastIndexByte(source[:start], '\n') + 1
			column := utf8.RuneCount(source[lineStart:start]) + 1
			issues = append(issues, fmt.Sprintf("%d:%d: unrendered Markdown delimiter %q. Check pairing and spacing or escape the literal.", line, column, source[start:end]))
		}
		return ast.WalkContinue, nil
	})
	return issues
}

func looksLikeDelimiter(source []byte, start, end int) bool {
	marker := rune(source[start])
	if marker == '`' {
		return true
	}
	before, _ := utf8.DecodeLastRune(source[:start])
	after, _ := utf8.DecodeRune(source[end:])
	if before == marker || after == marker {
		return true
	}
	isWord := func(r rune) bool {
		return unicode.IsLetter(r) || unicode.IsNumber(r)
	}
	return isWord(before) != isWord(after)
}
