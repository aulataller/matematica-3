// Matemática 3, capítulo 9, sección 4: circuncentro y ortocentro según el triángulo.
const CIRCUNCENTRO = (() => {
  const G = 180 / Math.PI, OTROS = { A: ['B', 'C'], B: ['C', 'A'], C: ['A', 'B'] };
  const ang = (e, v) => { const [p, q] = OTROS[v].map(i => e[i]), a = Math.abs(Math.atan2(p.y - e[v].y, p.x - e[v].x) - Math.atan2(q.y - e[v].y, q.x - e[v].x)); return (a > Math.PI ? 2 * Math.PI - a : a) * G; };
  const centro = ({ A, B, C }) => { const s = p => p.x * p.x + p.y * p.y, d = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y)); return { x: (s(A) * (B.y - C.y) + s(B) * (C.y - A.y) + s(C) * (A.y - B.y)) / d, y: (s(A) * (C.x - B.x) + s(B) * (A.x - C.x) + s(C) * (B.x - A.x)) / d }; };
  const orto = e => { const o = centro(e); return { x: e.A.x + e.B.x + e.C.x - 2 * o.x, y: e.A.y + e.B.y + e.C.y - 2 * o.y }; };
  const recto = e => ['A', 'B', 'C'].find(v => Math.abs(ang(e, v) - 90) < 1e-6);
  const mayor = e => Math.max(...['A', 'B', 'C'].map(v => ang(e, v)));
  // Cerca del ángulo recto, el vértice que se mueve se acomoda: 90° quiere decir 90°.
  function iman(e, id) {
    const v = ['A', 'B', 'C'].find(w => Math.abs(ang(e, w) - 90) <= 2); if (!v) return;
    if (v === id) { const [p, q] = OTROS[v].map(i => e[i]), m = { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }, r = dist(p, q) / 2, d = dist(e[v], m); e[v] = { x: m.x + (e[v].x - m.x) * r / d, y: m.y + (e[v].y - m.y) * r / d }; }
    else { const o = e[OTROS[v].find(i => i !== id)], w = e[v], l = dist(o, w), n = { x: -(o.y - w.y) / l, y: (o.x - w.x) / l }, t = (e[id].x - w.x) * n.x + (e[id].y - w.y) * n.y; e[id] = { x: w.x + t * n.x, y: w.y + t * n.y }; }
  }
  const vert = id => ({
    nombre: 'Vértice ' + id, en: e => e[id],
    mover(e, p, g) {
      const k = g.caja(20), q = { ...e, [id]: { x: entre(p.x, k.x0, k.x1), y: entre(p.y, k.y0, k.y1) } };
      if (mayor(q) > 140 || ['A', 'B', 'C'].some(v => ang(q, v) < 15) || dist(q.A, q.B) < 1.5 || dist(q.B, q.C) < 1.5 || dist(q.A, q.C) < 1.5) return;
      e[id] = q[id]; iman(e, id);
    }
  });
  return {
    libro: 3, cap: 9, bloque: 3, titulo: 'Un centro que se escapa', ruta: '9/notables', alto: 296, k: 34, ox: 180, oy: 148,
    inicio(e) { e.A = { x: -2.5, y: -1.5 }; e.B = { x: 2.5, y: -1.5 }; e.C = { x: -.6, y: 2 }; },
    asas: { A: vert('A'), B: vert('B'), C: vert('C') },
    dibujo(e, g, paso) {
      const { A, B, C } = e, o = centro(e), h = orto(e), m = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 }, uno = (p, q) => { const d = dist(p, q); return { x: (q.x - p.x) / d, y: (q.y - p.y) / d }; };
      const linea = (p, u, c) => g.seg({ x: p.x - 20 * u.x, y: p.y - 20 * u.y }, { x: p.x + 20 * u.x, y: p.y + 20 * u.y }, c), perp = u => ({ x: -u.y, y: u.x }), lados = [[A, B, C], [B, C, A], [C, A, B]], v = recto(e);
      return g.pol([A, B, C]) + lados.map(([p, q]) => linea({ x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }, perp(uno(p, q)), 'la hilo')).join('')
        + (paso >= 2 ? lados.map(([p, q, r]) => linea(r, perp(uno(p, q)), 'lb hilo guion')).join('') : '')
        + g.circ(o, dist(o, A), 'fino') + g.seg(A, B) + g.seg(B, C) + g.seg(C, A) + (v ? g.recto(e[v], uno(e[v], e[OTROS[v][0]]), uno(e[v], e[OTROS[v][1]]), 12) : '')
        + g.pto(o, 'pa', 6) + (paso >= 2 ? g.pto(h, 'pb', 6) : '')
        + [['A', A], ['B', B], ['C', C]].map(([s, p]) => { const u = uno(m, p); return g.txt(p, s, u.x * 21, -u.y * 21); }).join('');
    },
    datos(e, paso) {
      const v = recto(e), n = v ? 'Rectángulo' : mayor(e) > 90 ? 'Obtusángulo' : 'Acutángulo', a = {}, w = v || 'C', [p, q] = OTROS[w];
      a[w] = v ? 90 : Math.round(ang(e, w)); a[p] = Math.round(ang(e, p)); a[q] = 180 - a[w] - a[p];
      return `<div class="pares" style="grid-template-columns:repeat(3,1fr)">${['A', 'B', 'C'].map(i => `<span>${i} = ${a[i]}°</span>`).join('')}</div><p class="estado">${n}</p><p class="estado"><span class="ta">● Circuncentro</span>${paso >= 2 ? ' · <span class="tb">● Ortocentro</span>' : ''}</p>`;
    },
    pasos: [
      { q: 'Mové los vértices. ¿Cuándo queda el circuncentro afuera del triángulo?', ops: ['Cuando es acutángulo', 'Cuando es rectángulo', 'Cuando es obtusángulo'], ok: 2,
        no: { 0: 'Mirá dónde está ahora el punto azul y qué clase de triángulo es.', 1: 'Buscá un ángulo de 90° y mirá dónde queda el punto azul.' },
        si: 'Sí. Queda del otro lado del lado mayor, enfrente del ángulo obtuso.' },
      { q: 'Buscá un triángulo con el circuncentro justo sobre un lado.', avance: () => 'Llevá el punto azul hasta el borde.', logro(e) { return recto(e) ? this.si : null; },
        si: '¡Lo encontraste! Es rectángulo. El circuncentro está en el punto medio del lado mayor, que es un diámetro.' },
      { q: 'Aparecen las alturas y el ortocentro. En un triángulo rectángulo, ¿dónde queda?', ops: ['En el vértice del ángulo recto', 'En el medio del lado mayor', 'Afuera del triángulo'], ok: 0,
        no: { 1: 'Ahí está el circuncentro, azul. Mirá el punto naranja.', 2: 'Eso pasa en el obtusángulo. Buscá un ángulo de 90°.' },
        si: 'Sí: dos de las alturas son los lados que forman el ángulo recto. En el acutángulo los dos puntos quedan adentro; en el obtusángulo, los dos afuera.' }
    ],
    cierre: '¡Muy bien! Ahora anticipá dónde se juntan los dos puntos y qué triángulo hace falta.'
  };
})();
