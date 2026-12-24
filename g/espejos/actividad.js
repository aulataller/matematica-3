// Matemática 3, capítulo 8, sección 4.1: dos simetrías de ejes que se cortan son un giro del doble del ángulo.
const ESPEJOS = (() => {
  const G = Math.PI / 180, O = { x: 0, y: 0 }, R = 3.8, mod = a => ((a % 360) + 360) % 360;
  const pol = (r, a) => ({ x: r * Math.cos(a * G), y: r * Math.sin(a * G) });
  // Una bandera: no es igual a su reflejo, así se ve cuándo queda dada vuelta.
  const FIG = [[0, -.75], [0, .75], [.85, .4], [.17, .05], [.17, -.75]];
  const figura = e => FIG.map(([x, y]) => ({ x: e.F.x + x, y: e.F.y + y }));
  const refl = (p, a) => { const c = Math.cos(2 * a * G), s = Math.sin(2 * a * G); return { x: p.x * c + p.y * s, y: p.x * s - p.y * c }; };
  const orden = e => e.o === 1 ? [e.u, e.u + e.d] : [e.u + e.d, e.u];
  return {
    libro: 3, cap: 8, bloque: 3, titulo: 'Dos espejos en la pantalla', ruta: '8/componer', alto: 296, k: 34, ox: 180, oy: 148,
    // u: ángulo del espejo 1; d: ángulo entre los espejos; o: cuál refleja primero.
    inicio(e) { e.u = 20; e.d = 50; e.o = 1; e.F = pol(2.5, -12); },
    entra(e, paso) { if (paso < 2) e.o = 1; },
    controles: [{ id: 'o', nombre: 'Orden de los reflejos', valores: [1, 2], botones: ['Primero el 1', 'Primero el 2'], pasos: [2] }],
    asas: {
      E1: { nombre: 'Espejo 1', salto: .3, en: e => pol(R, e.u), mover(e, p) { giro(e, p, 1); } },
      E2: { nombre: 'Espejo 2', salto: .3, en: e => pol(R, e.u + e.d), mover(e, p) { giro(e, p, 2); } },
      F: { nombre: 'Figura', en: e => e.F, mover(e, p) { const r = Math.hypot(p.x, p.y) || 1, s = entre(r, 1.2, 2.9); e.F = { x: p.x * s / r, y: p.y * s / r }; } }
    },
    dibujo(e, g) {
      const [a, b] = orden(e), f = figura(e), f1 = f.map(p => refl(p, a)), f2 = f1.map(p => refl(p, b)), d = 2 * (b - a), P = e.F, P2 = refl(refl(P, a), b), r = Math.hypot(P.x, P.y), t = Math.atan2(P.y, P.x) / G;
      const esp = (u, n) => g.seg(pol(R, u), pol(-R, u)) + g.txt(pol(R, u), n, Math.cos((u + 90) * G) * 19 * (n === 1 ? -1 : 1), -Math.sin((u + 90) * G) * 19 * (n === 1 ? -1 : 1));
      return esp(e.u, 1) + esp(e.u + e.d, 2) + g.arco(O, r * 34, t, d, 'lb guion fina') + g.arco(O, 30, e.u, e.d, 'la') + g.txt(pol(30 / 34 + .55, e.u + e.d / 2), e.d + '°', 0, 0, 'pa ch')
        + g.pol(f1, 'figg') + g.pol(f2, 'figb') + g.pol(f, 'figc') + g.pto(P2, 'pb', 4.5) + g.pto(O);
    },
    datos: e => `<div style="--et:110px">${barra('Entre espejos', [[e.d / 180, 'fa']], e.d + '°')}<div style="height:5px"></div>${barra('Giro', [[e.d / 90, 'fb']], 2 * e.d + '°')}</div><p class="estado">Gira ${e.o === 1 ? 'en contra del' : 'como el'} reloj</p>`,
    pasos: [
      { q: 'La figura se refleja en un espejo y después en el otro. Mové los espejos. ¿Cuánto gira de la verde a la naranja?', ops: ['Lo mismo que el ángulo entre espejos', 'El doble de ese ángulo', 'La mitad de ese ángulo'], ok: 1,
        no: { 0: 'Compará las dos barras.', 2: 'Compará las dos barras.' },
        si: 'Sí, siempre el doble. Y como se reflejó dos veces, la figura naranja no quedó dada vuelta.' },
      { q: 'Ahora mové la figura. ¿Cambia el giro?', ops: ['Sí, crece al alejarla del centro', 'Sí, depende del lado', 'No, depende solo de los espejos'], ok: 2,
        no: { 0: 'Alejá la figura y mirá la barra naranja.', 1: 'Pasala al otro lado de un espejo y mirá la barra naranja.' },
        si: 'Sí. El centro es el punto donde se cortan los espejos, y el ángulo es siempre el mismo.' },
      { q: 'Cambiá cuál refleja primero. ¿Qué cambia?', ops: ['El sentido del giro', 'La medida del giro', 'Nada'], ok: 0,
        no: { 1: 'Mirá la barra naranja al cambiar el orden.', 2: 'Mirá dónde queda la figura naranja al cambiar el orden.' },
        si: 'Sí. Gira lo mismo, pero para el otro lado. Con los espejos a 90°, los dos giros son la media vuelta y terminan igual.' }
    ],
    cierre: '¡Muy bien! Ahora pensá qué dos espejos hacen falta para girar una figura 120°.'
  };
  function giro(e, p, n) {
    if (Math.hypot(p.x, p.y) < .6) return;
    const a = Math.round(Math.atan2(p.y, p.x) / G);
    if (n === 1) { const d = mod(e.u + e.d - a); if (d >= 10 && d <= 90) { e.u = mod(a); e.d = d; } } else { const d = mod(a - e.u); if (d >= 10 && d <= 90) e.d = d; }
  }
})();
