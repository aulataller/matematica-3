// Capítulo 6
CAPS[6] = (() => {
const y_ = '<i>y</i>', f_ = '<i>f</i>', a_ = '<i>a</i>', b_ = '<i>b</i>', c_ = '<i>c</i>', h_ = '<i>h</i>', k_ = '<i>k</i>';
const fx = s => `${f_}(${s})`;
const cu = h => h ? `(${x}${mas(-h)})<sup>2</sup>` : xe(2);
const CAN = (a, h, k) => `${y_} = ${coef(a, cu(h))}${k ? mas(k) : ''}`;                 // canónica
const bin = r => r ? `(${x}${mas(-r)})` : x;
const FAC = (a, r, s) => `${y_} = ${coef(a, '')}${bin(r)}${bin(s)}`;                     // factorizada
const POL = (a, b, c) => `${y_} = ${poli(a, b, c)}`;
const nz = (a, b) => { let v; do v = azar(a, b); while (!v); return v; };
return {
  num: 6, titulo: 'Función cuadrática: la parábola y su vértice', corto: 'función cuadrática', neg: true,
  mapa: [['ax2'], ['canonica'], ['factorizada'], ['vertice'], ['formas', 'maximo'], ['graficar']],
  fuera: 'La prueba de que la parábola no tiene tramos rectos (sección 1, página 76) está solo en un video. La de que el eje pasa siempre por el punto medio de los ceros (sección 4, páginas 81 y 82) no está en esta ruta: estudiala del libro.',
  previo: 'Este capítulo usa <a href="#4/mover">trasladar</a> y <a href="#4/estirar">estirar un gráfico</a> (capítulo 4), y <a href="#3/factorizar">factorizar</a> (capítulo 3).',
  pregunta: 'de todos los rectángulos que se arman con el mismo hilo, ¿cómo saber cuál tiene más área sin probarlos todos?',

  temas: [
    {
      id: 'ax2', t: `La parábola ${y_} = ${a_}${xe(2)}`, sec: 'Secciones 1 y 2', pag: '76 a 79', antes: [],
      meta: `Saber cómo es la parábola según el número que multiplica a ${xe(2)}.`,
      esencial: [
        [`El gráfico de ${m(`${y_} = ${xe(2)}`)} es una parábola.`, 'Su vértice es el origen, el punto más bajo.'],
        ['Es simétrica.', 'Dos entradas opuestas dan la misma salida. El eje de simetría es una recta vertical que pasa por el vértice.'],
        [`El signo de ${a_} dice hacia dónde abre.`, 'Positivo, hacia arriba: el vértice es un mínimo. Negativo, hacia abajo: es un máximo.'],
        [`La distancia de ${a_} al 0 dice cuánto se cierra.`, `Mayor que 1, más cerrada que ${m(`${y_} = ${xe(2)}`)}. Entre 0 y 1, más abierta.`]
      ],
      fig: () => ejes({ ex: [-4, 4, 1], ey: [-5, 9, 2], alto: 220, curvas: [[t => t * t], [t => 4 * t * t], [t => -t * t / 4]], puntos: [[1, 4, '4x²', 9, 4], [2, 4, 'x²', 9, 6], [2, -1, '−¼x²', 6, 20]], rot: 'Tres parábolas con vértice en el origen: 4x², más cerrada; x²; y −¼x², abierta hacia abajo' }),
      ejemplo: {
        t: `Una parábola ${y_} = ${a_}${xe(2)} pasa por (4; −8). ¿Cuál es?`,
        pasos: [
          [`−8 = ${a_} · 4<sup>2</sup>`, 'Reemplazamos el punto.'],
          [`−8 = 16${a_}`, 'Resolvemos la potencia.'],
          [`${a_} = −${fr(1, 2)}`, 'Dividimos por 16 y simplificamos.'],
          [`${y_} = −${fr(1, 2)}${xe(2)}`, 'Abre hacia abajo y es más abierta que la básica.']
        ]
      },
      cuidado: `En ${m(`3${xe(2)}`)} se eleva primero y después se multiplica. Con ${m(`${x} = 2`)} da ${m('3 · 4 = 12')}, no ${m(`6<sup>2</sup>`)}.`,
      videos: [['parabola-de-cerca', 'De cerca, casi recta']],
      ej: [
        {
          tipo: 'num', ini: [-3, 4], rnd: () => { let a; do a = azar(-5, 5); while (Math.abs(a) < 2); return [a, nz(-5, 5)]; },
          make: (a, v) => ({
            q: `¿Cuánto vale ${m(`${n(a)}${xe(2)}`)} para ${m(`${x} = ${n(v)}`)}?`, r: a * v * v,
            pistas: ['¿Qué se hace primero, elevar o multiplicar?', m(`${n(a)} · ${v * v}`)],
            err: [[(a * v) ** 2, 'Elevaste también el número de adelante.'], [-a * v * v, 'Revisá los signos: el cuadrado es positivo.'], [a * v * 2, 'Elevar al cuadrado no es multiplicar por 2.']],
            por: m(`${n(a)} · ${v * v} = ${n(a * v * v)}`)
          })
        },
        {
          tipo: 'num', ini: [5, 3], rnd: () => { let a; do a = azar(-6, 6); while (Math.abs(a) < 2); return [a, azar(2, 5)]; },
          make: (a, v) => ({
            q: `La parábola ${m(`${y_} = ${a_}${xe(2)}`)} pasa por ${m(par(v, a * v * v))}. ¿Cuánto vale ${a_}?`, r: a,
            pistas: ['Reemplazá las dos coordenadas.', m(`${n(a * v * v)} = ${a_} · ${v * v}`)],
            err: [[a * v, `Dividiste por ${v}. Hay que dividir por su cuadrado.`], [-a, 'Revisá el signo.']],
            por: m(`${n(a * v * v)} ÷ ${v * v} = ${n(a)}`)
          })
        },
        {
          tipo: 'op', ini: [6], rnd: () => [azar(3, 9)],
          make: a => ({
            q: '¿Cuál es la más cerrada?', ok: 0, ops: [m(`${y_} = −${a}${xe(2)}`), m(`${y_} = 2${xe(2)}`), m(`${y_} = ${fr(1, a)}${xe(2)}`)],
            pistas: ['El signo no dice cuánto se cierra.', `Compará las distancias al 0: ${a}, 2 y ${m(fr(1, a))}.`],
            err: [[1, `${a} está más lejos del 0 que 2, aunque sea negativo.`], [2, 'Esa es la más abierta: sus alturas son las más chicas.']],
            por: `−${a} es el que está más lejos del 0.`
          })
        },
        {
          tipo: 'op', ini: [3, 1], rnd: () => [azar(1, 4), azar(0, 2)],
          make: (v, w) => { const a = [1, -1, 2][w] * (v % 2 ? 1 : .5), t = [1, -1, 1][w] * (v % 2 ? 1 : .5); return {
            q: '¿Cuál es la fórmula?' + ejes({ ex: [-4, 4, 1], ey: t > 0 ? [-1, 8, 1] : [-8, 1, 1], alto: 190, curvas: [[z => t * z * z]], puntos: [[2, 4 * t, '']], rot: `Parábola con vértice en el origen que pasa por (2; ${n(4 * t)})` }), ok: 2, ops: [m(`${y_} = ${coef(-t, xe(2)).replace('0,5', fr(1, 2))}`), m(`${y_} = ${coef(2 * t, xe(2))}`), m(`${y_} = ${coef(t, xe(2)).replace('0,5', fr(1, 2))}`)],
            pistas: ['¿Hacia dónde abre?', `El punto marcado es ${m(par(2, 4 * t))}. Reemplazalo.`],
            err: [[0, 'Esa abre para el otro lado.'], [1, `Esa pasaría por ${m(par(2, 8 * t))}.`]],
            por: `Con ${m(`${x} = 2`)} da ${n(4 * t)}.` }; }
        },
        {
          tipo: 'txt', q: `Una parábola ${m(`${y_} = ${a_}${xe(2)}`)} pasa por (5; 40). Sin calcular ${a_}, ¿por qué otro punto pasa seguro?`,
          modelo: 'Por (−5; 40). El cuadrado de 5 y el de −5 son iguales, así que las dos entradas dan la misma salida. También pasa por (0; 0), que es el vértice.',
          mirar: ['Usa la simetría.', 'Da el punto (−5; 40) o el (0; 0), con la razón.']
        }
      ]
    },
    {
      id: 'canonica', t: 'Forma canónica: se ve el vértice', sec: 'Sección 3', pag: '79 y 80', antes: ['ax2'],
      meta: 'Leer el vértice, el eje y el máximo o el mínimo en la fórmula.',
      esencial: [
        [`${m(`${y_} = ${a_}(${x} − ${h_})<sup>2</sup> + ${k_}`)} es la forma canónica.`, `Su vértice es ${m(`(${h_}; ${k_})`)}.`],
        [`El signo de adentro se lee al revés.`, `En ${m(`(${x} + 5)<sup>2</sup>`)} el vértice está en −5: ahí el paréntesis da 0.`],
        [`El eje es la recta ${m(`${x} = ${h_}`)}.`, 'Pasa por el vértice.'],
        [`${k_} es el mínimo o el máximo.`, `Mínimo si ${m(`${a_} > 0`)}. Máximo si ${m(`${a_} &lt; 0`)}.`]
      ],
      fig: () => ejes({ ex: [-2, 8, 1], ey: [-4, 7, 1], alto: 220, curvas: [[t => 2 * (t - 4) ** 2 - 3]], guias: [[4, -4, 4, 7]], puntos: [[4, -3, '(4; −3)', 9, 12]], rot: 'La parábola y = 2(x − 4)² − 3, con vértice en (4; −3) y su eje' }) + mover('parabola', 'Mover la parábola'),
      ejemplo: {
        t: 'Escribir la parábola con vértice (4; −3) que pasa por (6; 5)',
        pasos: [
          [`${y_} = ${a_}(${x} − 4)<sup>2</sup> − 3`, 'Ponemos el vértice en la forma canónica.'],
          [`5 = ${a_}(6 − 4)<sup>2</sup> − 3`, 'Reemplazamos el punto.'],
          [`5 = 4${a_} − 3`, 'Resolvemos el cuadrado.'],
          [`${a_} = 2`, 'Sumamos 3 y dividimos por 4.'],
          [`${y_} = 2(${x} − 4)<sup>2</sup> − 3`, 'Abre hacia arriba: −3 es el mínimo.']
        ]
      },
      cuidado: `${m(`(${x} + 5)<sup>2</sup>`)} corre la parábola a la izquierda, no a la derecha.`,
      videos: [['mover-la-parabola', 'De x² a cualquier parábola']],
      ej: [
        {
          tipo: 'num', ini: [4, -7, 2], rnd: () => [nz(-5, 5), nz(-8, 8), nz(-9, 9)],
          make: (a, h, k) => ({
            q: `¿Cuál es el vértice de ${m(CAN(a, h, k))}?`, r: [h, k], rot: ['x', 'y'],
            pistas: ['¿Qué entrada hace 0 el paréntesis?', `Con ${n(h)} el paréntesis da 0. ¿Cuánto vale la salida?`],
            err: [[[-h, k], 'El signo de adentro se lee al revés.'], [[h, -k], 'El de afuera se lee con su signo.'], [[k, h], 'Están al revés.'], [[a, k], `El ${n(a)} dice cuánto se cierra, no dónde está.`]],
            por: `En ${m(`${x} = ${n(h)}`)} el paréntesis vale 0 y la salida, ${n(k)}.`
          })
        },
        {
          tipo: 'op', ini: [-2, 3, 8], rnd: () => [nz(-6, 6), nz(-7, 7), nz(-9, 9)],
          make: (a, h, k) => ({
            q: `¿Qué extremo tiene ${m(CAN(a, h, k))}?`, ok: a > 0 ? 1 : 0, ops: [`Un máximo, ${n(k)}`, `Un mínimo, ${n(k)}`, `Un ${a > 0 ? 'mínimo' : 'máximo'}, ${n(h)}`].map((t, i) => i === 2 && h === k ? `Un ${a > 0 ? 'mínimo' : 'máximo'}, ${n(h + 1)}` : t),
            pistas: ['¿Hacia dónde abre?', 'El extremo es una salida: se lee afuera del paréntesis.'],
            err: [[a > 0 ? 0 : 1, `El número de adelante es ${n(a)}: abre hacia ${a > 0 ? 'arriba' : 'abajo'}.`], [2, 'Esa es la entrada donde se alcanza, no la salida.']],
            por: `Abre hacia ${a > 0 ? 'arriba' : 'abajo'} y el vértice tiene altura ${n(k)}.`
          })
        },
        {
          tipo: 'num', ini: [3, 1, -4, 2], rnd: () => { let a; do a = azar(-4, 4); while (!a); return [a, azar(-5, 5), azar(-8, 8), elegir(1, 2, 3)]; },
          make: (a, h, k, d) => ({
            q: `Una parábola tiene vértice ${m(par(h, k))} y pasa por ${m(par(h + d, k + a * d * d))}. ¿Cuánto vale ${a_}?`, r: a,
            pistas: ['Escribí la forma canónica y reemplazá el punto.', m(`${n(k + a * d * d)} = ${a_} · ${d * d}${k ? mas(k) : ''}`)],
            err: [[a * d * d, d === 1 ? 'Revisá la cuenta.' : `Falta dividir por ${d * d}.`], [-a, 'Revisá el signo.']].filter(e => e[0] !== a),
            por: `De la altura ${n(k)} a la ${n(k + a * d * d)} hay ${n(a * d * d)}, y ${m(`${n(a * d * d)} ÷ ${d * d} = ${n(a)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [-1, -2, 1], rnd: () => { let h, k; do { h = azar(-3, 3); k = azar(-2, 2); } while (!h || !k || h === k); return [h, k, elegir(1, -1)]; },
          make: (h, k, a) => ({
            q: '¿Cuál es la fórmula?' + ejes({ ex: [-6, 6, 1], ey: [-6, 6, 1], alto: 210, curvas: [[t => a * (t - h) ** 2 + k]], puntos: [[h, k, '']], rot: `Parábola con vértice en (${n(h)}; ${n(k)})` }), ok: 1, ops: [m(CAN(a, -h, k)), m(CAN(a, h, k)), m(CAN(-a, h, k))],
            pistas: ['Leé el vértice.', `Es ${m(par(h, k))}. ¿Qué paréntesis da 0 en ${n(h)}?`],
            err: [[0, `Ese vértice está en ${m(par(-h, k))}.`], [2, 'Esa abre para el otro lado.']],
            por: `Vértice ${m(par(h, k))}, y abre hacia ${a > 0 ? 'arriba' : 'abajo'}.`
          })
        },
        {
          tipo: 'txt', q: `¿Por qué ${m(`${y_} = −5(${x} − 6)<sup>2</sup> + 11`)} nunca pasa de 11?`,
          modelo: 'Porque (x − 6)² nunca es negativo. Al multiplicarlo por −5 da 0 o un número negativo. Entonces a 11 se le suma 0 o se le resta algo. Vale 11 solo cuando x = 6.',
          mirar: ['Dice que un cuadrado nunca es negativo.', 'Dice que al multiplicar por −5 nunca es positivo.']
        }
      ]
    },
    {
      id: 'factorizada', t: 'Forma factorizada: se ven los ceros', sec: 'Sección 4', pag: '81 y 82', antes: ['canonica'],
      meta: 'Leer los ceros en la fórmula y encontrar el vértice con ellos.',
      esencial: [
        [`${m(`${y_} = ${a_}(${x} − <i>r</i>)(${x} − <i>s</i>)`)} es la forma factorizada.`, `El libro llama ${m(`${x}<sub>1</sub>`)} y ${m(`${x}<sub>2</sub>`)} a los ceros.`],
        ['Los ceros son los números que anulan cada paréntesis.', `En ${m(`(${x} + 4)(${x} − 6)`)} son −4 y 6.`],
        ['El eje pasa por el punto medio de los ceros.', `${m(fr('−4 + 6', 2))} = 1.`],
        ['El vértice está sobre el eje.', 'Reemplazamos esa entrada para saber su altura.']
      ],
      fig: () => ejes({ ex: [-5, 7, 1], ey: [-14, 6, 2], alto: 230, curvas: [[t => .5 * (t + 4) * (t - 6)]], guias: [[1, -14, 1, 6]], puntos: [[-4, 0, '−4', -6, -8], [6, 0, '6', 8, -8], [1, -12.5, '(1; −12,5)', 10, 4]], rot: 'Parábola con ceros en −4 y 6 y vértice en (1; −12,5)' }),
      ejemplo: {
        t: `Ceros y vértice de ${y_} = ${fr(1, 2)}(${x} + 4)(${x} − 6)`,
        pasos: [
          ['−4 y 6', 'Los ceros: anulan cada paréntesis.'],
          [`${fr('−4 + 6', 2)} = 1`, 'El punto medio. El eje pasa por ahí.'],
          [`${fr(1, 2)} · 5 · (−5)`, `Reemplazamos ${x} por 1: 1 + 4 = 5 y 1 − 6 = −5.`],
          ['(1; −12,5)', 'El vértice. Es un mínimo, porque abre hacia arriba.']
        ]
      },
      cuidado: `En ${m(`${y_} = 3${x}(${x} − 8)`)} los ceros son 0 y 8. El ${x} solo también es un factor.`,
      videos: [['entre-dos-ceros', 'El eje está en el medio']],
      ej: [
        {
          tipo: 'num', ini: [-3, 5, 2], rnd: () => { let r, s; do { r = azar(-9, 8); s = azar(-8, 9); } while (r >= s || r === -s); return [r, s, elegir(1, 2, 3, -1, -4)]; },
          make: (r, s, a) => ({
            q: `¿Cuáles son los ceros de ${m(FAC(a, r, s))}? Escribí primero el menor.`, r: [r, s], rot: ['Menor', 'Mayor'],
            pistas: ['¿Cuándo da 0 un producto?', 'Buscá qué número anula cada factor.'],
            err: [[[-s, -r], 'Los signos se leen al revés: buscá qué anula cada factor.'], [[s, r], 'Son esos, pero primero va el menor.'], [[-r, -s], 'Los signos se leen al revés.']],
            por: `Un factor se anula con ${n(r)} y el otro, con ${n(s)}.`
          })
        },
        {
          tipo: 'num', ini: [1, 9, 1], rnd: () => { const r = azar(-7, 5), d = azar(1, 4); return [r, r + 2 * d, elegir(1, 2, -1, -2)]; },
          make: (r, s, a) => { const h = (r + s) / 2, k = a * (h - r) * (h - s); return {
            q: `¿Cuál es el vértice de ${m(FAC(a, r, s))}?`, r: [h, k], rot: ['x', 'y'],
            pistas: [`Los ceros son ${n(r)} y ${n(s)}. ¿Cuál es su punto medio?`, `Reemplazá ${x} por ${n(h)}.`],
            err: [[[h, -k], 'Revisá el signo de la altura.'], [[-h, k], 'Revisá los signos de los ceros.'], [[h, 0], 'En el punto medio la salida no es 0: reemplazá.']],
            por: `Punto medio ${n(h)}, y ahí la salida es ${m(`${a === 1 ? '' : p(a) + ' · '}${p(h - r)} · ${p(h - s)} = ${n(k)}`)}.` }; }
        },
        {
          tipo: 'num', ini: [-1, 3, 2, 5], rnd: () => { const r = azar(-5, 3), s = r + azar(2, 6); let v; do v = azar(-6, 8); while (v === r || v === s); let a; do a = azar(-4, 4); while (!a); return [r, s, a, v]; },
          make: (r, s, a, v) => ({
            q: `Una parábola tiene ceros ${n(r)} y ${n(s)}, y pasa por ${m(par(v, a * (v - r) * (v - s)))}. ¿Cuánto vale ${a_}?`, r: a,
            pistas: [`Escribí ${m(`${y_} = ${a_}${bin(r)}${bin(s)}`)} y reemplazá el punto.`, m(`${n(a * (v - r) * (v - s))} = ${a_} · ${p(v - r)} · ${p(v - s)}`)],
            err: [[-a, 'Revisá los signos.']],
            por: m(`${n(a * (v - r) * (v - s))} ÷ ${p((v - r) * (v - s))} = ${n(a)}`)
          })
        },
        {
          tipo: 'num', ini: [2, 7], rnd: () => { const h = azar(-4, 6); return [h, h + nz(1, 7)]; },
          make: (h, s) => ({
            q: `El eje de una parábola es ${m(`${x} = ${n(h)}`)} y uno de sus ceros es ${n(s)}. ¿Cuál es el otro?`, r: 2 * h - s,
            pistas: ['Los dos ceros están a la misma distancia del eje.', `La distancia es ${s - h}. Contala para el otro lado.`],
            err: [[-s, 'El eje no es el vertical del 0: no alcanza con cambiar el signo.'], [s - h, 'Esa es la distancia al eje.']].filter(e => e[0] !== 2 * h - s),
            por: m(`${n(h)} − ${s - h} = ${n(2 * h - s)}`)
          })
        },
        {
          tipo: 'txt', q: '¿Se puede escribir en forma factorizada una parábola que abre hacia arriba y tiene vértice en (3; 2)?',
          modelo: 'No. Su punto más bajo está a altura 2, así que nunca llega a 0: no tiene ceros. La forma factorizada muestra los ceros, y acá no hay.',
          mirar: ['Dice que no tiene ceros.', 'Lo explica con la altura del vértice.']
        }
      ]
    },
    {
      id: 'vertice', t: 'Vértice de la forma polinómica', sec: 'Sección 5', pag: '82 y 83', antes: ['factorizada'],
      meta: `Encontrar el vértice de ${m(`${y_} = ${a_}${xe(2)} + ${b_}${x} + ${c_}`)}.`,
      esencial: [
        [`El eje es ${m(`${x} = −${fr(b_, `2${a_}`)}`)}.`, `${a_} y ${b_} van con su signo.`],
        ['La altura se calcula reemplazando.', 'Ponemos esa entrada en la fórmula.'],
        [`${c_} es la ordenada al origen.`, 'Es la salida de 0: ahí corta al eje vertical.'],
        ['Hay otra manera de encontrar el eje.', `Buscar dos entradas con la misma salida, ${c_}. El eje pasa por el punto medio.`]
      ],
      ejemplo: {
        t: `Vértice de ${y_} = 3${xe(2)} − 12${x} + 5`,
        pasos: [
          [`${a_} = 3, ${b_} = −12`, `${b_} es negativo.`],
          [`${x} = −${fr('−12', '2 · 3')}`, 'La fórmula del eje.'],
          [`${x} = 2`, '−12 dividido 6 es −2, y el opuesto es 2.'],
          ['3 · 2<sup>2</sup> − 12 · 2 + 5', 'Reemplazamos: 12 − 24 + 5.'],
          ['(2; −7)', 'El vértice. Abre hacia arriba: −7 es el mínimo.']
        ]
      },
      cuidado: `La fórmula empieza con un signo menos. Si ${b_} es negativo, el eje queda del lado positivo cuando ${a_} es positivo.`,
      videos: [['camino-del-vertice', '¿Por dónde viaja el vértice?']],
      ej: [
        {
          tipo: 'num', ini: [2, -20, 7], rnd: () => { const a = nz(-4, 4), h = nz(-7, 7); return [a, -2 * a * h, azar(-9, 9)]; },
          make: (a, b, c) => ({
            q: `¿En qué ${x} está el eje de ${m(POL(a, b, c))}?`, r: -b / (2 * a),
            pistas: [`Identificá ${a_} y ${b_}, con su signo.`, m(`${x} = −${fr(b, `2 · ${p(a)}`)}`)],
            err: [[b / (2 * a), 'Falta el signo menos de la fórmula.'], [-b / a, `En el denominador va ${m(`2${a_}`)}.`], [c, 'Esa es la ordenada al origen.']].filter(e => e[0] !== -b / (2 * a)),
            por: `${m(`${a_} = ${n(a)}`)} y ${m(`${b_} = ${n(b)}`)}: da ${n(-b / (2 * a))}.`
          })
        },
        {
          tipo: 'num', ini: [1, 6, 4], rnd: () => { const a = elegir(1, 1, 2, -1), h = nz(-5, 5); return [a, -2 * a * h, azar(-9, 9)]; },
          make: (a, b, c) => { const h = -b / (2 * a), k = a * h * h + b * h + c; return {
            q: `¿Cuál es el vértice de ${m(POL(a, b, c))}?`, r: [h, k], rot: ['x', 'y'],
            pistas: [`Primero el eje: ${m(`−${fr(b_, `2${a_}`)}`)}.`, `El eje está en ${n(h)}. Reemplazá para saber la altura.`],
            err: [[[-h, k], 'Revisá el signo del eje.'], [[h, c], 'Esa es la altura en 0. Reemplazá en el eje.']].filter(e => e[0][1] !== k || e[0][0] !== h),
            por: `En ${n(h)} la salida es ${m(`${n(a * h * h)}${mas(b * h)}${c ? mas(c) : ''} = ${n(k)}`)}.` }; }
        },
        {
          tipo: 'op', ini: [-4, 1, 9], rnd: () => { let a, b, c; do { a = nz(-5, 5); b = nz(-8, 8); c = nz(-9, 9); } while (new Set([a, b, c]).size < 3); return [a, b, c]; },
          make: (a, b, c) => ({
            q: `¿Dónde corta al eje vertical ${m(POL(a, b, c))}?`, ok: 2, ops: [m(par(0, a)), m(par(c, 0)), m(par(0, c))],
            pistas: ['Sobre el eje vertical, la entrada es 0.', `Reemplazá ${x} por 0.`],
            err: [[0, 'Al reemplazar por 0, ese término desaparece.'], [1, 'Ese punto está sobre el eje horizontal.']],
            por: `Con 0 los dos primeros términos valen 0 y queda ${n(c)}.`
          })
        },
        {
          tipo: 'num', ini: [2, 1], rnd: () => [nz(-6, 6), azar(-9, 9)],
          make: (h, k) => ({
            q: `¿Cuánto tiene que valer ${b_} para que ${m(`${y_} = ${xe(2)} + ${b_}${x}${k ? mas(k) : ''}`)} tenga su eje en ${m(`${x} = ${n(h)}`)}?`, r: -2 * h,
            pistas: [`La fórmula del eje es ${m(`−${fr(b_, 2)}`)}, porque ${m(`${a_} = 1`)}.`, m(`−${fr(b_, 2)} = ${n(h)}`)],
            err: [[2 * h, 'Revisá el signo.'], [h, 'Falta multiplicar por −2.'], [-h, 'Falta multiplicar por 2.']],
            por: m(`${b_} = −2 · ${p(h)} = ${n(-2 * h)}`)
          })
        },
        {
          tipo: 'txt', q: `En ${m(`${y_} = 4${xe(2)} − 24${x} + 11`)}, alguien busca las entradas con salida 11 y encuentra 0 y 6. ¿Para qué le sirve?`,
          modelo: 'Para encontrar el eje sin la fórmula. Dos entradas con la misma salida están a la misma distancia del eje, así que pasa por el punto medio: x = 3. Después reemplaza 3 y obtiene la altura del vértice.',
          mirar: ['Usa la simetría.', 'Dice que el eje es x = 3.']
        }
      ]
    },
    {
      id: 'formas', t: 'Pasar de una forma a otra', sec: 'Sección 5', pag: '83 a 85', antes: ['vertice'],
      meta: 'Elegir la forma que muestra lo que hace falta y escribirla.',
      esencial: [
        ['Las tres formas son la misma función.', `El número ${a_} es el mismo en las tres.`],
        ['Para llegar a la polinómica, desarrollamos.', 'El cuadrado de un binomio, o la distributiva.'],
        ['Para llegar a la canónica, buscamos el vértice.', `Y usamos el mismo ${a_}.`],
        ['Para llegar a la factorizada, buscamos los ceros.', 'Con suma y producto, o con diferencia de cuadrados.']
      ],
      ejemplo: {
        t: `Escribir ${y_} = ${xe(2)} − 6${x} + 5 en las otras dos formas`,
        pasos: [
          ['−1 y −5', 'Suman −6 y multiplicados dan 5.'],
          [`${y_} = (${x} − 1)(${x} − 5)`, 'La factorizada: los ceros son 1 y 5.'],
          ['3', 'El punto medio de los ceros.'],
          ['9 − 18 + 5 = −4', 'La altura en 3.'],
          [`${y_} = (${x} − 3)<sup>2</sup> − 4`, 'La canónica, con vértice (3; −4).']
        ]
      },
      cuidado: `Si ${a_} no es 1, no te lo olvides al cambiar de forma. ${m(`2${xe(2)} − 8`)} es ${m(`2(${x} − 2)(${x} + 2)`)}, no ${m(`(${x} − 2)(${x} + 2)`)}.`,
      videos: [['tres-formulas', 'Una parábola, tres fórmulas']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 2)],
          make: w => { const T_ = [['el mínimo', 1], ['los ceros', 2], ['la ordenada al origen', 0]][w]; return {
            q: `Estas tres son la misma función. ¿En cuál se ve ${T_[0]} sin hacer cuentas?`, ok: T_[1], ops: [m(POL(1, -10, 16)), m(CAN(1, 5, -9)), m(FAC(1, 2, 8))],
            pistas: ['¿Qué muestra cada forma?', ['El mínimo es la altura del vértice.', 'Un producto da 0 si algún factor es 0.', 'Es la salida de 0.'][w]],
            err: [[0, 'La polinómica muestra la salida de 0.'], [1, 'La canónica muestra el vértice.'], [2, 'La factorizada muestra los ceros.']].filter(e => e[0] !== T_[1]),
            por: ['Es −9, en 5.', 'Son 2 y 8.', 'Es 16.'][w] }; }
        },
        {
          tipo: 'op', ini: [-6, 5], rnd: () => { let h, k; do { h = nz(-8, 8); k = nz(-9, 9); } while (h * h + k === h * h || h * h + k === 0 || k === h * h); return [h, k]; },
          make: (h, k) => ({
            q: `¿Cuál es la forma polinómica de ${m(CAN(1, h, k))}?`, ok: 1, ops: [m(POL(1, 0, h * h + k)), m(POL(1, -2 * h, h * h + k)), m(POL(1, -2 * h, k))],
            pistas: ['Desarrollá el cuadrado.', m(`${cu(h)} = ${poli(1, -2 * h, h * h)}`)],
            err: [[0, 'Falta el doble producto.'], [2, `Falta sumar el ${h * h}.`]],
            por: m(`${poli(1, -2 * h, h * h)}${mas(k)}`)
          })
        },
        {
          tipo: 'num', ini: [4, 1], rnd: () => { const h = nz(-6, 6); return [h, azar(-9, 12)]; },
          make: (h, c) => ({
            q: `Pasá ${m(POL(1, -2 * h, c))} a la forma ${m(`${y_} = (${x} − ${h_})<sup>2</sup> + ${k_}`)}. ¿Cuánto valen ${h_} y ${k_}?`, r: [h, c - h * h], rot: ['h', 'k'],
            pistas: ['Buscá el vértice.', `El eje está en ${n(h)}. Reemplazá para saber ${k_}.`],
            err: [[[-h, c - h * h], `Revisá el signo de ${h_}.`], [[h, c], `${k_} es la altura en el vértice, no en 0.`]],
            por: m(CAN(1, h, c - h * h))
          })
        },
        {
          tipo: 'num', ini: [-2, 9], rnd: () => { let r, s; do { r = azar(-9, 8); s = azar(-8, 9); } while (r >= s || !r || !s || r === -s); return [r, s]; },
          make: (r, s) => ({
            q: `Pasá ${m(POL(1, -r - s, r * s))} a forma factorizada. ¿Cuáles son los ceros? Primero el menor.`, r: [r, s], rot: ['Menor', 'Mayor'],
            pistas: [`Buscá dos números que sumen ${n(-r - s)} y multiplicados den ${n(r * s)}.`, 'Los ceros son los opuestos de esos números.'],
            err: [[[-s, -r], 'Esos son los números que van sumando en los paréntesis. Los ceros son sus opuestos.'], [[s, r], 'Son esos, pero primero va el menor.']],
            por: m(FAC(1, r, s))
          })
        },
        {
          tipo: 'txt', q: `Te preguntan si ${m(`${y_} = −2(${x} − 5)<sup>2</sup> + 18`)} tiene ceros, sin calcularlos. ¿Cómo lo sabés?`,
          modelo: 'El vértice es (5; 18), arriba del eje horizontal, y la parábola abre hacia abajo. Al bajar hacia los dos lados, cruza el eje dos veces: tiene dos ceros.',
          mirar: ['Mira la altura del vértice y hacia dónde abre.', 'Concluye que hay dos ceros.']
        }
      ]
    },
    {
      id: 'maximo', t: 'Máximos y mínimos', sec: 'Secciones 3.1 y 5', pag: '80, 81 y 83', antes: ['vertice'],
      meta: 'Usar el vértice para contestar cuál es la mejor medida, el mejor precio o la mayor altura.',
      esencial: [
        ['Elegimos qué representa la entrada.', 'Un lado, un precio, un tiempo.'],
        ['Escribimos con una fórmula lo que queremos hacer máximo o mínimo.', 'Tiene que quedar una función cuadrática.'],
        ['Buscamos el vértice.', 'La entrada dice cuándo; la salida, cuánto.'],
        ['Controlamos que sirva.', 'La entrada tiene que estar en el dominio del problema.']
      ],
      fig: () => ejes({ ex: [0, 16, 2], ey: [0, 70, 10], alto: 200, curvas: [[t => t * (16 - t), 0, 16]], guias: [[8, 0, 8, 64]], puntos: [[8, 64, '(8; 64)', 8, -4], [3, 39, '(3; 39)', -8, -4]], nx: 'lado', ny: 'área', rot: 'Área del rectángulo según un lado, con máximo en 8' }),
      ejemplo: {
        t: 'Con un hilo de 32 cm se arma un rectángulo. ¿Cuál tiene más área?',
        pasos: [
          [`${x} y 16 − ${x}`, 'Los dos lados suman la mitad del hilo.'],
          [`Área = ${x}(16 − ${x})`, `Con ${x} entre 0 y 16.`],
          ['0 y 16', 'Los ceros. Su punto medio es 8.'],
          ['8 · 8 = 64', 'La altura del vértice.'],
          ['8 cm por 8 cm', 'Es un cuadrado de 64 cm². Abre hacia abajo: es un máximo.']
        ]
      },
      cuidado: 'Leé qué te preguntan. "¿Qué precio conviene?" pide la entrada. "¿Cuánto se gana?" pide la salida.',
      videos: [['el-mejor-rectangulo', '¿Cuánto se pierde?']],
      ej: [
        {
          tipo: 'num', ini: [28], rnd: () => [4 * azar(3, 24)],
          make: P0 => ({
            q: `¿Cuál es la mayor área, en m², de un rectángulo de ${P0} m de perímetro?`, r: (P0 / 4) ** 2,
            pistas: [`Los dos lados suman ${P0 / 2}.`, `El vértice de ${m(`${x}(${P0 / 2} − ${x})`)} está en ${P0 / 4}.`],
            err: [[P0 / 4, 'Ese es el lado. Falta calcular el área.'], [(P0 / 2) ** 2, `${P0 / 2} es la suma de dos lados, no un lado.`]],
            por: `Es un cuadrado de ${P0 / 4} m de lado: ${m(`${P0 / 4} · ${P0 / 4} = ${n((P0 / 4) ** 2)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [6], rnd: () => [2 * azar(1, 5)],
          make: t => ({
            q: `Un chorro de agua sube y vuelve al piso. Su altura en metros es ${m(`−5${x}(${x} − ${t})`)}, con ${x} en segundos. ¿Cuál es la altura máxima?`, r: 5 * (t / 2) ** 2,
            pistas: [`Los ceros son 0 y ${t}. ¿Cuándo llega al punto más alto?`, `Reemplazá ${x} por ${t / 2}.`],
            err: [[t / 2, 'Ese es el tiempo. Falta calcular la altura.'], [t, 'Ese es el momento en que vuelve al piso.']],
            por: m(`−5 · ${t / 2} · (−${t / 2}) = ${n(5 * (t / 2) ** 2)}`)
          })
        },
        {
          tipo: 'num', ini: [12, 9], rnd: () => { const h = azar(6, 25); return [h, azar(2, 90)]; },
          make: (h, k) => ({
            q: `La ganancia diaria de un puesto, en miles de pesos, es ${m(poli(-1, 2 * h, k - h * h))}, donde ${x} es el precio en miles. ¿Qué precio conviene, en pesos?`, r: h * 1000,
            pistas: [`Buscá el eje: ${m(`−${fr(b_, `2${a_}`)}`)}.`, `Da ${h}, en miles de pesos.`],
            err: [[h, 'El precio está en miles de pesos.'], [k * 1000, 'Esa es la ganancia, no el precio.'], [2 * h * 1000, `Falta dividir por 2.`]].filter(e => e[0] !== h * 1000),
            por: `El vértice está en ${h}: ${m('$' + n(h * 1000))}. Ahí se ganan ${m('$' + n(k * 1000))}.`
          })
        },
        {
          tipo: 'num', ini: [18], rnd: () => [2 * azar(3, 40)],
          make: s => ({
            q: `Dos números suman ${s}. ¿Cuál es el mayor producto que pueden tener?`, r: (s / 2) ** 2,
            pistas: [`Si uno es ${x}, el otro es ${m(`${s} − ${x}`)}.`, `Los ceros de ${m(`${x}(${s} − ${x})`)} son 0 y ${s}.`],
            err: [[s / 2, 'Ese es cada número. Falta multiplicarlos.'], [s - 1, `Eso da 1 por ${s - 1}. Probá con números más parecidos.`]],
            por: m(`${s / 2} · ${s / 2} = ${n((s / 2) ** 2)}`)
          })
        },
        {
          tipo: 'txt', q: `Para un rectángulo de 32 cm de perímetro, el área es ${m(`64 − (${x} − 8)<sup>2</sup>`)}. ¿Qué dice el ${m(`(${x} − 8)<sup>2</sup>`)}?`,
          modelo: 'Es lo que se pierde de área por no elegir el cuadrado. Si un lado mide 8, se pierde 0. Si mide 5, se pierde 9 cm². Como un cuadrado nunca es negativo, ningún rectángulo pasa de 64.',
          mirar: ['Dice que es lo que falta para llegar a 64.', 'Dice que vale 0 solo cuando el lado es 8.']
        }
      ]
    },
    conMat({
      id: 'graficar', t: 'Graficar y estudiar una parábola', sec: 'Sección 5.2', pag: '84', antes: ['formas'],
      meta: 'Dibujar una parábola con cinco puntos y leer todo lo que muestra.',
      esencial: [
        ['Primero, el eje y el vértice.', 'El eje está en {−[b/2a]}. La altura se calcula reemplazando.'],
        ['Después, los ceros.', 'Si no tiene, se usan otra entrada y su reflejo.'],
        ['Por último, la ordenada al origen y su reflejo.', 'Dos entradas a la misma distancia del eje dan la misma altura.'],
        ['Con el dibujo se lee todo.', 'Imagen y extremo, en las alturas. Signo y crecimiento, en las entradas.']
      ],
      fig: () => ejes({ ex: [-1, 7, 1], ey: [-5, 7, 1], alto: 220, curvas: [[t => t * t - 6 * t + 5]], puntos: [[3, -4, '(3; −4)', 10, 12], [1, 0, '', 0, 0], [5, 0, '', 0, 0], [0, 5, '5', 9, 14], [6, 5, '(6; 5)', -10, 0]], guias: [[3, -5, 3, 7], [0, 5, 6, 5]], rot: 'Parábola con eje en 3, vértice (3; −4), ceros 1 y 5, y los puntos (0; 5) y (6; 5)' }),
      ejemplo: {
        t: 'Graficar y estudiar {f(x) = x^2 − 6x + 5}',
        pasos: [
          ['{−[−6/2] = 3}', 'El eje. Y {f(3) = 9 − 18 + 5 = −4}: el vértice es (3; −4).'],
          ['{(x − 1)(x − 5) = 0}', 'Los ceros son 1 y 5, uno a cada lado del eje.'],
          ['{f(0) = 5}', 'El 0 está a 3 del eje. Del otro lado, el 6 da la misma altura.'],
          ['Imagen [−4; +∞)', 'Abre hacia arriba: el mínimo es −4, en 3.'],
          ['Negativa en (1; 5)', 'Decrece en (−∞; 3) y crece en (3; +∞).']
        ]
      },
      cuidado: 'Los puntos se unen con una curva, no con segmentos. En el vértice la parábola no tiene punta.',
      videos: [['cinco-puntos', 'Una parábola en cinco puntos']],
      ej: [
        {
          tipo: 'num', ini: [4, -7], rnd: () => { let h, k; do { h = azar(-5, 6); k = azar(-9, 9); } while (!h || !k || h === -1 && k === -4 || h === 3 && k === -4); return [h, k]; },
          make: (h, k) => ({
            q: `¿Cuál es el vértice de {y = ${poli(1, -2 * h, h * h + k)}}?`, r: [h, k], rot: ['{x}', '{y}'],
            pistas: ['Empezá por el eje.', `{−[${n(-2 * h)}/2] = ${n(h)}}. ¿Qué altura tiene ahí?`],
            err: [[[-h, k], 'Revisá el signo en la fórmula del eje.'], [[h, h * h + k], 'Esa altura es la ordenada al origen. Reemplazá la entrada del eje.'], [[k, h], 'Están al revés.']].filter(z => z[0].join() !== [h, k].join()),
            por: `En ${n(h)} vale {${n(h * h)}${mas(-2 * h * h)}${h * h + k ? mas(h * h + k) : ''} = ${n(k)}}`
          })
        },
        {
          tipo: 'num', ini: [2, 7], rnd: () => { let h, c; do { h = azar(-6, 6); c = azar(-9, 9); } while (!h || !c); return [h, c]; },
          make: (h, c) => ({
            q: `Una parábola tiene eje {x = ${n(h)}} y pasa por (0; ${n(c)}). ¿Por qué otro punto de esa altura pasa?`, r: [2 * h, c], rot: ['{x}', '{y}'],
            pistas: ['El eje parte la parábola en dos mitades iguales.', `El 0 está a ${Math.abs(h)} del eje. ¿Qué número está a ${Math.abs(h)}, del otro lado?`],
            err: [[[-h, c], `Eso refleja respecto del eje vertical. El eje de la parábola está en ${n(h)}.`], [[h, c], 'Esa es la entrada del eje. El reflejo está a la misma distancia, del otro lado.'], [[2 * h, -c], 'El reflejo tiene la misma altura.']],
            por: `{${n(h)}${mas(h)} = ${n(2 * h)}}`
          })
        },
        {
          tipo: 'op', ini: [-1, 3, 6], rnd: () => { let l; do l = [elegir(1, -1, 2, -2), azar(-6, 6), azar(-8, 8)]; while (!l[1] || !l[2] || l[1] === l[2]); return l; },
          make: (a, h, k) => { const w = a > 0 ? 1 : 2; return {
            q: `Una parábola tiene {a = ${n(a)}} y vértice (${n(h)}; ${n(k)}). ¿Qué se puede decir?`, ok: w, ops: [`Su extremo vale ${n(h)}`, `Su mínimo es ${n(k)}, en ${n(h)}`, `Su máximo es ${n(k)}, en ${n(h)}`],
            pistas: ['¿Hacia dónde abre?', 'El extremo es una altura.'],
            err: [[0, `${n(h)} dice dónde está el extremo. Cuánto vale se lee en la altura.`], [3 - w, `{a} es ${a > 0 ? 'positivo: abre hacia arriba' : 'negativo: abre hacia abajo'}.`]],
            por: `Abre hacia ${a > 0 ? 'arriba: el vértice es el punto más bajo' : 'abajo: el vértice es el punto más alto'}.` }; }
        },
        {
          tipo: 'op', ini: [-4, 2, 1], rnd: () => { const p = azar(-6, 3); return [p, p + 2 * azar(1, 4), elegir(1, -1)]; },
          make: (p, q, a) => { const h = (p + q) / 2; return {
            q: `Una parábola abre hacia ${a > 0 ? 'arriba' : 'abajo'} y sus ceros son ${n(p)} y ${n(q)}. ¿Dónde crece?`, ok: a > 0 ? 1 : 0, ops: [`En (−∞; ${n(h)})`, `En (${n(h)}; +∞)`, `En (${n(p)}; ${n(q)})`],
            pistas: ['El eje está en el medio de los ceros.', `El vértice está en ${n(h)}. ¿De qué lado sube?`],
            err: [[a > 0 ? 0 : 1, 'De ese lado baja.'], [2, 'Entre los ceros baja y sube. Ese intervalo sirve para el signo.']],
            por: `El vértice está en ${n(h)}, y la parábola abre hacia ${a > 0 ? 'arriba' : 'abajo'}.` }; }
        },
        {
          tipo: 'txt', q: '{y = x^2 − 4x + 7} no tiene ceros. ¿Cómo conseguís cinco puntos para dibujarla?',
          modelo: 'El eje está en 2 y el vértice es (2; 3). La ordenada al origen es 7: (0; 7), y su reflejo es (4; 7). Falta otro par: con 1 da 4, y su reflejo es (3; 4). Con esos cinco puntos se dibuja.',
          mirar: ['Usa el vértice y la ordenada con su reflejo.', 'Suma otra entrada y su reflejo.']
        }
      ]
    })
  ],

  diag: [
    { t: 'ax2', q: `¿Cómo es ${m(`${y_} = −4${xe(2)}`)} comparada con ${m(`${y_} = ${xe(2)}`)}?`, ok: 1, ops: ['Abre hacia abajo y es más abierta', 'Abre hacia abajo y es más cerrada', 'Abre hacia arriba y es más cerrada'], err: { 0: '−4 está a distancia 4 del 0: cada altura es 4 veces la otra.', 2: 'El signo menos la da vuelta.' } },
    { t: 'ax2', q: `¿Qué punto está en ${m(`${y_} = 3${xe(2)}`)}?`, ok: 0, ops: ['(−2; 12)', '(2; 36)', '(−2; −12)'], err: { 1: 'Primero se eleva: 3 · 4.', 2: 'El cuadrado de −2 es 4, positivo.' } },
    { t: 'canonica', q: `¿Cuál es el vértice de ${m(CAN(2, -1, 6))}?`, ok: 2, ops: ['(1; 6)', '(2; 6)', '(−1; 6)'], err: { 0: 'El paréntesis da 0 con −1.', 1: 'El 2 dice cuánto se cierra.' } },
    { t: 'canonica', q: `¿Qué valor extremo tiene ${m(CAN(-3, 4, 5))}?`, ok: 1, ops: ['Mínimo 5', 'Máximo 5', 'Máximo 4'], err: { 0: 'El −3 hace que abra hacia abajo.', 2: '4 es la entrada, no la salida.' } },
    { t: 'factorizada', q: `¿Cuáles son los ceros de ${m(FAC(5, -7, 2))}?`, ok: 0, ops: ['−7 y 2', '7 y −2', '5, −7 y 2'], err: { 1: 'Buscá qué número anula cada paréntesis.', 2: 'El 5 no se anula nunca.' } },
    { t: 'factorizada', q: 'Una parábola tiene ceros en 3 y 11. ¿Por dónde pasa el eje?', ok: 2, ops: [m(`${x} = 14`), m(`${x} = 4`), m(`${x} = 7`)], err: { 0: 'Falta dividir la suma por 2.', 1: 'Esa es la distancia del eje a cada cero.' } },
    { t: 'vertice', q: `¿Dónde está el eje de ${m(POL(1, 8, 3))}?`, ok: 1, ops: [m(`${x} = 4`), m(`${x} = −4`), m(`${x} = −8`)], err: { 0: 'La fórmula lleva un signo menos.', 2: 'Falta dividir por 2.' } },
    { t: 'vertice', q: `¿Qué altura tiene el vértice de ${m(POL(1, -4, 9))}?`, ok: 0, ops: ['5', '9', '2'], err: { 1: 'Esa es la altura en 0.', 2: 'Esa es la entrada del vértice.' } },
    { t: 'formas', q: `¿Qué forma muestra el vértice sin cuentas?`, ok: 2, ops: ['La polinómica', 'La factorizada', 'La canónica'], err: { 0: 'Muestra la ordenada al origen.', 1: 'Muestra los ceros.' } },
    { t: 'formas', q: `¿Cuál es igual a ${m(CAN(1, 2, -9))}?`, ok: 0, ops: [m(FAC(1, 5, -1)), m(FAC(1, 2, -9)), m(FAC(1, 3, -3))], err: { 1: '2 y −9 son las coordenadas del vértice, no los ceros.', 2: `Falta tener en cuenta el ${m(`${x} − 2`)}: ${m(`${x} − 2 = 3`)} o ${m(`${x} − 2 = −3`)}.` } },
    { t: 'maximo', q: `La altura de una pelota es máxima en el vértice (2; 23), con el tiempo en segundos y la altura en metros. ¿A qué altura llega?`, ok: 1, ops: ['2 m', '23 m', '46 m'], err: { 0: 'Ese es el tiempo, en segundos.', 2: 'No hay que multiplicar: la altura es la salida.' } },
    { t: 'maximo', q: 'Un rectángulo tiene 48 m de perímetro. ¿Qué medidas dan la mayor área?', ok: 2, ops: ['23 por 1', '16 por 8', '12 por 12'], err: { 0: 'Da 23 m². Hay mejores.', 1: 'Da 128 m². Hay mejores.' } },
    ...conMat([
    { t: 'graficar', q: 'Una parábola tiene eje {x = 5} y pasa por (2; 9). ¿Por qué otro punto pasa?', ok: 2, ops: ['(−2; 9)', '(5; 9)', '(8; 9)'], err: { 0: 'El reflejo se toma respecto del eje de la parábola, que está en 5.', 1: 'Ese está sobre el eje. El reflejo está del otro lado.' } },
    { t: 'graficar', q: '{f(x) = x^2 − 6x + 5} tiene vértice (3; −4) y ceros 1 y 5. ¿Dónde es negativa?', ok: 0, ops: ['En (1; 5)', 'En (−∞; 3)', 'En (−∞; 1) y en (5; +∞)'], err: { 1: 'Ahí decrece. El signo cambia en los ceros.', 2: 'Abre hacia arriba: a los costados está arriba del eje.' } }
    ])
  ],

  examen: [
    { temas: ['ax2'], q: ['Contestá sin graficar.', [`¿Qué parábola ${m(`${y_} = ${a_}${xe(2)}`)} pasa por (−3; 27)?`, `Ordená de la más abierta a la más cerrada: ${m(`−3${xe(2)}`)}, ${m(`0,4${xe(2)}`)}, ${m(`2${xe(2)}`)}.`]],
      res: [`<b>a)</b> ${m(`27 = 9${a_}`)}: ${m(`${y_} = 3${xe(2)}`)}.`, `<b>b)</b> ${m(`0,4${xe(2)}`)}, ${m(`2${xe(2)}`)}, ${m(`−3${xe(2)}`)}. Miramos la distancia al 0.`],
      si: 'En b no usa el signo para ordenar.', no: 'Poner −3 primero por ser el menor.' },
    { temas: ['canonica'], q: [`Mirá ${m(CAN(-2, 1, 8))}.`, ['Escribí el vértice y el eje.', '¿Tiene máximo o mínimo? ¿Cuál?', '¿Cuál es su imagen?', 'Calculá los ceros.']],
      res: [`<b>a)</b> Vértice (1; 8) y eje ${m(`${x} = 1`)}.`, '<b>b)</b> Máximo 8, porque abre hacia abajo.', '<b>c)</b> (−∞; 8].', `<b>d)</b> ${m(`(${x} − 1)<sup>2</sup> = 4`)}: ${m(`${x} − 1 = 2`)} o ${m(`${x} − 1 = −2`)}. Son 3 y −1.`],
      si: 'Escribe la imagen con las salidas.', no: 'Poner el vértice en (−1; 8).' },
    { temas: ['factorizada'], q: ['Una parábola corta el eje horizontal en −2 y en 6 y pasa por (4; 24).', ['Escribí su fórmula.', 'Calculá el vértice.']],
      res: [`<b>a)</b> ${m(`24 = ${a_} · 6 · (−2)`)}, así que ${m(`${a_} = −2`)}: ${m(FAC(-2, -2, 6))}.`, `<b>b)</b> El eje es ${m(`${x} = 2`)}. La altura, ${m('−2 · 4 · (−4) = 32')}: (2; 32).`],
      si: `Encuentra ${a_} con el punto.`, no: `Suponer que ${a_} es 1.` },
    { temas: ['vertice'], q: [`Encontrá el vértice y la ordenada al origen de ${m(POL(2, 20, 41))}.`, ['El vértice.', 'La ordenada al origen.']],
      res: [`<b>a)</b> ${m(`${x} = −${fr(20, 4)} = −5`)}. La altura: ${m('2 · 25 − 100 + 41 = −9')}. Es (−5; −9).`, '<b>b)</b> 41.'],
      si: 'Reemplaza −5 en toda la fórmula, con paréntesis.', no: 'Poner el eje en 5.' },
    { temas: ['formas', 'vertice'], q: [`Escribí ${m(POL(3, -18, 24))} en las otras dos formas.`, ['Factorizada.', 'Canónica.']],
      res: [`<b>a)</b> ${m(`3(${poli(1, -6, 8)})`)}. −2 y −4 suman −6 y multiplicados dan 8: ${m(FAC(3, 2, 4))}.`, `<b>b)</b> El eje es ${m(`${x} = 3`)} y la altura, ${m('27 − 54 + 24 = −3')}: ${m(CAN(3, 3, -3))}.`],
      si: 'Conserva el 3 en las dos formas.', no: 'Perder el 3 al factorizar.' },
    { temas: ['maximo'], q: ['Se cerca un gallinero rectangular contra un arroyo, que no necesita alambre. Hay 52 m de alambre.', [`Si ${x} es cada lado perpendicular al arroyo, escribí el área.`, '¿Qué medidas dan la mayor área?', '¿Cuánto vale?']],
      res: [`<b>a)</b> El otro lado mide ${m(`52 − 2${x}`)}. El área es ${m(`${x}(52 − 2${x})`)}.`, `<b>b)</b> Los ceros son 0 y 26. El eje es ${m(`${x} = 13`)}: 13 m y 26 m.`, `<b>c)</b> ${m('13 · 26 = 338')} m².`],
      si: 'Resta dos lados, porque el arroyo reemplaza al cuarto.', no: 'Contestar que es un cuadrado, como si se cercaran los cuatro lados.' }
  ]
};
})();

CAPS[6].resumen = {
  ax2: [
    ['La parábola más simple', 'Es el gráfico de {y = x^{2}}. Baja hasta el origen y después sube, igual de los dos lados.', '3 y −3 dan lo mismo: 9.', '{(−x)^{2} = x^{2}}', 'El punto donde cambia de sentido se llama vértice. La recta vertical que pasa por él es el eje de simetría.'],
    ['Abrirla, cerrarla o darla vuelta', 'El número de adelante multiplica todas las alturas.', 'En el dibujo, {4x^{2}} es más cerrada que {x^{2}}, y {−[1/4]x^{2}} es más abierta y va hacia abajo.', '{y = ax^{2}}<br>{a} positivo: abre hacia arriba.<br>{a} negativo: abre hacia abajo.', 'Para saber si es más cerrada, mirá qué tan lejos del 0 está {a}, sin importar el signo.']
  ],
  canonica: [
    ['La forma que muestra el vértice', 'Buscá qué entrada hace 0 el paréntesis. Lo que queda afuera es la altura.', '{y = 2(x − 4)^{2} − 3}: el paréntesis da 0 con 4, y queda −3. El vértice es (4; −3).', '{y = a(x − h)^{2} + k} tiene vértice {(h; k)}.', 'Se llama forma canónica. {k} es el mínimo si {a} es positivo, y el máximo si es negativo.']
  ],
  factorizada: [
    ['La forma que muestra los ceros', 'Un producto da 0 si algún factor da 0. Buscá qué número anula cada paréntesis.', '{y = [1/2](x + 4)(x − 6)} vale 0 en −4 y en 6.', '{y = a(x − x_1)(x − x_2)} tiene ceros {x_1} y {x_2}.', 'Si la parábola no toca el eje horizontal, no tiene esta forma.'],
    ['El eje está en el medio', 'Los dos ceros están a la misma distancia del eje.', 'Entre −4 y 6, el medio es 1. Ahí está el vértice.', 'El eje pasa por {[x_1 + x_2/2]}.', '']
  ],
  vertice: [
    ['Encontrar el eje con una cuenta', 'Tomás el número que acompaña a {x}, le cambiás el signo y lo dividís por el doble del que acompaña a {x^{2}}.', 'En {3x^{2} − 12x + 5}, el opuesto de −12 es 12, y {12 ÷ 6 = 2}. El eje es {x = 2}.', 'En {y = ax^{2} + bx + c}, el eje es {x = −[b/2a]}.', 'Para la altura del vértice, reemplazá esa entrada en la fórmula.'],
    ['Dónde corta al eje vertical', 'Es la salida de 0: el número que está solo.', '{3x^{2} − 12x + 5} pasa por (0; 5).', 'La ordenada al origen es {c}.', '']
  ],
  formas: [
    ['Tres maneras de escribir lo mismo', 'Cada una deja ver algo distinto. Elegí la que muestra lo que te piden.', '{x^{2} − 6x + 5}, {(x − 1)(x − 5)} y {(x − 3)^{2} − 4} son la misma función.', 'Polinómica: la salida de 0.<br>Factorizada: los ceros.<br>Canónica: el vértice.', 'El número {a} es el mismo en las tres.']
  ],
  maximo: [
    ['La mejor opción está en el vértice', 'Si lo que querés hacer máximo o mínimo es una función cuadrática, buscá su vértice.', 'Con 32 cm de hilo, el área es {x(16 − x)}. Vale 0 en 0 y en 16, así que el vértice está en 8: un cuadrado de 64 cm².', '', 'La entrada dice cuándo o con qué medida. La salida dice cuánto.']
  ],
  graficar: [
    ['Cinco puntos', 'El vértice, los dos ceros, la ordenada al origen y su reflejo. Se unen con una curva.', '{y = x^{2} − 6x + 5}: (3; −4), (1; 0), (5; 0), (0; 5) y (6; 5).', '', 'Si no tiene ceros, usá otra entrada y su reflejo.'],
    ['Leer el dibujo', 'El vértice da la imagen, el extremo y dónde cambia el crecimiento. Los ceros separan los signos.', 'Imagen [−4; +∞), mínimo −4 en 3, negativa en (1; 5).', '', '']
  ]
};
CAPS[6].figs = { ax2: 1, canonica: 0, factorizada: 0, maximo: 0, graficar: 0 };
