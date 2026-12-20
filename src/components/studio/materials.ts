import * as THREE from 'three';

/**
 * Procedural PBR texture generators (zero external 404 image dependencies).
 * Albedo textures explicitly set SRGBColorSpace; data maps stay linear.
 */

export function createCarbonFiberTexture(repeat = 4): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#141922';
    ctx.fillRect(0, 0, size, size);
    const step = 16;
    for (let y = 0; y < size; y += step) {
      for (let x = 0; x < size; x += step) {
        const even = ((x + y) / step) % 2 === 0;
        const grad = ctx.createLinearGradient(x, y, x + step, y + step);
        if (even) {
          grad.addColorStop(0, '#202633');
          grad.addColorStop(0.5, '#2b3444');
          grad.addColorStop(1, '#12161e');
        } else {
          grad.addColorStop(0, '#10141c');
          grad.addColorStop(0.5, '#1d2430');
          grad.addColorStop(1, '#262e3d');
        }
        ctx.fillStyle = grad;
        ctx.fillRect(x, y, step, step);
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeat, repeat);
  texture.anisotropy = 4;
  return texture;
}

export function createPcbTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 768;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep matte obsidian-emerald solder mask
    ctx.fillStyle = '#0B2229';
    ctx.fillRect(0, 0, w, h);

    // Subtle copper plane rectangles
    ctx.fillStyle = '#0E2D36';
    ctx.fillRect(38, 38, w - 76, h - 76);

    // Fine silkscreen outline border
    ctx.strokeStyle = 'rgba(195, 224, 232, 0.25)';
    ctx.lineWidth = 3;
    ctx.strokeRect(26, 26, w - 52, h - 52);

    // Conceptual copper trace buses (abstract, non-schematic decorative tracks)
    ctx.strokeStyle = 'rgba(212, 175, 103, 0.42)';
    ctx.lineWidth = 4;
    const traces = [
      [[180, 260], [340, 260], [420, 340], [512, 340]],
      [[180, 300], [320, 300], [380, 370], [512, 370]],
      [[180, 340], [290, 340], [340, 405], [512, 405]],
      [[512, 340], [640, 340], [710, 240], [820, 240]],
      [[512, 380], [680, 380], [740, 500], [840, 500]],
      [[512, 420], [660, 420], [710, 540], [820, 540]],
      [[240, 560], [390, 560], [470, 440], [470, 390]],
    ];
    for (const pts of traces) {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i][0], pts[i][1]);
      }
      ctx.stroke();
    }

    // Cyan secondary signal traces
    ctx.strokeStyle = 'rgba(122, 216, 243, 0.34)';
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 6; i++) {
      const y = 140 + i * 24;
      ctx.beginPath();
      ctx.moveTo(120, y);
      ctx.lineTo(310 + i * 18, y);
      ctx.lineTo(360 + i * 18, y + 48);
      ctx.lineTo(500, y + 48);
      ctx.stroke();
    }

    // Gold plated vias
    ctx.fillStyle = '#D4AF67';
    const vias: Array<[number, number]> = [
      [180, 260], [180, 300], [180, 340], [820, 240], [840, 500],
      [820, 540], [240, 560], [340, 260], [640, 340], [710, 240],
      [400, 140], [430, 180], [620, 160], [660, 190], [340, 620],
    ];
    for (const [vx, vy] of vias) {
      ctx.beginPath();
      ctx.arc(vx, vy, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#070B12';
      ctx.beginPath();
      ctx.arc(vx, vy, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#D4AF67';
    }

    // Subtle mounting holes in 4 corners
    const corners: Array<[number, number]> = [
      [58, 58], [w - 58, 58], [58, h - 58], [w - 58, h - 58],
    ];
    for (const [cx, cy] of corners) {
      ctx.fillStyle = '#D4AF67';
      ctx.beginPath();
      ctx.arc(cx, cy, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#070B12';
      ctx.beginPath();
      ctx.arc(cx, cy, 11, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function createRadialShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
    grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.28)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function highlightEmissive(isActive: boolean, accentHex = '#7AD8F3'): {
  emissive: string;
  emissiveIntensity: number;
} {
  return isActive
    ? { emissive: accentHex, emissiveIntensity: 0.42 }
    : { emissive: '#000000', emissiveIntensity: 0 };
}
