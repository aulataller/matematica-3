// Matemática 3, capítulo 5, sección 4: 2x + 3y ≤ 12, sola y con x ≥ 0 e y ≥ 0. T se mueve de a medios.
const REGION = (() => {
  const V = { x0: -2, x1: 8, y0: -2, y1: 6 }, expr = p => 2 * p.x + 3 * p.y, f0 = { x: 0, y: 4 }, f1 = { x: 6, y: 0 };
  const cumple = (p, paso) => paso === 2 ? expr(p) < 12 : expr(p) <= 12 && (paso !== 1 || p.x >= 0 && p.y >= 0);
  const signo = n => n < 12 ? '<' : n > 12 ? '>' : '=';
  return {
    libro: 3, cap: 5, bloque: 2, titulo: 'Pintar una región', ruta: '5/semiplano', alto: 280, k: 33, ox: 81, oy: 206,
    inicio(e) { e.T = { x: 5, y: 3 }; e.m = []; },
    entra(e, paso) { e.m = []; e.T = paso === 1 ? { x: -1, y: 2 } : { x: 5, y: 3 }; },
    asas: {
      T: { nombre: 'Punto T', salto: .5, en: e => e.T,
        mover(e, p) {
          const m = x => Math.round(x * 2) / 2;
          e.T = { x: m(entre(p.x, V.x0, V.x1)), y: m(entre(p.y, V.y0, V.y1)) };
          if (!e.m.some(q => dist(q, e.T) < .1)) e.m.push({ ...e.T });
        } }
    },
    dibujo(e, g, paso, ya) {
      const a = { x: V.x0, y: 16 / 3 }, b = { x: V.x1, y: -4 / 3 }, n = Math.min(paso, 2);
      const zona = !ya ? '' : n === 1 ? g.pol([{ x: 0, y: 0 }, f1, f0]) : g.pol([a, b, { x: V.x1, y: V.y0 }, { x: V.x0, y: V.y0 }]);
      return zona + g.ejes(V) + e.m.map(q => g.pto(q, cumple(q, n) ? 'pc' : 'pno', 4)).join('') + g.seg(a, b, n === 2 ? 'lc cortada' : 'lc') + (ya && n === 1 ? [{ x: 0, y: 0 }, f0, f1].map(p => g.pto(p)).join('') : '')
        + g.txt(e.T, 'T', 16, -15);
    },
    datos(e, paso) {
      const { x, y } = e.T, v = expr(e.T), n = Math.min(paso, 2), P = t => t < 0 ? `(${neg(t)})` : num(t), s = cumple(e.T, n);
      return `<p class="estado">T = ${par(x, y)}</p><p class="formula" style="font-size:19px">2 · ${P(x)} + 3 · ${P(y)} = ${neg(v)} ${v === 12 ? '' : signo(v) + ' 12'}</p>`
        + `<p class="estado ${s ? 'tc' : ''}">${s ? 'Es solución' : 'No es solución'}</p>`;
    },
    pasos: [
      { q: `Mové T y dejá marcas. ¿Dónde están las soluciones de 2${X_} + 3${Y_} ≤ 12?`, ops: ['Solo en la recta', 'En la recta y de un lado', 'De los dos lados'], ok: 1,
        no: { 0: 'Llevá T al origen y hacé la cuenta.', 2: 'Llevá T bien arriba y a la derecha, y hacé la cuenta.' },
        si: 'Sí: un semiplano. Alcanza con probar un punto que no esté en la recta para saber cuál de los dos lados es.' },
      { q: `Sumamos ${X_} ≥ 0 e ${Y_} ≥ 0. ¿Qué figura forman los puntos que cumplen las tres?`, cortas: true, ops: ['Una franja', 'Un cuadrado', 'Un triángulo'], ok: 2,
        no: { 0: 'Buscá hasta dónde llegan las soluciones hacia cada lado.', 1: 'Marcá soluciones cerca de la recta y mirá la forma del borde.' },
        si: 'Sí, un triángulo con vértices (0; 0), (6; 0) y (0; 4).' },
      { q: `Ahora es 2${X_} + 3${Y_} < 12. ¿Qué pasa con los puntos de la recta?`, ops: ['Dejan de ser soluciones', 'Siguen siendo soluciones', 'Algunos sí y otros no'], ok: 0,
        no: { 1: 'Llevá T a (3; 2) y mirá si da menos que 12.', 2: 'Probá con (3; 2) y con (0; 4).' },
        si: 'Sí. En la recta da 12 justo, y 12 no es menor que 12. Por eso el borde se dibuja punteado.' }
    ],
    cierre: '¡Muy bien! Ahora escribí una inecuación que tenga como soluciones los puntos del otro lado.'
  };
})();
