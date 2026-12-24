// Matemática 3, capítulo 6, sección 3: y = a(x − h)² + k.
const PARABOLA = (() => {
  const V = { x0: -5, x1: 5, y0: -4, y1: 4 };
  const cortes = e => { const r = -e.k / e.a; return r < 0 ? [] : r === 0 ? [e.h] : [e.h - Math.sqrt(r), e.h + Math.sqrt(r)]; };
  const formula = e => `${Y_} = ${veces(e.a)}${e.h === 0 ? X_ : `(${menos(e.h)})`}<sup>2</sup>${mas(e.k)}`;
  return {
    libro: 3, cap: 6, bloque: 2, titulo: 'Tres números y una parábola', ruta: '6/canonica', alto: 272, k: 33, ox: 180, oy: 136,
    inicio(e) { e.a = 1; e.h = 1; e.k = 1; },
    controles: [{ id: 'a', nombre: 'Número a', rotulo: v => `<i class="v">a</i> = ${neg(v)}`, valores: [-3, -2, -1, -.5, .5, 1, 2, 3] }],
    asas: { V: { nombre: 'Vértice de la parábola', salto: 1, en: e => ({ x: e.h, y: e.k }), mover(e, p) { e.h = Math.round(entre(p.x, -4, 4)); e.k = Math.round(entre(p.y, -3, 3)); } } },
    dibujo: (e, g) => g.ejes(V) + g.seg({ x: e.h, y: V.y0 }, { x: e.h, y: V.y1 }, 'fino guion') + g.curva(x => e.a * (x - e.h) ** 2 + e.k, V.x0, V.x1, 'lc') + cortes(e).filter(x => Math.abs(x) <= 5).map(x => g.pto({ x, y: 0 }, 'pb', 5.5)).join(''),
    datos(e) { const n = cortes(e).length; return `<p class="formula">${formula(e)}</p><p class="estado">Eje: ${X_} = ${neg(e.h)} · <span class="tb">${['No corta el eje horizontal', 'Un corte', 'Dos cortes'][n]}</span></p>`; },
    pasos: [
      { q: 'Mové el vértice y cambiá _a_. ¿De qué número depende el eje de simetría?', cortas: true, ops: ['De _a_', 'De _h_', 'De _k_'], ok: 1,
        no: { 0: 'Cambiá solo _a_ y mirá la recta punteada.', 2: 'Subí el vértice, sin correrlo, y mirá la recta punteada.' },
        si: `Sí. El eje es la recta vertical que pasa por el vértice: ${X_} = _h_.` },
      { q: 'Poné _a_ positivo. ¿Dónde tiene que estar el vértice para que no haya cortes con el eje horizontal?', ops: ['Arriba del eje', 'Sobre el eje', 'Debajo del eje'], ok: 0,
        no: { 1: 'Ahí hay un corte: el vértice.', 2: 'Bajá el vértice y contá los puntos naranjas.' },
        si: 'Sí. El vértice es el punto más bajo: si está arriba del eje, toda la parábola queda arriba.' },
      { q: 'Probá con _a_ positivo y con _a_ negativo. ¿Cuándo hay dos cortes?', ops: ['Cuando _a_ y _k_ tienen el mismo signo', 'Cuando _a_ y _h_ tienen distinto signo', 'Cuando _a_ y _k_ tienen distinto signo'], ok: 2,
        no: { 0: 'Probá con _a_ = 1 y el vértice en (0; 2).', 1: 'Corré el vértice hacia los costados y contá los cortes.' },
        si: 'Sí. El vértice queda de un lado del eje y la parábola abre hacia el otro. Con _k_ = 0 hay un solo corte.' }
    ],
    cierre: '¡Muy bien! Ahora inventá una parábola sin cortes que abra hacia abajo y escribí su fórmula.'
  };
})();
