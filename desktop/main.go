package main

import (
	"encoding/json"
	"fmt"
	"io"
	"io/fs"
	"log"
	"net"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"sync"
)

const dataFileName = "duonglap-math-data.json"

var fileMu sync.Mutex

// resolveDataPath stores progress right next to the portable .exe so kids can
// carry the app on a USB drive; falls back to user config dir if read-only.
func resolveDataPath() string {
	exePath, err := os.Executable()
	if err == nil {
		exeDir := filepath.Dir(exePath)
		candidate := filepath.Join(exeDir, dataFileName)
		// Test writability by checking if file exists & writable or temp probe succeeds
		if isDirWritable(exeDir) {
			return candidate
		}
	}
	cfgDir, err := os.UserConfigDir()
	if err == nil {
		appDir := filepath.Join(cfgDir, "DuongLapKidStudio")
		_ = os.MkdirAll(appDir, 0o755)
		return filepath.Join(appDir, dataFileName)
	}
	return dataFileName
}

func isDirWritable(dir string) bool {
	probe := filepath.Join(dir, ".duonglap_write_test")
	f, err := os.OpenFile(probe, os.O_CREATE|os.O_WRONLY|os.O_TRUNC, 0o644)
	if err != nil {
		return false
	}
	_ = f.Close()
	_ = os.Remove(probe)
	return true
}

func startLocalServer(dataPath string) (string, *http.Server, error) {
	webFS, err := getWebFS()
	if err != nil {
		return "", nil, fmt.Errorf("failed to load embedded UI: %w", err)
	}

	mux := http.NewServeMux()

	mux.HandleFunc("/api/health", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
		_ = json.NewEncoder(w).Encode(map[string]any{
			"ok":       true,
			"mode":     "desktop",
			"dataPath": dataPath,
		})
	})

	mux.HandleFunc("/api/state", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
		w.Header().Set("Cache-Control", "no-store")

		switch r.Method {
		case http.MethodGet:
			fileMu.Lock()
			raw, err := os.ReadFile(dataPath)
			fileMu.Unlock()
			if err != nil {
				if os.IsNotExist(err) {
					w.WriteHeader(http.StatusOK)
					_, _ = w.Write([]byte("null"))
					return
				}
				http.Error(w, `{"error":"read_failed"}`, http.StatusInternalServerError)
				return
			}
			w.WriteHeader(http.StatusOK)
			_, _ = w.Write(raw)

		case http.MethodPut, http.MethodPost:
			body, err := io.ReadAll(io.LimitReader(r.Body, 8<<20)) // 8 MB max
			if err != nil {
				http.Error(w, `{"error":"invalid_body"}`, http.StatusBadRequest)
				return
			}
			if !json.Valid(body) {
				http.Error(w, `{"error":"invalid_json"}`, http.StatusBadRequest)
				return
			}
			fileMu.Lock()
			tmpPath := dataPath + ".tmp"
			writeErr := os.WriteFile(tmpPath, body, 0o644)
			if writeErr == nil {
				writeErr = os.Rename(tmpPath, dataPath)
			}
			fileMu.Unlock()
			if writeErr != nil {
				http.Error(w, `{"error":"write_failed"}`, http.StatusInternalServerError)
				return
			}
			w.WriteHeader(http.StatusOK)
			_, _ = w.Write([]byte(`{"ok":true}`))

		default:
			w.WriteHeader(http.StatusMethodNotAllowed)
		}
	})

	fileServer := http.FileServer(http.FS(webFS))
	mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		cleanPath := strings.TrimPrefix(filepath.ToSlash(filepath.Clean(r.URL.Path)), "/")
		if cleanPath == "" || cleanPath == "." {
			cleanPath = "index.html"
		}
		// Serve existing static asset or fall back to index.html for SPA routes
		if _, err := fs.Stat(webFS, cleanPath); err != nil {
			indexBytes, readErr := fs.ReadFile(webFS, "index.html")
			if readErr != nil {
				http.NotFound(w, r)
				return
			}
			w.Header().Set("Content-Type", "text/html; charset=utf-8")
			_, _ = w.Write(indexBytes)
			return
		}
		fileServer.ServeHTTP(w, r)
	})

	listener, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		return "", nil, fmt.Errorf("failed to bind localhost port: %w", err)
	}

	server := &http.Server{Handler: mux}
	go func() {
		if err := server.Serve(listener); err != nil && err != http.ErrServerClosed {
			log.Printf("HTTP server error: %v", err)
		}
	}()

	url := fmt.Sprintf("http://%s", listener.Addr().String())
	return url, server, nil
}

func main() {
	dataPath := resolveDataPath()
	url, server, err := startLocalServer(dataPath)
	if err != nil {
		log.Fatalf("Cannot start DuongLap Kid Studio: %v", err)
	}
	defer server.Close()

	openDesktopWindow(url)
}
