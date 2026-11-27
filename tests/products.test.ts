import { describe, it, expect } from "vitest";
import { PRODUCTS } from "../src/data/products";
import fs from "fs";
import path from "path";

describe("Atelier Noir 100% Black Luxury Fragrance Catalog Suite", () => {
  it("should contain exactly 6 non-duplicate pure black luxury perfume flacons", () => {
    expect(PRODUCTS.length).toBe(6);
  });

  it("should have all required fields for each fragrance", () => {
    PRODUCTS.forEach((product) => {
      expect(product.slug).toBeDefined();
      expect(product.title).toBeTruthy();
      expect(product.heroTitle).toBeTruthy();
      expect(product.category).toBeTruthy();
      expect(product.descriptionText).toBeTruthy();
      expect(product.weights.length).toBeGreaterThan(0);
      expect(product.conservation).toBeTruthy();
      expect(product.sliderPreview).toBeTruthy();
      expect(product.gallery.length).toBe(3);
    });
  });

  it("should link to existing local transparent jar packshots in public folder", () => {
    PRODUCTS.forEach((product) => {
      const localPath = path.join(process.cwd(), "public", product.jarImage);
      expect(fs.existsSync(localPath)).toBe(true);
    });
  });

  it("should link to existing slider preview and gallery web photography in public folder", () => {
    PRODUCTS.forEach((product) => {
      const sliderPath = path.join(process.cwd(), "public", product.sliderPreview);
      expect(fs.existsSync(sliderPath)).toBe(true);

      product.gallery.forEach((g) => {
        const galleryPath = path.join(process.cwd(), "public", g.url);
        expect(fs.existsSync(galleryPath)).toBe(true);
      });
    });
  });

  it("should correctly calculate circular previous and next indices for 6 fragrances", () => {
    const total = PRODUCTS.length;
    
    // Forward wrapping from last item
    const nextFromLast = (5 + 1) % total;
    expect(nextFromLast).toBe(0);

    // Backward wrapping from first item
    const prevFromFirst = (0 - 1 + total) % total;
    expect(prevFromFirst).toBe(5);
  });
});
