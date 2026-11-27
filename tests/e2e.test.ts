import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { spawn, ChildProcess } from "child_process";
import http from "http";

let serverProcess: ChildProcess;
const PORT = 3017;
const BASE_URL = `http://localhost:${PORT}`;

function fetchUrl(urlPath: string): Promise<{ statusCode: number; body: string }> {
  return new Promise((resolve, reject) => {
    http.get(`${BASE_URL}${urlPath}`, (res) => {
      let body = "";
      res.on("data", (chunk) => (body += chunk));
      res.on("end", () => resolve({ statusCode: res.statusCode || 0, body }));
    }).on("error", reject);
  });
}

describe("Two-Page Architecture & Center Logo Verification Suite", () => {
  beforeAll(async () => {
    serverProcess = spawn("cmd.exe", ["/c", "npx.cmd", "next", "start", "-p", String(PORT)], {
      cwd: "e:\\animtion",
      stdio: "pipe",
    });

    let ready = false;
    for (let i = 0; i < 20; i++) {
      await new Promise((r) => setTimeout(r, 1000));
      try {
        const res = await fetchUrl("/");
        if (res.statusCode === 200) {
          ready = true;
          break;
        }
      } catch (e) {
        // Retry
      }
    }
    if (!ready) throw new Error("Next.js server failed to start within 20s");
  }, 30000);

  afterAll(() => {
    if (serverProcess) {
      serverProcess.kill();
      try {
        spawn("taskkill", ["/pid", String(serverProcess.pid), "/f", "/t"]);
      } catch (e) {}
    }
  });

  it("should serve Homepage with clean freestanding black bottles and center logo", async () => {
    const res = await fetchUrl("/");
    expect(res.statusCode).toBe(200);
    expect(res.body).toContain("Atelier Noir");
    // Verify no navbar menu button exists
    expect(res.body).not.toContain("site-menu-toggle");
    // Verify luxury clock dial and arch are present behind bottles
    expect(res.body).toContain("circle-text-en.svg");
    expect(res.body).toContain("back-slider-home.svg");
  });

  it("should serve individual dynamic product detail pages with full 3D stage and web gallery", async () => {
    const slugs = ["ombre-leather", "y-le-parfum", "acqua-di-gio-profumo", "sauvage-elixir", "bleu-de-chanel", "bvlgari-man-in-black"];
    for (const slug of slugs) {
      const res = await fetchUrl(`/dispensa/${slug}`);
      expect(res.statusCode).toBe(200);
      expect(res.body).toContain("Notes:");
      expect(res.body).toContain("Haute Parfumerie");
      expect(res.body).toContain("photo-slider");
      // Verify "The other fragrances" section is removed
      expect(res.body).not.toContain("The other fragrances");
    }
  });

  it("should serve critical SVG, WebP, gallery, and packshot assets with 200 OK", async () => {
    const assets = [
      "/images/logo.svg",
      "/images/jars/ombre-leather.webp",
      "/images/jars/y-le-parfum.webp",
      "/images/jars/acqua-di-gio-profumo.webp",
      "/images/jars/sauvage-elixir.webp",
      "/images/jars/bleu-de-chanel.webp",
      "/images/jars/bvlgari-man-in-black.webp",
      "/images/subpages/ombre-leather_gallery_1.webp",
      "/images/subpages/sauvage-elixir_gallery_1.webp",
      "/favicon.svg"
    ];
    for (const asset of assets) {
      const res = await fetchUrl(asset);
      expect(res.statusCode).toBe(200);
    }
  });
});
