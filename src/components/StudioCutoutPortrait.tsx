import { useEffect, useState } from 'react';
import { HERO_PORTRAIT_URL } from '../data/portfolioData';

/**
 * Removes the flat white studio cyclorama backdrop from the portrait image using
 * border-seeded BFS flood-fill + anti-aliased edge feathering + white decontamination,
 * producing a crisp transparent cutout that layers cleanly in front of the moving carousel.
 */
function processStudioCutout(img: HTMLImageElement): Promise<string> {
  return new Promise((resolve, reject) => {
    const maxDim = 1280;
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) {
      reject(new Error('Canvas context unavailable'));
      return;
    }

    ctx.drawImage(img, 0, 0, width, height);
    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;
    const total = width * height;

    // Sample pure studio backdrop RGB from top border strip (or skip if already transparent)
    let sumR = 0;
    let sumG = 0;
    let sumB = 0;
    let sampleCount = 0;
    let transparentBorderCount = 0;
    const sampleRows = Math.min(8, height);
    for (let y = 0; y < sampleRows; y++) {
      for (let x = 0; x < width; x += 4) {
        const i = (y * width + x) * 4;
        if (data[i + 3] < 128) {
          transparentBorderCount++;
        }
        sumR += data[i];
        sumG += data[i + 1];
        sumB += data[i + 2];
        sampleCount++;
      }
    }
    if (sampleCount > 0 && transparentBorderCount / sampleCount > 0.2) {
      resolve(img.src);
      return;
    }
    const bgR = sampleCount ? sumR / sampleCount : 254;
    const bgG = sampleCount ? sumG / sampleCount : 254;
    const bgB = sampleCount ? sumB / sampleCount : 254;

    // 0 = unvisited foreground, 1 = definite studio background
    const mask = new Uint8Array(total);
    const queue = new Int32Array(total);
    let qHead = 0;
    let qTail = 0;

    const isBackgroundPixel = (pixelIdx: number): boolean => {
      const i = pixelIdx * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const minC = Math.min(r, g, b);
      const maxC = Math.max(r, g, b);
      const chroma = maxC - minC;
      if (minC < 216 || chroma > 20) return false;
      const dr = r - bgR;
      const dg = g - bgG;
      const db = b - bgB;
      return dr * dr + dg * dg + db * db <= 42 * 42;
    };

    const enqueueIfBg = (x: number, y: number) => {
      const idx = y * width + x;
      if (mask[idx] === 0 && isBackgroundPixel(idx)) {
        mask[idx] = 1;
        queue[qTail++] = idx;
      }
    };

    // Seed from top border and left/right borders (excluding bottom blazer crop)
    for (let x = 0; x < width; x++) {
      enqueueIfBg(x, 0);
      if (height > 1) enqueueIfBg(x, 1);
    }
    const sideLimit = Math.floor(height * 0.92);
    for (let y = 0; y < sideLimit; y++) {
      enqueueIfBg(0, y);
      enqueueIfBg(width - 1, y);
    }

    // 4-connected BFS flood fill
    while (qHead < qTail) {
      const idx = queue[qHead++];
      const x = idx % width;
      const y = (idx - x) / width;

      if (x > 0) enqueueIfBg(x - 1, y);
      if (x < width - 1) enqueueIfBg(x + 1, y);
      if (y > 0) enqueueIfBg(x, y - 1);
      if (y < height - 1) enqueueIfBg(x, y + 1);
    }

    // Clear definite background pixels
    for (let idx = 0; idx < total; idx++) {
      if (mask[idx] === 1) {
        data[idx * 4 + 3] = 0;
      }
    }

    // Identify 2-pixel foreground boundary ring for soft alpha feather & white decontamination
    const ring = new Uint8Array(total);
    for (let y = 1; y < height - 1; y++) {
      const rowOffset = y * width;
      for (let x = 1; x < width - 1; x++) {
        const idx = rowOffset + x;
        if (mask[idx] === 0) {
          if (
            mask[idx - 1] === 1 ||
            mask[idx + 1] === 1 ||
            mask[idx - width] === 1 ||
            mask[idx + width] === 1
          ) {
            ring[idx] = 1;
          }
        }
      }
    }
    for (let y = 1; y < height - 1; y++) {
      const rowOffset = y * width;
      for (let x = 1; x < width - 1; x++) {
        const idx = rowOffset + x;
        if (mask[idx] === 0 && ring[idx] === 0) {
          if (
            ring[idx - 1] === 1 ||
            ring[idx + 1] === 1 ||
            ring[idx - width] === 1 ||
            ring[idx + width] === 1
          ) {
            ring[idx] = 2;
          }
        }
      }
    }

    // Softly ramp alpha and decontaminate white halo on boundary pixels
    for (let idx = 0; idx < total; idx++) {
      const rLevel = ring[idx];
      if (rLevel === 0) continue;

      const i = idx * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];

      const dr = r - bgR;
      const dg = g - bgG;
      const db = b - bgB;
      const dist = Math.sqrt(dr * dr + dg * dg + db * db);
      const chroma = Math.max(r, g, b) - Math.min(r, g, b);

      // Determine soft alpha for white-blended anti-aliased hair/shoulder fringe
      const threshold = rLevel === 1 ? 66 : 44;
      if (dist < threshold && chroma < 34) {
        const rawAlpha = Math.max(0, Math.min(1, (dist - 12) / (threshold - 12)));
        const easedAlpha = rawAlpha * rawAlpha * (3 - 2 * rawAlpha);
        data[i + 3] = Math.round(easedAlpha * 255);

        if (easedAlpha > 0.08 && easedAlpha < 0.92) {
          const denom = Math.max(easedAlpha, 0.25);
          const unR = Math.max(0, Math.min(255, (r - (1 - easedAlpha) * bgR) / denom));
          const unG = Math.max(0, Math.min(255, (g - (1 - easedAlpha) * bgG) / denom));
          const unB = Math.max(0, Math.min(255, (b - (1 - easedAlpha) * bgB) / denom));
          const mix = 0.72;
          data[i] = Math.round(r * (1 - mix) + unR * mix);
          data[i + 1] = Math.round(g * (1 - mix) + unG * mix);
          data[i + 2] = Math.round(b * (1 - mix) + unB * mix);
        }
      }
    }

    // Subtle 3x3 alpha smoothing strictly on the silhouette boundary
    const alphaCopy = new Uint8Array(total);
    for (let idx = 0; idx < total; idx++) {
      alphaCopy[idx] = data[idx * 4 + 3];
    }
    for (let y = 1; y < height - 1; y++) {
      const row = y * width;
      for (let x = 1; x < width - 1; x++) {
        const idx = row + x;
        if (ring[idx] === 1) {
          const avg =
            (alphaCopy[idx] * 4 +
              alphaCopy[idx - 1] +
              alphaCopy[idx + 1] +
              alphaCopy[idx - width] +
              alphaCopy[idx + width]) /
            8;
          data[idx * 4 + 3] = Math.round(avg);
        }
      }
    }

    ctx.putImageData(imageData, 0, 0);

    canvas.toBlob((blob) => {
      if (!blob) {
        resolve(canvas.toDataURL('image/png'));
        return;
      }
      resolve(URL.createObjectURL(blob));
    }, 'image/png');
  });
}

