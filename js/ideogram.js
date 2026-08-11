/* FlexReport — renderização do ideograma HG38 */
window.FR = window.FR || {};

FR.stainFill = function (stain) {
  const map = {
    gneg: "#f4f7f5",
    gpos25: "#d5e0da",
    gpos50: "#a8beb4",
    gpos75: "#6f9084",
    gpos100: "#3d5c52",
    acen: "#c43c2c",
    stalk: "#8fa89e",
    gvar: "#b7cfc6"
  };
  return map[stain] || "#cfdad4";
};

FR.normalizeBands = function (chr) {
  const raw = FR.ensureBands(chr)
    .map(([start, end, name, stain]) => ({
      start: Math.min(start, end),
      end: Math.max(start, end),
      name,
      stain
    }))
    .filter((b) => b.end > b.start)
    .sort((a, b) => a.start - b.start);

  const len = FR.CHROM_LENGTH[chr];
  const merged = [];
  for (const b of raw) {
    const start = Math.max(0, b.start);
    const end = Math.min(len, b.end);
    if (end <= start) continue;
    if (merged.length && start < merged[merged.length - 1].end) {
      continue;
    }
    merged.push({ ...b, start, end });
  }
  if (!merged.length) {
    return [{ start: 0, end: len, name: "q", stain: "gneg" }];
  }
  return merged;
};

FR.drawIdeogram = function (canvas, chr, variants, opts = {}) {
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const cssW = canvas.clientWidth || 240;
  const cssH = opts.height || 620;
  canvas.width = Math.floor(cssW * dpr);
  canvas.height = Math.floor(cssH * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const W = cssW;
  const H = cssH;
  ctx.clearRect(0, 0, W, H);

  const bands = FR.normalizeBands(chr);
  const len = FR.CHROM_LENGTH[chr];
  const padX = 48;
  const padY = 28;
  const barW = Math.min(56, W - padX * 2);
  const barX = (W - barW) / 2;
  const barH = H - padY * 2;
  const r = barW / 2;

  // shadow
  ctx.save();
  ctx.fillStyle = "rgba(20,34,31,0.08)";
  roundChromRect(ctx, barX + 3, padY + 4, barW, barH, r);
  ctx.fill();
  ctx.restore();

  // clip chromosome shape
  ctx.save();
  roundChromRect(ctx, barX, padY, barW, barH, r);
  ctx.clip();

  for (const b of bands) {
    const y1 = padY + (b.start / len) * barH;
    const y2 = padY + (b.end / len) * barH;
    ctx.fillStyle = FR.stainFill(b.stain);
    ctx.fillRect(barX - 1, y1, barW + 2, Math.max(1, y2 - y1));
  }

  // centromere pinch overlay
  const cenBand = bands.find((b) => b.stain === "acen");
  if (cenBand) {
    const cy = padY + ((cenBand.start + cenBand.end) / 2 / len) * barH;
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.beginPath();
    ctx.moveTo(barX, cy - 8);
    ctx.lineTo(barX + barW * 0.22, cy);
    ctx.lineTo(barX, cy + 8);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(barX + barW, cy - 8);
    ctx.lineTo(barX + barW * 0.78, cy);
    ctx.lineTo(barX + barW, cy + 8);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();

  // outline
  ctx.strokeStyle = "#2f4a42";
  ctx.lineWidth = 1.5;
  roundChromRect(ctx, barX, padY, barW, barH, r);
  ctx.stroke();

  // band labels (sparse)
  ctx.fillStyle = "#3d534c";
  ctx.font = "600 10px Figtree, sans-serif";
  ctx.textAlign = "right";
  let lastLabelY = -Infinity;
  for (const b of bands) {
    if (b.stain === "acen" || b.stain === "stalk") continue;
    const mid = padY + ((b.start + b.end) / 2 / len) * barH;
    if (mid - lastLabelY < 14) continue;
    if ((b.end - b.start) / len < 0.018) continue;
    ctx.fillText(b.name, barX - 8, mid + 3);
    lastLabelY = mid;
  }

  // variant markers
  const hits = (variants || []).filter((v) => v.chr === chr);
  const hitMeta = [];
  for (const v of hits) {
    const y = padY + (v.pos / len) * barH;
    const color = FR.CLASS_COLOR[v.class] || "#c43c2c";
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(barX + barW + 6, y);
    ctx.lineTo(barX + barW + 18, y - 6);
    ctx.lineTo(barX + barW + 18, y + 6);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(barX + 4, y);
    ctx.lineTo(barX + barW - 4, y);
    ctx.stroke();

    ctx.fillStyle = "#14221f";
    ctx.font = "700 11px Figtree, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(v.gene, barX + barW + 22, y + 4);

    hitMeta.push({
      variant: v,
      x: barX,
      y,
      w: barW,
      band: FR.bandAt(chr, v.pos)
    });
  }

  // p / q arm labels
  ctx.fillStyle = "#0f6b5c";
  ctx.font = "700 12px Figtree, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("p", barX + barW / 2, padY - 10);
  ctx.fillText("q", barX + barW / 2, padY + barH + 16);

  canvas._frHitMeta = hitMeta;
  canvas._frLayout = { barX, padY, barW, barH, len, chr, bands };
  return hitMeta;
};

function roundChromRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 4);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

FR.ideogramHitTest = function (canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const x = clientX - rect.left;
  const y = clientY - rect.top;
  const layout = canvas._frLayout;
  if (!layout) return null;

  for (const hit of canvas._frHitMeta || []) {
    if (Math.abs(y - hit.y) < 10 && x >= hit.x - 4 && x <= hit.x + hit.w + 90) {
      return { type: "variant", ...hit };
    }
  }

  if (
    x >= layout.barX &&
    x <= layout.barX + layout.barW &&
    y >= layout.padY &&
    y <= layout.padY + layout.barH
  ) {
    const pos = Math.floor(((y - layout.padY) / layout.barH) * layout.len);
    const band = FR.bandAt(layout.chr, pos);
    return { type: "band", band, pos, x, y };
  }
  return null;
};
