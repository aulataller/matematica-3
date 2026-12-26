// Lo que comparten todos los capítulos: escritura de números, cuentas y dibujos con el estilo del libro (una tinta).
const CAPS = {};

// ---------- Escritura ----------
// Número como en el libro: punto de miles, coma decimal y signo menos.
const abs = x => { const [e, d] = String(+Math.abs(x).toFixed(8)).split('.'); return e.replace(/\B(?=(\d{3})+$)/g, '.') + (d ? ',' + d : ''); };
const n = x => (x < 0 ? '−' : '') + abs(x);                                  // −3   4.058   0,35
const p = x => x < 0 ? `(${n(x)})` : n(x);                                   // (−3)
const m = s => `<span class="m">${s}</span>`;                                // cuenta que no se corta
const fr = (a, b) => `<span class="fr"><span>${typeof a === 'number' ? n(a) : a}</span><span>${typeof b === 'number' ? n(b) : b}</span></span>`;
const x = '<i>x</i>', N = '<i>n</i>', A = '<i>a</i>', B = '<i>b</i>';
const pot = (a, k) => `${typeof a === 'number' ? p(a) : a}<sup>${k}</sup>`;  // 2³
const raiz = s => `<span class="rz">√<span>${typeof s === 'number' ? n(s) : s}</span></span>`;

// ---------- Cuentas ----------
const azar = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const elegir = (...l) => l[azar(0, l.length - 1)];
const mcd = (a, b) => b ? mcd(b, a % b) : a;
const mcm = (a, b) => a * b / mcd(a, b);
const F = (a, b, irr) => ({ a, b, irr });                                    // respuesta en forma de fracción
const simple = (a, b) => { const d = mcd(a, b); return b / d === 1 ? n(a / d) : fr(a / d, b / d); };
const primo = k => { if (k < 2) return false; for (let d = 2; d * d <= k; d++) if (k % d === 0) return false; return true; };
const divisores = k => Array.from({ length: k }, (_, i) => i + 1).filter(d => k % d === 0);
const mezclar = l => l.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);

const pasos = f => `<div class="pasos">${f.map(([c, r]) => `<div class="m"><span>${c}</span></div><div><span>${r}</span></div>`).join('')}</div>`;
const tabla = (cab, filas, clase = '') => `<div class="tb"><table class="${clase}">${cab ? `<tr>${cab.map(c => `<th>${c}</th>`).join('')}</tr>` : ''}${filas.map(f => `<tr>${f.map((c, i) => i || cab === null || /llana/.test(clase) ? `<td>${typeof c === 'number' ? n(c) : c}</td>` : `<th>${typeof c === 'number' ? n(c) : c}</th>`).join('')}</tr>`).join('')}</table></div>`;

