package main

import (
	"bytes"
	"encoding/json"
	"io"
	"net/http"
	"path/filepath"
	"strings"
	"testing"
)

func TestDesktopLocalServerAndPersistence(t *testing.T) {
	tmpDir := t.TempDir()
	dataPath := filepath.Join(tmpDir, "test-math-data.json")

	url, srv, err := startLocalServer(dataPath)
	if err != nil {
		t.Fatalf("startLocalServer failed: %v", err)
	}
	defer srv.Close()

	// 1. Health endpoint
	resp, err := http.Get(url + "/api/health")
	if err != nil {
		t.Fatalf("GET /api/health failed: %v", err)
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("expected 200 from /api/health, got %d", resp.StatusCode)
	}
	var health map[string]any
	if err := json.NewDecoder(resp.Body).Decode(&health); err != nil {
		t.Fatalf("decode /api/health failed: %v", err)
	}
	if health["mode"] != "desktop" {
		t.Fatalf("expected desktop mode, got %v", health["mode"])
	}

	// 2. Initial state returns null
	resp2, err := http.Get(url + "/api/state")
	if err != nil {
		t.Fatalf("GET /api/state failed: %v", err)
	}
	body2, _ := io.ReadAll(resp2.Body)
	resp2.Body.Close()
	if strings.TrimSpace(string(body2)) != "null" {
		t.Fatalf("expected initial state null, got %q", string(body2))
	}

	// 3. PUT valid state and read back
	payload := `{"version":1,"activeProfileId":"kid_1","soundEnabled":true,"parentGateEnabled":true,"profiles":[{"id":"kid_1","name":"Bé Na"}]}`
	req, _ := http.NewRequest(http.MethodPut, url+"/api/state", bytes.NewBufferString(payload))
	req.Header.Set("Content-Type", "application/json")
	putResp, err := http.DefaultClient.Do(req)
	if err != nil {
		t.Fatalf("PUT /api/state failed: %v", err)
	}
	putResp.Body.Close()
	if putResp.StatusCode != http.StatusOK {
		t.Fatalf("expected 200 from PUT /api/state, got %d", putResp.StatusCode)
	}

	resp3, err := http.Get(url + "/api/state")
	if err != nil {
		t.Fatalf("GET /api/state after PUT failed: %v", err)
	}
	body3, _ := io.ReadAll(resp3.Body)
	resp3.Body.Close()
	if string(body3) != payload {
		t.Fatalf("state mismatch: got %s, want %s", string(body3), payload)
	}

	// 4. Embedded index.html served on /
	idxResp, err := http.Get(url + "/")
	if err != nil {
		t.Fatalf("GET / failed: %v", err)
	}
	idxBody, _ := io.ReadAll(idxResp.Body)
	idxResp.Body.Close()
	if idxResp.StatusCode != http.StatusOK || !strings.Contains(string(idxBody), "DuongLap Kid Studio") {
		t.Fatalf("expected embedded index.html with title, got status %d", idxResp.StatusCode)
	}
}
