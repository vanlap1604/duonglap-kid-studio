//go:build windows

package main

import (
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"syscall"
	"time"

	"github.com/jchv/go-webview2"
)

func openDesktopWindow(url string) {
	// Primary: Native Windows desktop window powered by WebView2 (no browser bar, no install)
	w := webview2.NewWithOptions(webview2.WebViewOptions{
		Debug:     false,
		AutoFocus: true,
		WindowOptions: webview2.WindowOptions{
			Title:  "DuongLap Kid Studio — Học Toán Tiểu Học",
			Width:  1240,
			Height: 820,
			IconId: 1,
			Center: true,
		},
	})
	if w != nil {
		defer w.Destroy()
		w.SetSize(960, 660, webview2.HintMin)
		w.Navigate(url)
		w.Run()
		return
	}

	// Fallback: Launch Microsoft Edge / Chrome in standalone --app window mode
	if openBrowserAppMode(url) {
		return
	}

	// Final fallback: Default Windows browser
	cmd := exec.Command("rundll32", "url.dll,FileProtocolHandler", url)
	cmd.SysProcAttr = &syscall.SysProcAttr{HideWindow: true}
	_ = cmd.Start()
	// Keep local server alive while user studies
	for {
		time.Sleep(time.Hour)
	}
}

func openBrowserAppMode(url string) bool {
	candidates := []string{
		filepath.Join(os.Getenv("ProgramFiles(x86)"), "Microsoft", "Edge", "Application", "msedge.exe"),
		filepath.Join(os.Getenv("ProgramFiles"), "Microsoft", "Edge", "Application", "msedge.exe"),
		filepath.Join(os.Getenv("ProgramFiles"), "Google", "Chrome", "Application", "chrome.exe"),
		filepath.Join(os.Getenv("ProgramFiles(x86)"), "Google", "Chrome", "Application", "chrome.exe"),
	}
	userDataDir := filepath.Join(os.TempDir(), "DuongLapKidStudioBrowserProfile")
	for _, bin := range candidates {
		if bin == "" {
			continue
		}
		if _, err := os.Stat(bin); err == nil {
			cmd := exec.Command(
				bin,
				fmt.Sprintf("--app=%s", url),
				fmt.Sprintf("--user-data-dir=%s", userDataDir),
				"--window-size=1240,820",
				"--disable-extensions",
			)
			if err := cmd.Start(); err == nil {
				_ = cmd.Wait()
				return true
			}
		}
	}
	return false
}
