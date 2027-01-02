/* Kleine natuurkunde voor de vuilnishoop: ronde lichamen die vallen, botsen, rollen en in slaap vallen. */
export type Lijf = { x: number; y: number; vx: number; vy: number; r: number; hoek: number; draai: number; vorm: number; rust: number };
export type Blok = { x: number; y: number; b: number; h: number };

const ZWAARTE = 1900;

export function stap(lijven: Lijf[], breed: number, vloer: number, blokken: Blok[], dt: number, vast?: Lijf | null) {
  for (const l of lijven) {
    if (l === vast) continue;
    l.vy += ZWAARTE * dt;
    l.x += l.vx * dt;
    l.y += l.vy * dt;
    l.hoek += l.draai * dt;
  }
  for (let ronde = 0; ronde < 3; ronde++) {
    for (let i = 0; i < lijven.length; i++) {
      const a = lijven[i];
      for (let j = i + 1; j < lijven.length; j++) {
        const b = lijven[j];
        const som = a.r + b.r, dx = b.x - a.x;
        if (dx > som || dx < -som) continue;
        const dy = b.y - a.y, d2 = dx * dx + dy * dy;
        if (d2 >= som * som || d2 === 0) continue;
        const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, diep = (som - d) * 0.5;
        const ma = a === vast ? 0 : b === vast ? 1 : (b.r * b.r) / (a.r * a.r + b.r * b.r), mb = 1 - ma;
        a.x -= nx * diep * ma * 1.2; a.y -= ny * diep * ma * 1.2; b.x += nx * diep * mb * 1.2; b.y += ny * diep * mb * 1.2;
        const rvx = b.vx - a.vx, rvy = b.vy - a.vy, vn = rvx * nx + rvy * ny;
        if (vn < 0) {
          const stoot = vn < -140 ? 1.22 : 1;
          a.vx += nx * vn * ma * stoot; a.vy += ny * vn * ma * stoot; b.vx -= nx * vn * mb * stoot; b.vy -= ny * vn * mb * stoot;
          const tx = -ny, ty = nx, vt = (rvx * tx + rvy * ty) * 0.12;
          a.vx += tx * vt * ma; a.vy += ty * vt * ma; b.vx -= tx * vt * mb; b.vy -= ty * vt * mb;
          a.draai += (vt / a.r) * 0.6; b.draai += (vt / b.r) * 0.6;
        }
      }
    }
    for (const l of lijven) {
      if (l === vast) continue;
      if (l.x < l.r) { l.x = l.r; l.vx = Math.abs(l.vx) * 0.3; }
      if (l.x > breed - l.r) { l.x = breed - l.r; l.vx = -Math.abs(l.vx) * 0.3; }
      if (l.y > vloer - l.r) {
        l.y = vloer - l.r;
        if (l.vy > 0) l.vy = l.vy > 160 ? -l.vy * 0.24 : 0;
        l.vx *= 0.94; l.draai += (l.vx / l.r - l.draai) * 0.25;
      }
      for (const k of blokken) {
        const px = Math.max(k.x, Math.min(l.x, k.x + k.b)), py = Math.max(k.y, Math.min(l.y, k.y + k.h));
        let dx = l.x - px, dy = l.y - py;
        const d2 = dx * dx + dy * dy;
        if (d2 >= l.r * l.r) continue;
        let d = Math.sqrt(d2);
        if (d === 0) { dx = 0; dy = -1; d = 1; l.y = k.y - l.r; } else { l.x = px + (dx / d) * l.r; l.y = py + (dy / d) * l.r; }
        const nx = dx / d, ny = dy / d, vn = l.vx * nx + l.vy * ny;
        if (vn < 0) { const e = vn < -160 ? 1.25 : 1; l.vx -= nx * vn * e; l.vy -= ny * vn * e; l.vx *= 0.97; l.draai += ((l.vx * -ny + l.vy * nx) / l.r - l.draai) * 0.1; }
      }
    }
  }
  let beweegt = false;
  for (const l of lijven) {
    l.vx *= 0.995; l.draai *= 0.97;
    const v = Math.abs(l.vx) + Math.abs(l.vy);
    l.rust = v < 26 ? l.rust + dt : 0;
    if (l.rust > 0.5) { l.draai *= 0.8; l.vx *= 0.8; }
    if (l.rust < 1.2) beweegt = true;
  }
  return beweegt;
}
