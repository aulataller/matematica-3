// Matemática 3, capítulo 4, sección 4: y = a·f(x − h) + k, con tres funciones.
const TRANSFORMAR = (() => {
  const V = { x0: -6, x1: 6, y0: -5, y1: 5 }, cua = '<sup>2</sup>', fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  const F = { v: { f: Math.abs, t: `|${X_}|` }, i: { f: x => 12 / x, t: fr(12, X_) }, c: { f: x => x * x, t: X_ + cua } };
  const en = e => { const f = F[e.f].f; return x => e.a * f(x - e.h) + e.k; };
  // Para la hipérbola se dibuja cada rama por separado.
  const graf = (g, e, fn, h, c) => e.f === 'i' ? g.curva(fn, V.x0, h - .01, c) + g.curva(fn, h + .01, V.x1, c) : g.curva(fn, V.x0, V.x1, c);
  const adentro = h => h === 0 ? X_ : menos(h), llamada = e => `${Y_} = ${veces(e.a)}<i class="v">f</i>(${adentro(e.h)})${mas(e.k)}`;
  return {
    libro: 3, cap: 4, bloque: 2, titulo: 'Mover cualquier gráfico', ruta: '4/mover', alto: 276, k: 27, ox: 180, oy: 138,
    inicio(e) { e.f = 'v'; e.a = 1; e.h = 0; e.k = 0; },
    entra(e, paso) { if (paso < 2) e.a = 1; },
    controles: [
      { id: 'f', nombre: 'Función f', valores: ['v', 'i', 'c'], botones: ['v', 'i', 'c'].map(k => F[k].t), pasos: [1, 2] },
      { id: 'a', nombre: 'Número a, que multiplica a f', rotulo: v => `<i class="v">a</i> = ${neg(v)}`, valores: [-3, -2, -1, -.5, .5, 1, 2, 3], pasos: [2] }
    ],
    asas: { V: { nombre: 'Punto que mueve el gráfico', salto: 1, en: e => ({ x: e.h, y: e.k }), mover(e, p) { e.h = Math.round(entre(p.x, -5, 5)); e.k = Math.round(entre(p.y, -4, 4)); } } },
    dibujo(e, g) {
      const o = { x: 0, y: 0 }, v = { x: e.h, y: e.k };
      return g.ejes(V) + (e.f === 'i' ? g.seg({ x: e.h, y: V.y0 }, { x: e.h, y: V.y1 }, 'fino guion') + g.seg({ x: V.x0, y: e.k }, { x: V.x1, y: e.k }, 'fino guion') : '')
        + graf(g, e, F[e.f].f, 0, 'gris') + graf(g, e, en(e), e.h, 'lc')
        + (e.h ? g.seg(o, { x: e.h, y: 0 }, 'la fina') : '') + (e.k ? g.seg({ x: e.h, y: 0 }, v, 'lb fina') : '');
    },
    datos: e => `<p class="formula">${llamada(e)}</p><p class="estado"><i class="v">f</i>(${X_}) = ${F[e.f].t}</p>`,
    pasos: [
      { q: 'Corré el gráfico 3 a la derecha y 2 hacia arriba. ¿Qué fórmula queda?', ops: [llamada({ a: 1, h: -3, k: 2 }), llamada({ a: 1, h: 3, k: 2 }), llamada({ a: 1, h: 2, k: 3 })], ok: 1,
        no: { 0: 'Esa lo corre 3 a la izquierda. Movelo y mirá el signo.', 2: 'Esa lo corre 2 a la derecha y 3 hacia arriba.' },
        si: `Sí. Para repetir cada salida, la entrada tiene que ser 3 más grande: por eso se resta 3.` },
      { q: 'Cambiá _f_ sin mover el punto. ¿Se corren igual los tres gráficos?', ops: ['No, cada uno se corre distinto', 'Solo coinciden dos', 'Sí, los tres'], ok: 2,
        no: { 0: 'Compará cada gráfico con el gris, que es el de partida.', 1: 'Compará cada gráfico con el gris, que es el de partida.' },
        si: 'Sí. El corrimiento depende de _h_ y de _k_, no de la función.' },
      { q: 'Ahora cambiá _a_. ¿Qué hace un valor negativo?', ops: ['Da vuelta el gráfico', 'Lo corre a la izquierda', 'Lo baja'], ok: 0,
        no: { 1: 'Pasá _a_ de 1 a −1 y mirá el punto que arrastrás: no se movió.', 2: 'Pasá _a_ de 1 a −1 y mirá qué partes suben.' },
        si: 'Sí. Lo refleja respecto de la recta horizontal que pasa por el punto. Además, 2 y 3 lo estiran, y un medio lo aplasta.' }
    ],
    cierre: '¡Muy bien! Ahora elegí otra función y anticipá cómo queda su gráfico antes de dibujarlo.'
  };
})();
