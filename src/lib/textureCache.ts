"use client";

import * as THREE from "three";

interface CachedTextureEntry {
  texture: THREE.Texture;
  aspectRatio: number;
  lastUsed: number;
}

/**
 * Lazy-loading GPU texture cache that preserves exact aspect ratios,
 * caps resolution on mobile to protect WebGL VRAM, and disposes least-recently-used textures.
 */
class FilmTextureCache {
  private cache = new Map<string, CachedTextureEntry>();
  private inflight = new Map<string, Promise<CachedTextureEntry>>();
  private maxEntries = 90;

  setMaxEntries(limit: number) {
    this.maxEntries = Math.max(16, limit);
  }

  getCached(url: string): CachedTextureEntry | undefined {
    const entry = this.cache.get(url);
    if (entry) {
      entry.lastUsed = performance.now();
    }
    return entry;
  }

  async load(url: string, maxDimension = 960): Promise<CachedTextureEntry> {
    const existing = this.getCached(url);
    if (existing) return existing;

    const pending = this.inflight.get(url);
    if (pending) return pending;

    const promise = new Promise<CachedTextureEntry>((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.decoding = "async";

      img.onload = () => {
        try {
          const naturalW = img.naturalWidth || 720;
          const naturalH = img.naturalHeight || 1280;
          const aspectRatio = naturalW / naturalH;

          // Downscale cleanly onto an offscreen canvas if larger than maxDimension
          let source: HTMLImageElement | HTMLCanvasElement = img;
          const longest = Math.max(naturalW, naturalH);
          if (longest > maxDimension) {
            const scale = maxDimension / longest;
            const canvas = document.createElement("canvas");
            canvas.width = Math.max(1, Math.round(naturalW * scale));
            canvas.height = Math.max(1, Math.round(naturalH * scale));
            const ctx = canvas.getContext("2d");
            if (ctx) {
              ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
              source = canvas;
            }
          }

          const texture = new THREE.Texture(source);
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.minFilter = THREE.LinearFilter;
          texture.magFilter = THREE.LinearFilter;
          texture.generateMipmaps = false;
          texture.needsUpdate = true;

          const entry: CachedTextureEntry = {
            texture,
            aspectRatio,
            lastUsed: performance.now(),
          };

          this.evictIfNeeded();
          this.cache.set(url, entry);
          this.inflight.delete(url);
          resolve(entry);
        } catch (err) {
          this.inflight.delete(url);
          reject(err);
        }
      };

      img.onerror = (err) => {
        this.inflight.delete(url);
        reject(err);
      };

      img.src = encodeURI(url);
    });

    this.inflight.set(url, promise);
    return promise;
  }

  private evictIfNeeded() {
    while (this.cache.size >= this.maxEntries) {
      let oldestKey: string | null = null;
      let oldestTime = Infinity;
      for (const [key, value] of this.cache.entries()) {
        if (value.lastUsed < oldestTime) {
          oldestTime = value.lastUsed;
          oldestKey = key;
        }
      }
      if (!oldestKey) break;
      const evicted = this.cache.get(oldestKey);
      evicted?.texture.dispose();
      this.cache.delete(oldestKey);
    }
  }

  disposeAll() {
    for (const entry of this.cache.values()) {
      entry.texture.dispose();
    }
    this.cache.clear();
    this.inflight.clear();
  }
}

export const filmTextureCache = new FilmTextureCache();
