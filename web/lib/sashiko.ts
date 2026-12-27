/** Titik tengah, arah, dan panjang satu tusukan benang. */
export type Stitch = { x: number; y: number; angle: number; length: number };

type Point = [number, number];

export const PATTERNS = [
  { id: "asanoha", name: "Asanoha", meaning: "Daun rami. Harapan supaya tumbuh sehat dan kuat." },
  { id: "seigaiha", name: "Seigaiha", meaning: "Ombak laut. Harapan akan hidup yang tenang." },
  { id: "shippo", name: "Shippo", meaning: "Lingkaran yang saling bertaut. Lambang hubungan yang rukun." },
] as const;

export type PatternId = (typeof PATTERNS)[number]["id"];

/** Membagi garis jadi tusukan yang tidak menyentuh kedua ujungnya. */
function sew(at: (t: number) => Point, length: number, pitch: number, out: Stitch[]) {
  const n = Math.max(1, Math.round(length / pitch));
  const half = 0.31 / n;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const [ax, ay] = at(t - half);
    const [bx, by] = at(t + half);
    out.push({
      x: (ax + bx) / 2,
      y: (ay + by) / 2,
      angle: Math.atan2(by - ay, bx - ax),
      length: Math.hypot(bx - ax, by - ay),
    });
  }
}

/** Ujung garis diberi jarak supaya benang tidak bertumpuk di titik temu. */
function line(a: Point, b: Point, pitch: number, out: Stitch[]) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const gap = (pitch * 0.25) / length;
  const at = (t: number): Point => {
    const u = gap + t * (1 - 2 * gap);
    return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
  };
  sew(at, length * (1 - 2 * gap), pitch, out);
}

function asanoha(w: number, h: number, size: number, pitch: number) {
  const out: Stitch[] = [];
  const rowH = (size * Math.sqrt(3)) / 2;
  for (let r = -1; r * rowH < h + rowH; r++) {
    const shift = r & 1 ? size / 2 : 0;
    for (let c = -1; c * size < w + size; c++) {
      const a: Point = [c * size + shift, r * rowH];
      const b: Point = [a[0] + size, a[1]];
      const left: Point = [a[0] - size / 2, a[1] + rowH];
      const right: Point = [a[0] + size / 2, a[1] + rowH];
      line(a, b, pitch, out);
      line(a, left, pitch, out);
      line(a, right, pitch, out);
      for (const tri of [
        [a, b, right],
        [a, left, right],
      ]) {
        const mid: Point = [(tri[0][0] + tri[1][0] + tri[2][0]) / 3, (tri[0][1] + tri[1][1] + tri[2][1]) / 3];
        tri.forEach((p) => line(mid, p, pitch, out));
      }
    }
  }
  return out;
}

function seigaiha(w: number, h: number, size: number, pitch: number) {
  const out: Stitch[] = [];
  const r = size * 0.8;
  const center = (row: number, col: number): Point => [col * 2 * r + (row & 1 ? r : 0), (row * r) / 2];
  for (let row = 0; (row * r) / 2 < h + r; row++) {
    for (let col = -1; col * 2 * r < w + 2 * r; col++) {
      const [cx, cy] = center(row, col);
      const arcs: Stitch[] = [];
      for (const k of [1, 0.72, 0.44]) {
        sew(
          (t) => [cx - Math.cos(t * Math.PI) * r * k, cy - Math.sin(t * Math.PI) * r * k],
          Math.PI * r * k,
          pitch,
          arcs,
        );
      }
      // Baris di bawahnya menutupi baris ini.
      out.push(
        ...arcs.filter((s) =>
          [1, 2, 3].every((d) =>
            [-1, 0, 1].every((e) => {
              const [x, y] = center(row + d, col + e);
              return Math.hypot(s.x - x, s.y - y) > r + pitch * 0.2;
            }),
          ),
        ),
      );
    }
  }
  return out;
}

function shippo(w: number, h: number, size: number, pitch: number) {
  const out: Stitch[] = [];
  const r = size * 0.75;
  for (let j = 0; j * r < h + 2 * r; j++) {
    for (let i = 0; i * r < w + 2 * r; i++) {
      if ((i + j) & 1) continue;
      for (let q = 0; q < 4; q++) {
        sew(
          (t) => [i * r + Math.cos(((q + t) * Math.PI) / 2) * r, j * r + Math.sin(((q + t) * Math.PI) / 2) * r],
          (Math.PI / 2) * r,
          pitch,
          out,
        );
      }
    }
  }
  return out;
}

const DRAW = { asanoha, seigaiha, shippo };

export function stitches(id: PatternId, w: number, h: number, size: number, pitch: number) {
  return DRAW[id](w, h, size, pitch).filter((s) => s.x > 0 && s.y > 0 && s.x < w && s.y < h);
}

/** Angka acak yang selalu sama untuk masukan yang sama, supaya kain tidak berubah-ubah. */
const noise = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

const INDIGO = [34, 47, 80];
const FADED = [58, 76, 112];
const CHARCOAL = [35, 38, 46];
const BROWN = [98, 76, 58];

/** Anyaman kain indigo dengan dua tambalan. Semua ukuran dalam piksel kanvas. */
export function weave(w: number, h: number, thread: number) {
  const image = new ImageData(w, h);
  const data = image.data;
  const check = thread * 22;
  for (let y = 0; y < h; y++) {
    const row = Math.floor(y / thread);
    const inRow = (y % thread) / thread;
    for (let x = 0; x < w; x++) {
      const col = Math.floor(x / thread);
      const warp = (row + col) & 1;
      const id = warp ? col + 1000 : row;
      const along = warp ? (x % thread) / thread : inRow;

      const nx = x / w;
      const ny = y / h;
      const patch = nx > 0.6 && ny < 0.38 ? 1 : nx < 0.44 && ny > 0.7 ? 2 : 0;
      let color = INDIGO;
      if (patch === 1) color = (warp ? Math.floor(x / check) : Math.floor(y / check)) % 2 ? BROWN : CHARCOAL;
      if (patch === 2) color = FADED;

      const round = 0.72 + 0.5 * Math.sin(Math.PI * Math.min(1, along + 0.1));
      const slub =
        0.84 + 0.32 * noise(id + patch * 77) + 0.1 * noise(Math.floor((warp ? y : x) / (thread * 7)) + id * 3.7);
      const worn = 1 + 0.1 * Math.sin(nx * 5 + ny * 3) * Math.cos(ny * 6 - nx * 2);
      const edge = Math.min(
        nx > 0.58 && ny < 0.4 ? Math.min(Math.abs(nx - 0.6) * w, Math.abs(ny - 0.38) * h) : 99 * thread,
        nx < 0.46 && ny > 0.68 ? Math.min(Math.abs(nx - 0.44) * w, Math.abs(ny - 0.7) * h) : 99 * thread,
      );
      const seam = edge < thread * 2.5 ? 0.62 + (0.38 * edge) / (thread * 2.5) : 1;
      const light = round * slub * worn * seam;
      const i = (y * w + x) * 4;
      data[i] = color[0] * light;
      data[i + 1] = color[1] * light;
      data[i + 2] = color[2] * light;
      data[i + 3] = 255;
    }
  }
  return image;
}
