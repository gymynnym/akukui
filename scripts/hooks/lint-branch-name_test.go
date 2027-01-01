package main

import (
	"strings"
	"testing"
)

func TestIsValidBranchName(t *testing.T) {
	valid := []string{
		"master",
		"feature/startup-credentials",
		"feature/ui/startup-credentials",
		"fix/windows-jp-font-metrics",
		"perf/artwork-mip-cache",
		"hotfix/soloist-crash",
		"docs/deployment",
		"chore/bump-deps",
		"refactor/playback-runtime",
		"ci/fast-forward-policy",
		"build/docs-site",
		"test/queue-repeat",
	}
	for _, name := range valid {
		if !isValidBranchName(name) {
			t.Errorf("expected %q to be valid", name)
		}
	}

	invalid := []string{
		"main",
		"develop",
		"demo",
		"feat/short-prefix",
		"feature/",
		"feature/UpperCase",
		"feature/bad--slug",
		"feature//nested",
		"feature/trailing-",
		"feature/.hidden",
		"release/v1.2",
		"release/v1.2.3",
		"unknown/branch",
	}
	for _, name := range invalid {
		if isValidBranchName(name) {
			t.Errorf("expected %q to be invalid", name)
		}
	}
}

func TestCheckPushBranches(t *testing.T) {
	sha := strings.Repeat("a", 40)
	zero := strings.Repeat("0", 40)

	t.Run("skips non-origin remotes and manual runs", func(t *testing.T) {
		input := "refs/heads/demo " + sha + " refs/heads/demo " + zero + "\n"
		for _, remote := range []string{"", "upstream", "backup"} {
			if err := checkPushBranches(remote, strings.NewReader(input)); err != nil {
				t.Fatalf("remote %q should be skipped, got %v", remote, err)
			}
		}
	})

	t.Run("allows valid branches and ignores other refs and branch deletions on origin", func(t *testing.T) {
		lines := strings.Join([]string{
			"refs/heads/master " + sha + " refs/heads/master " + sha,
			"refs/heads/local-tmp " + sha + " refs/heads/feature/clean-name " + zero,
			"refs/notes/commits " + sha + " refs/notes/commits " + zero,
			"(delete) " + zero + " refs/heads/old-bad-branch " + sha,
		}, "\n")
		if err := checkPushBranches("origin", strings.NewReader(lines)); err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})

	t.Run("rejects invalid remote branch names on origin", func(t *testing.T) {
		lines := strings.Join([]string{
			"refs/heads/master " + sha + " refs/heads/master " + sha,
			"refs/heads/demo " + sha + " refs/heads/demo " + zero,
			"refs/heads/feat/x " + sha + " refs/heads/feat/x " + zero,
		}, "\n")
		err := checkPushBranches("origin", strings.NewReader(lines))
		if err == nil {
			t.Fatal("expected error for invalid branch names")
		}
		if !strings.Contains(err.Error(), "demo") || !strings.Contains(err.Error(), "feat/x") {
			t.Fatalf("expected invalid branch names in error, got: %v", err)
		}
	})
}