// ---------- Dibujos ----------
const PUNTA = 'marker-end="url(#pf)"';
const svg = (w, h, s, rot = '') => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${rot}">${s}</svg>`;
const L = (x1, y1, x2, y2, c = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}"/>`;
const P = (pts, c = '') => `<polygon points="${pts.map(q => q.join(',')).join(' ')}" class="${c}"/>`;
const R = (x, y, w, h, c = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${c}"/>`;
const C = (x, y, r, c = '') => `<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
const T = (x, y, t, c = '') => `<text x="${x}" y="${y}" class="${c}">${t}</text>`;

// Recta de enteros, con puntos, flechas de cambio, saltos y transformaciones
function recta({ a, b, puntos = [], flechas = [], arcos = [], escuadra, eje, rot = '' }) {
  const W = 340, x = v => 18 + (v - a) * (W - 44) / (b - a), largo = b - a;
  const alto = flechas.length * 26 || (arcos.length ? 48 : 0) || (escuadra ? 44 : 10);
  const y = alto + 14;
  let s = '';
  for (let v = a; v <= b; v++) {
    const marcado = puntos.includes(v);
    s += `<line x1="${x(v)}" x2="${x(v)}" y1="${y - 3.5}" y2="${y + 3.5}"/>`;
    if (largo <= 13 || marcado || v === 0) s += `<text x="${x(v)}" y="${y + 19}" ${marcado ? 'class="f"' : ''}>${n(v)}</text>`;
  }
  flechas.forEach(([p, q, t], i) => {
    const h = y - 12 - (flechas.length - 1 - i) * 26;
    s += `<line class="g" x1="${x(p)}" x2="${x(q) - Math.sign(q - p) * 3}" y1="${h}" y2="${h}" ${PUNTA}/><text class="f" x="${(x(p) + x(q)) / 2}" y="${h - 5}">${t}</text>`;
  });
  arcos.forEach(([p, q, t]) => {
    const c = (x(p) + x(q)) / 2;
    s += `<path class="g" d="M${x(p)} ${y - 4}Q${c} ${y - 46} ${x(q)} ${y - 6}" ${PUNTA}/><text class="f" x="${c}" y="${y - 32}">${t}</text>`;
  });
  if (eje) s += `<line class="eje" x1="${x(0)}" x2="${x(0)}" y1="4" y2="${y + 5}"/>`;
  if (escuadra) {
    const [p, q, t] = escuadra;
    s += `<path class="g" d="M${x(p)} ${y - 5}V${y - 28}H${x(q)}V${y - 7}" ${PUNTA}/><text class="f" x="${(x(p) + x(q)) / 2}" y="${y - 34}">${t}</text>`;
  }
  puntos.forEach(v => s += `<circle cx="${x(v)}" cy="${y}" r="4.5"/>`);
  return `<svg class="recta" viewBox="0 0 ${W} ${y + 26}" role="img" aria-label="${rot}"><line x1="4" x2="${W - 10}" y1="${y}" y2="${y}" ${PUNTA}/>${s}</svg>`;
}

// Fracción dentro de un dibujo, centrada en x
const frs = (x, y, a, b) => T(x, y, a) + L(x - 4 - String(a > b ? a : b).length * 3, y + 4.5, x + 4 + String(a > b ? a : b).length * 3, y + 4.5) + T(x, y + 18, b);

// Recta con cualquier graduación. marcas: [valor, texto o [num, den]]; puntos: [valor, texto arriba]
function graduada({ a = 0, b, paso, marcas = [], puntos = [], rot = '' }) {
  const W = 340, X = v => 20 + (v - a) * (W - 52) / (b - a), y = puntos.some(q => q[1]) ? 32 : 14;
  let s = L(6, y, W - 8, y).replace('/>', ` ${PUNTA}/>`), hayFr = false;
  for (let i = 0; a + i * paso <= b + 1e-9; i++) s += L(X(a + i * paso), y - 4, X(a + i * paso), y + 4);
  marcas.forEach(([v, t]) => { if (Array.isArray(t)) { hayFr = true; s += frs(X(v), y + 20, ...t); } else s += T(X(v), y + 20, t); });
  puntos.forEach(([v, t]) => { s += C(X(v), y, 4.5, 'n') + (t ? T(X(v), y - 13, t, 'f') : ''); });
  return svg(W, y + (hayFr ? 44 : 28), s, rot);
}

// Barras partidas: filas de [partes, tomadas, texto]
function barras(filas, rot = '') {
  const W = 340, w = 270; let s = '';
  filas.forEach(([d, k, t], i) => {
    const y = 6 + i * 40;
    for (let j = 0; j < d; j++) s += R(4 + j * w / d, y, w / d, 28, j < k ? 'g' : 'b');
    s += R(4, y, w, 28, 'nada'); if (t) s += Array.isArray(t) ? frs(308, y + 11, ...t) : T(308, y + 19, t, 'f');
  });
  return svg(W, filas.length * 40 + 2, s, rot);
}

// Cuadrícula de f filas por c columnas; gris(i, j) dice qué casilleros van sombreados
function cuadricula(f, c, { gris = () => 0, lado = 0, izq = '', abajo = '', corte = 0, rot = '' } = {}) {
  const k = lado || Math.min(26, 280 / c), x0 = 170 - c * k / 2 + (izq ? 12 : 0); let s = '';
  for (let i = 0; i < f; i++) for (let j = 0; j < c; j++) s += R(x0 + j * k + (corte && j >= corte ? 8 : 0), 4 + i * k, k, k, gris(i, j) ? 'g' : 'b');
  if (izq) s += T(x0 - 10 - 4 * izq.length, 8 + f * k / 2, izq, 'f');
  if (Array.isArray(abajo)) s += T(x0 + corte * k / 2, f * k + 22, abajo[0], 'f') + T(x0 + 8 + (corte + c) * k / 2, f * k + 22, abajo[1], 'f');
  else if (abajo) s += T(x0 + c * k / 2, f * k + 22, abajo, 'f');
  return svg(340, f * k + (abajo ? 30 : 8), s, rot);
}

// Ejes cartesianos. ex, ey: [hasta, paso, nombre]; trazos: [[puntos], clase]; puntos: [x, y, rótulo, dx, dy]
function plano({ ex, ey, trazos = [], puntos = [], guias = [], desde = 0, alto = 200, rot = '' }) {
  const W = 340, x0 = 40, y0 = alto + 22, an = W - x0 - 26;
  const X = v => x0 + v * an / ex[0], Y = v => y0 - (v - desde) * alto / (ey[0] - desde);
  let s = '';
  for (let v = ex[1]; v <= ex[0] + 1e-9; v += ex[1]) s += L(X(v), y0, X(v), Y(ey[0]), 'cua') + T(X(v), y0 + 16, n(v));
  for (let v = desde; v <= ey[0] + 1e-9; v += ey[1]) s += (v > desde ? L(x0, Y(v), X(ex[0]), Y(v), 'cua') : '') + T(x0 - 7, Y(v) + 4, n(v), 'der');
  s += T(x0, y0 + 16, 0);
  s += `<line x1="${x0}" y1="${y0}" x2="${W - 14}" y2="${y0}" ${PUNTA}/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="12" ${PUNTA}/>`;
  if (ex[2]) s += T(W - 14, y0 + 33, ex[2], 'der');
  if (ey[2]) s += T(x0 + 8, 13, ey[2], 'izq');
  guias.forEach(([u, v]) => s += `<path class="eje" d="M${X(u)} ${y0}V${Y(v)}H${x0}"/>`);
  trazos.forEach(([pts, c = 'gr']) => s += `<polyline class="nada ${c}" points="${pts.map(([u, v]) => X(u) + ',' + Y(v)).join(' ')}"/>`);
  puntos.forEach(([u, v, t, dx = 9, dy = -8]) => s += C(X(u), Y(v), 4.2, 'n') + (t ? T(X(u) + dx, Y(v) + dy, t, 'f ' + (dx < 0 ? 'der' : 'izq')) : ''));
  return svg(W, y0 + (ex[2] ? 40 : 24), s, rot);
}

// Gráfico de barras: datos [[nombre, valor]]
function columnas(datos, { max, paso, desde = 0, titulo = '', rot = '', valores = true, alto = 130 }) {
  const W = 340, x0 = 36, an = (W - x0 - 8) / datos.length, y0 = alto + 20, Y = v => y0 - (v - desde) * alto / (max - desde);
  let s = titulo ? T(x0, 11, titulo, 'izq') : '';
  for (let v = desde; v <= max + 1e-9; v += paso) s += L(x0, Y(v), W - 6, Y(v), v === desde ? '' : 'cua') + T(x0 - 6, Y(v) + 4, n(v), 'der');
  datos.forEach(([t, v], i) => { const w = Math.min(46, an * .62), c = x0 + an * (i + .5); s += R(c - w / 2, Y(v), w, y0 - Y(v), 'g') + T(c, y0 + 17, t) + (valores ? T(c, Y(v) - 5, n(v), 'f') : ''); });
  return svg(W, y0 + 26, s, rot);
}

// Fichas en filas y columnas
const fichas = (f, c, rot = `${f} filas de ${c} fichas`) => { const k = Math.min(24, 300 / c), x0 = 170 - c * k / 2 + k / 2; let s = ''; for (let i = 0; i < f; i++) for (let j = 0; j < c; j++) s += C(x0 + j * k, k / 2 + 2 + i * k, k * .33, 'n'); return svg(340, f * k + 4, s, rot); };

// Ángulo: arco con vértice en (x, y), entre dos direcciones en grados (0 = derecha, 90 = arriba), y su rótulo
function ang(x, y, d1, d2, r, t = '', dr = 13) {
  const q = (g, k) => [x + k * Math.cos(g * Math.PI / 180), y - k * Math.sin(g * Math.PI / 180)], u = q(d1, r), v = q(d2, r), w = q((d1 + d2) / 2, r + dr);
  return `<path class="nada" d="M${u}A${r} ${r} 0 ${d2 - d1 > 180 ? 1 : 0} 0 ${v}"/>` + (t ? T(w[0], w[1] + 5, t) : '');
}
const recto = (x, y, k = 9, sx = 1, sy = -1) => `<path class="nada" d="M${x + sx * k} ${y}V${y + sy * k}H${x}"/>`;

// ---------- Agregados de Matemática 3 ----------
const raizn = (k, s) => `<sup>${k}</sup>` + raiz(s);                          // raíz de índice k
const xe = k => `${x}<sup>${k}</sup>`;                                        // x²
const mas = v => (v < 0 ? ' − ' : ' + ') + abs(v);                           // + 3   − 3
const coef = (a, t) => (a === 1 ? '' : a === -1 ? '−' : n(a)) + t;           // 3x   x   −x
const suma = (...l) => { let s = ''; l.forEach(([a, t]) => { if (!a) return; const c = t && Math.abs(a) === 1 ? '' : abs(a); s += s ? (a < 0 ? ' − ' : ' + ') + c + t : (a < 0 ? '−' : '') + c + t; }); return s || '0'; };
const poli = (a, b, c) => suma([a, xe(2)], [b, x], [c, '']);                   // 2x² − 3x + 1
const recta1 = (a, b) => suma([a, x], [b, '']);                               // 2x − 3
const par = (a, b) => `(${typeof a === 'number' ? n(a) : a}; ${typeof b === 'number' ? n(b) : b})`;
const inf = v => v === Infinity ? '+∞' : v === -Infinity ? '−∞' : typeof v === 'number' ? n(v) : v;
const iv = (a, b, i = 0, d = 0) => `${i ? '[' : '('}${inf(a)}; ${inf(b)}${d ? ']' : ')'}`;   // intervalo; i, d: 1 si incluye el extremo

// Tramos sobre rectas alineadas. filas: [rótulo, [[desde, hasta, incluye, incluye], …]]
function tramos({ a, b, filas, centro, rot = '' }) {
  const W = 340, X = v => 20 + (v - a) * (W - 48) / (b - a); let s = '', y = 0;
  filas.forEach(([t, l]) => {
    y += t ? 40 : 22; if (t) s += T(170, y - 18, t, 'f');
    s += L(4, y, W - 8, y).replace('/>', ` ${PUNTA}/>`);
    for (let v = a; v <= b; v++) s += L(X(v), y - 3, X(v), y + 3) + T(X(v), y + 19, n(v), centro === v ? 'f' : '');
    l.forEach(([p, q, i, d]) => {
      const u = p === -Infinity ? 4 : X(p), w = q === Infinity ? W - 14 : X(q);
      s += `<line x1="${u}" y1="${y}" x2="${w}" y2="${y}" class="gr" style="stroke-width:5"/>`;
      if (p !== -Infinity) s += C(u, y, 5, i ? 'n' : 'b'); if (q !== Infinity) s += C(w, y, 5, d ? 'n' : 'b');
    });
    y += 24;
  });
  return svg(W, y + 2, s, rot);
}

// Ejes con los cuatro cuadrantes. ex, ey: [mínimo, máximo, paso]; curvas: [función, desde, hasta, clase]; puntos: [x, y, rótulo, dx, dy, vacío]
let nClip = 0;
function ejes({ ex, ey, curvas = [], puntos = [], guias = [], fondo = '', alto = 210, nx = 'x', ny = 'y', rot = '' }) {
  const W = 340, iz = Math.max(16, 8 + 7 * Math.max(n(ey[1]).length, n(ey[0]).length) + ex[0] * (W - 40) / (ex[1] - ex[0])), X = v => iz + (v - ex[0]) * (W - 24 - iz) / (ex[1] - ex[0]), Y = v => 14 + alto - (v - ey[0]) * alto / (ey[1] - ey[0]), id = 'k' + ++nClip;
  let s = '', q = '', x0 = X(0), y0 = Y(0);
  for (let v = Math.ceil(ex[0] / ex[2]) * ex[2]; v <= ex[1] + 1e-9; v += ex[2]) { q += L(X(v), 14, X(v), 14 + alto, 'cua'); if (Math.abs(v) > 1e-9) s += T(X(v), y0 + 15, n(v)); }
  for (let v = Math.ceil(ey[0] / ey[2]) * ey[2]; v <= ey[1] + 1e-9; v += ey[2]) { q += L(iz, Y(v), W - 24, Y(v), 'cua'); if (Math.abs(v) > 1e-9) s += T(x0 - 6, Y(v) + 4, n(v), 'der'); }
  q += typeof fondo === 'function' ? `<g clip-path="url(#${id})">${fondo(X, Y)}</g>` : fondo;
  s += `<line x1="8" y1="${y0}" x2="${W - 12}" y2="${y0}" ${PUNTA}/><line x1="${x0}" y1="${18 + alto}" x2="${x0}" y2="5" ${PUNTA}/>` + (nx.length > 1 ? T(W - 4, y0 - 8, nx, 'der') : T(W - 6, y0 + 5, nx)) + T(x0 + 9, 12, ny, 'izq');
  guias.forEach(([a, b, c, d]) => s += L(X(a), Y(b), X(c), Y(d), 'eje'));
  curvas.forEach(([f, u = ex[0], w = ex[1], c = 'gr']) => { const k = 80, pts = Array.from({ length: k + 1 }, (_, i) => { const v = u + (w - u) * i / k; return X(v).toFixed(1) + ',' + Y(f(v)).toFixed(1); }); s += `<polyline class="nada ${c}" clip-path="url(#${id})" points="${pts.join(' ')}"/>`; });
  puntos.forEach(([a, b, t, dx = 9, dy = -8, v]) => s += C(X(a), Y(b), 4.4, v ? 'b' : 'n') + (t ? T(X(a) + dx, Y(b) + dy, t, 'f ' + (dx < 0 ? 'der' : 'izq')) : ''));
  return svg(W, alto + 34, `<clipPath id="${id}"><rect x="8" y="10" width="${W - 24}" height="${alto + 8}"/></clipPath>` + q + s, rot);
}

// Polígono en coordenadas para el fondo de ejes()
const pol = (pts, c = 'g') => (X, Y) => P(pts.map(([a, b]) => [X(a), Y(b)]), c);
const capas = (...l) => (X, Y) => l.map(f => f(X, Y)).join('');
// Vértices de un polígono regular de k lados; g: dirección del primero en grados
const regu = (k, r, x, y, g = 90) => Array.from({ length: k }, (_, i) => { const t = (g + 360 * i / k) * Math.PI / 180; return [+(x + r * Math.cos(t)).toFixed(2), +(y - r * Math.sin(t)).toFixed(2)]; });
const redondear = (v, k = 2) => Math.round((v + Number.EPSILON) * 10 ** k) / 10 ** k;

// Circunferencia. pts: nombre: dirección en grados, o [x, y] desde el centro en radios. seg: 'PA' o ['PA', clase].
// arc: [vértice, desde, hasta, rótulo, radio, distancia del rótulo, 1 si es el ángulo mayor]
function circ({ pts = {}, seg = [], arc = [], r = 80, sinO = 0, extra = '', arriba = 22, abajo = 22, oArriba = 0, rot = '' }) {
  const cx = 170, cy = r + arriba, q = {}; let s = C(cx, cy, r, 'nada'); if (!sinO) q.O = [cx, cy];
  for (const k in pts) { const v = pts[k]; q[k] = typeof v === 'number' ? [cx + r * Math.cos(v * Math.PI / 180), cy - r * Math.sin(v * Math.PI / 180)] : [cx + r * v[0], cy - r * v[1]]; }
  const dir = (a, b) => (Math.atan2(q[a][1] - q[b][1], q[b][0] - q[a][0]) * 180 / Math.PI + 360) % 360;
  seg.forEach(z => { const [t, c] = Array.isArray(z) ? z : [z, 'gr']; s += L(...q[t[0]], ...q[t[1]], c); });
  arc.forEach(([v, a, b, t, k = 20, d = 14, may]) => { let u = dir(v, a), w = dir(v, b); if (w < u) [u, w] = [w, u]; if ((w - u > 180) !== !!may) [u, w] = [w, u + 360]; s += ang(...q[v], u, w, k, t, d); });
  s += typeof extra === 'function' ? extra(q, cx, cy, r) : extra;
  for (const k in q) { const [a, b] = q[k], e = Math.hypot(a - cx, b - cy), ux = e ? (a - cx) / e : 0, uy = e ? (b - cy) / e : oArriba ? -.8 : 1; s += C(a, b, 3.6, 'n') + T(a + ux * 14, b + uy * 14 + 5, k, 'f'); }
  return svg(340, 2 * r + arriba + abajo, s, rot);
}

// Triángulo rectángulo con base b y altura h (en unidades), ángulo agudo a la izquierda. t: rótulos { a: ángulo, b, h, c }
function trir({ b, h, t = {}, alto = 120, rot = '' }) {
  t = Object.fromEntries(Object.entries(t).map(([q, v]) => [q, String(v).replace(/<i[^>]*>(.*?)<\/i>/g, '<tspan font-style="italic">$1</tspan>')]));
  const k = Math.min(alto / h, 190 / b), x0 = 170 - b * k / 2, y0 = h * k + 14, x1 = x0 + b * k, y1 = 14, g = Math.atan2(h, b) * 180 / Math.PI;
  return svg(340, y0 + 26, P([[x0, y0], [x1, y0], [x1, y1]], 'cl') + recto(x1, y0, 10, -1, -1) + ang(x0, y0, 0, g, 26, t.a || '', 16) + (t.b ? T((x0 + x1) / 2, y0 + 19, t.b, 'f') : '') + (t.h ? T(x1 + 9, (y0 + y1) / 2 + 5, t.h, 'f izq') : '') + (t.c ? T((x0 + x1) / 2 - 9, (y0 + y1) / 2 - 6, t.c, 'f der') : ''), rot);
}

// Actividad para mover una figura: páginas propias de matematica-3/g/. Va debajo del dibujo del tema.
const enG = a => `https://aperisse.com.ar/matematica-3/g/${a}/`;
const mover = (a, t) => `<p><a class="btn sec" href="${enG(a)}">${t}</a></p>`;

// ---------- Escritura entre llaves ----------
// conMat({…}) recorre un tema, una pregunta o una tarjeta y escribe lo que va entre llaves: {[a/b]} fracción, {x^2}, {2^{x + 1}}, {a_n}, {√(a)}.
// Las letras sueltas quedan en cursiva; "1x" queda "x", y "+ -3", "− 3". Lo que ya es HTML se respeta.
const matHTML = t => {
  const et = [], s = t.replace(/<\/?[a-z][^<>]*>/g, e => `\x04${et.push(e) - 1}\x05`).replace(/(?<![\d,.])\d{4,}(?!\x05)/g, v => v.replace(/\B(?=(\d{3})+$)/g, '.'))
    .replace(/-/g, '−').replace(/\+ −/g, '− ').replace(/− −/g, '+ ').replace(/(?<![\d,.\x04])1(?=[a-zα](?![a-z]))/g, '')
    .replace(/[A-Za-zÁÉÍÓÚáéíóúñ]+/g, (w, i, q) => w.length > 2 || /^(cm|dm|mm|km|mL|no|kg|al|tg|si|de|en|un)$/.test(w) || (/^[yo]$/.test(w) && / $/.test(q.slice(0, i)) && w === 'o') || (/^[mLgs]$/.test(w) && /\d $/.test(q.slice(0, i))) ? w : [...w].map(l => `\x01${l}\x02`).join(''))
    .replace(/</g, '&lt;').replace(/\^\{((?:[^{}]|\{[^{}]*\})*)\}/g, '<sup>$1\x03sup>').replace(/\^(\x01.\x02|\d+)/g, '<sup>$1\x03sup>')
    .replace(/_\{([^}]*)\}/g, '<sub>$1\x03sub>').replace(/_(\x01.\x02|\d+)/g, '<sub>$1\x03sub>').replace(/√\(((?:[^()]|\([^()]*\))*)\)/g, (_, a) => raiz(a).replace(/<\//g, '\x03'));
  const fra = q => q.replace(/(−?)\[([^\[\]/]*)\/([^\[\]/]*)\]/g, (_, g, a, b) => (g ? `<span style="white-space:nowrap">−${fr(a, b)}</span>` : fr(a, b)).replace(/<\//g, '\x03'));
  return m(fra(fra(s)).replace(/\x03/g, '</').replace(/\x01/g, '<i>').replace(/\x02/g, '</i>').replace(/\x04(\d+)\x05/g, (_, i) => et[i]));
};
const conMat = o => typeof o === 'string' ? o.replace(/\{((?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*)\}/g, (_, a) => matHTML(a)) : Array.isArray(o) ? o.map(conMat) : o && typeof o === 'object'
  ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, k === 'make' ? (...a) => conMat(v(...a)) : /^(id|t|videos|antes|tipo)$/.test(k) && !/ /.test(v) ? v : conMat(v)])) : o;
// Errores previstos: sin los que coinciden con la respuesta ni los repetidos
const errs = (r, ...l) => l.filter(([v], i) => Number.isFinite(v) && Math.abs(v - r) > 1e-9 && l.findIndex(z => Math.abs(z[0] - v) < 1e-9) === i);