export function StudioCutoutPortrait() {
  const [cutoutUrl, setCutoutUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    let createdBlobUrl: string | null = null;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';

    img.onload = () => {
      processStudioCutout(img)
        .then((url) => {
          if (!active) {
            if (url.startsWith('blob:')) URL.revokeObjectURL(url);
            return;
          }
          createdBlobUrl = url.startsWith('blob:') ? url : null;
          setCutoutUrl(url);
        })
        .catch(() => {
          if (active) setCutoutUrl(HERO_PORTRAIT_URL);
        });
    };

    img.onerror = () => {
      if (active) setFailed(true);
    };

    img.src = HERO_PORTRAIT_URL;

    return () => {
      active = false;
      if (createdBlobUrl) {
        URL.revokeObjectURL(createdBlobUrl);
      }
    };
  }, []);

  if (failed) {
    return (
      <div
        className="pointer-events-none select-none absolute bottom-0 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center justify-end h-[78vh] w-[420px]"
        aria-hidden="true"
      >
        <div className="w-72 h-96 rounded-t-full bg-gradient-to-b from-[#B9CBE0] to-[#94AECB] opacity-75" />
      </div>
    );
  }

  return (
    <div className="pointer-events-none select-none absolute inset-x-0 bottom-0 z-20 flex justify-center overflow-hidden">
      <img
        src={cutoutUrl ?? HERO_PORTRAIT_URL}
        alt="Mr. VIKKY, AI Engineer and Data Scientist in a navy tailored blazer"
        referrerPolicy="no-referrer"
        draggable={false}
        className={`h-[78vh] sm:h-[88vh] lg:h-[94vh] max-h-[960px] w-auto max-w-none object-contain object-bottom transition-opacity duration-300 ${
          cutoutUrl ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          filter: 'drop-shadow(0 20px 36px rgba(17, 19, 24, 0.11))',
        }}
      />
    </div>
  );
}
