// Matemática 3, capítulo 11, sección 6.1: seno, coseno y tangente entre 0° y 720°.
// Una unidad horizontal del dibujo son 90°; las alturas se agrandan para que se vean.
const ONDAS = (() => {
  const G = Math.PI / 180, EY = 1.9, redondo = v => Math.abs(v) < 1e-12 ? 0 : v;
  const F = { sen: a => redondo(Math.sin(a * G)), cos: a => redondo(Math.cos(a * G)), tg: a => a % 180 === 90 ? NaN : redondo(Math.tan(a * G)) };
  const NOM = { sen: 'sen', cos: 'cos', tg: 'tg' };
  const exacto = v => Math.abs(v * 2 - Math.round(v * 2)) < 1e-9;
  const valor = v => exacto(v) ? '= ' + neg(Math.round(v * 2) / 2) : '≈ ' + neg(v, 2);
  return {
    libro: 3, cap: 11, bloque: 3, titulo: 'Tres curvas que se repiten', ruta: '11', alto: 246, k: 40, ox: 26, oy: 123,
    inicio(e) { e.a = 30; e.f = 'sen'; },
    entra(e, paso) { e.f = ['sen', 'cos', 'tg'][Math.min(paso, 2)]; },
    controles: [{ id: 'f', nombre: 'Curva', valores: ['sen', 'cos', 'tg'], botones: ['Seno', 'Coseno', 'Tangente'] }],
    asas: { A: { nombre: 'Ángulo', en: e => ({ x: e.a / 90, y: 0 }), salto: 5 / 90, mover(e, p) { e.a = Math.round(entre(p.x * 90, 0, 720) / 5) * 5; } } },
    dibujo(e, g) {
      const f = F[e.f], p = { x: e.a / 90, y: f(e.a) * EY }, l = (x0, y0, x1, y1, c) => g.seg({ x: x0, y: y0 }, { x: x1, y: y1 }, c);
      let s = '';
      for (let i = 0; i <= 8; i++) s += l(i, -2.6, i, 2.6, 'cuad') + (i % 2 || !i ? '' : g.txt({ x: i, y: 0 }, i * 90 + '°', i === 8 ? -6 : 0, 13, 'nu'));
      for (const v of [-1, 1]) s += l(0, v * EY, 8, v * EY, 'cuad') + g.txt({ x: 0, y: v * EY }, neg(v), -10, 0, 'nu');
      s += l(0, 0, 8, 0, 'eje') + l(0, -2.6, 0, 2.6, 'eje');
      if (e.f === 'tg') { for (const c of [1, 3, 5, 7]) s += l(c, -2.9, c, 2.9, 'fino guion'); for (let i = 0; i < 5; i++) s += g.curva(x => Math.tan(x * 90 * G) * EY, Math.max(0, 2 * i - .999), Math.min(8, 2 * i + .999), 'lc', 160); }
      else s += g.curva(x => f(x * 90) * EY, 0, 8, 'lc');
      return s + (isNaN(p.y) ? '' : l(p.x, 0, p.x, entre(p.y, -3.2, 3.2), 'lb') + g.pto(p, 'pb', 6));
    },
    datos(e) { const v = F[e.f](e.a); return `<p class="formula">${NOM[e.f]} ${e.a}° ${isNaN(v) ? 'no existe' : `<span class="tb">${valor(v)}</span>`}</p>`; },
    pasos: [
      { q: 'Recorré el seno. ¿Cada cuántos grados vuelve a empezar?', cortas: true, ops: ['180°', '360°', '720°'], ok: 1,
        no: { 0: 'Compará 30° con 210°.', 2: 'Vuelve antes. Compará 30° con 390°.' },
        si: 'Sí. Es una función periódica y su período es 360°.' },
      { q: 'Pasá al coseno. ¿Dónde vale 1, su máximo?', ops: ['En 90° y en 450°', 'En 180° y en 540°', 'En 0°, 360° y 720°'], ok: 2,
        no: { 0: 'Esos son los máximos del seno. Mirá el coseno.', 1: 'Ahí vale −1.' },
        si: 'Sí, también cada 360°. Es la misma curva del seno, corrida 90° a la izquierda.' },
      { q: 'Pasá a la tangente y acercate a 90°. ¿Qué pasa ahí?', cortas: true, ops: ['Vale 0', 'Vale 1', 'No existe'], ok: 2,
        no: { 0: 'Vale 0 en 0° y en 180°. Llevá el punto a 90°.', 1: 'Vale 1 en 45°. Llevá el punto a 90°.' },
        si: 'Sí. A la izquierda de 90° crece tanto como se quiera, y a la derecha viene desde muy abajo. Se repite cada 180°.' }
    ],
    cierre: '¡Muy bien! Ahora buscá otros tres ángulos que tengan el mismo seno que 30°.'
  };
})();
