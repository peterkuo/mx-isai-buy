// Custom minimalist architectural deed & percentage seal icon for mx-isai-buy
// (#f6f4ee cream ink on #214e41 agave pine, #c88a32 warm terracotta-gold roof accent).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return Math.hypot(px - x1, py - y1);
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / len2));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const stroke = n * 0.044;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x + 0.5;
      const v = y + 0.5;
      // Architectural house roof in warm gold
      const dRoofL = distToSegment(u, v, n * 0.20, n * 0.46, n * 0.50, n * 0.21);
      const dRoofR = distToSegment(u, v, n * 0.50, n * 0.21, n * 0.80, n * 0.46);
      const roof = Math.min(dRoofL, dRoofR) < stroke;
      // House walls & base + inner deed line
      const dWallL = distToSegment(u, v, n * 0.27, n * 0.42, n * 0.27, n * 0.78);
      const dWallR = distToSegment(u, v, n * 0.73, n * 0.42, n * 0.73, n * 0.78);
      const dBase = distToSegment(u, v, n * 0.27, n * 0.78, n * 0.73, n * 0.78);
      // Percentage slash inside house
      const dSlash = distToSegment(u, v, n * 0.41, n * 0.67, n * 0.59, n * 0.47) < stroke * 0.85;
      const dot1 = Math.hypot(u - n * 0.42, v - n * 0.49) < n * 0.042;
      const dot2 = Math.hypot(u - n * 0.58, v - n * 0.65) < n * 0.042;
      const houseInk = Math.min(dWallL, dWallR, dBase) < stroke || dSlash || dot1 || dot2;
      const color = roof ? 0xc88a32 : houseInk ? 0xf6f4ee : 0x214e41;
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
