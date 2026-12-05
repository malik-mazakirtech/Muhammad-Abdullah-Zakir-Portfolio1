import React, { useEffect, useRef } from "react";

const supplied = new Set(["kitaas", "aspire", "iqbal", "kot"]);

// Prepare small, high-DPI logo thumbnails from the untouched supplied files.
// Remove only pale pixels reachable from an outer edge, retaining enclosed whites.
export default function Logo({ name }) {
  const ref = useRef(null);
  const path =
    "./media/" +
    (supplied.has(name) ? "original-logos/" : "logos/") +
    name +
    ".png";
  useEffect(() => {
    const target = ref.current;
    let active = true;
    const img = new Image();
    img.onload = () => {
      if (!active) return;
      const scratch = document.createElement("canvas");
      // The KITAAS source has a dark screenshot frame on its left and right edges.
      const inset = name === "kitaas" ? 6 : 0;
      const w = (scratch.width = img.width - 2 * inset);
      const h = (scratch.height = img.height - 2 * inset);
      const ctx = scratch.getContext("2d");
      ctx.drawImage(img, inset, inset, w, h, 0, 0, w, h);
      if (supplied.has(name) && location.protocol !== "file:") {
        const image = ctx.getImageData(0, 0, w, h);
        const pixels = image.data;
        const seen = new Uint8Array(w * h);
        const queue = [];
        function visit(index) {
          if (seen[index]) return;
          seen[index] = 1;
          const k = index * 4;
          if (Math.min(pixels[k], pixels[k + 1], pixels[k + 2]) < 204) return;
          pixels[k + 3] = 0;
          queue.push(index);
        }
        for (let x = 0; x < w; x++) {
          visit(x);
          visit((h - 1) * w + x);
        }
        for (let y = 0; y < h; y++) {
          visit(y * w);
          visit(y * w + w - 1);
        }
        for (let j = 0; j < queue.length; j++) {
          const pos = queue[j];
          if (pos % w) visit(pos - 1);
          if (pos % w < w - 1) visit(pos + 1);
          if (pos >= w) visit(pos - w);
          if (pos + w < w * h) visit(pos + w);
        }
        ctx.putImageData(image, 0, 0);
      }
      const out = target.getContext("2d");
      const side = 256;
      const ratio = (side - 12) / Math.max(w, h);
      out.clearRect(0, 0, side, side);
      out.imageSmoothingQuality = "high";
      out.drawImage(
        scratch,
        (side - w * ratio) / 2,
        (side - h * ratio) / 2,
        w * ratio,
        h * ratio,
      );
    };
    img.src = path;
    return () => {
      active = false;
    };
  }, [name, path]);
  return (
    <span className="logo-tile" title={name.toUpperCase()}>
      <canvas
        ref={ref}
        width="256"
        height="256"
        role="img"
        aria-label={name.toUpperCase() + " logo"}
      />
    </span>
  );
}
