// Capítulo 4
CAPS[4] = (() => {
const f_ = '<i>f</i>', g_ = '<i>g</i>', y_ = '<i>y</i>', INF = Infinity, t_ = '<i>t</i>';
const v = s => `|${s}|`, fx = s => `${f_}(${s})`;
const V = (h, k, a = 1) => `${y_} = ${a === 1 ? '' : a === -1 ? '−' : n(a)}${v(h ? `${x}${mas(-h)}` : x)}${k ? mas(k) : ''}`;
// Curva suave de tercer grado con ceros a, b, c
const cubica = (a, b, c, k = .25) => t => k * (t - a) * (t - b) * (t - c);
return {
  num: 4, titulo: 'Estudio de funciones: dominio, ceros y crecimiento', corto: 'estudio de funciones', neg: true,
  mapa: [['dominio'], ['signo', 'crecer'], ['mover'], ['estirar'], ['estudio']],
  fuera: 'El conjunto de llegada (sección 1.1, página 54) y la prueba de que una función crece comparando dos entradas con letras (sección 3, página 59) no están en esta ruta: si entran, estudialos del libro.',
  previo: 'Este capítulo usa los <a href="#1/intervalos">intervalos</a> y el <a href="#1/modulo">valor absoluto</a> (capítulo 1).',
  pregunta: 'un termómetro anota la temperatura cada 3 horas. ¿Qué se puede leer en el gráfico y qué no?',

  temas: [
    {
      id: 'dominio', t: 'Dominio e imagen', sec: 'Sección 1', pag: '52 a 55', antes: [],
      meta: 'Decidir qué entradas admite una función y qué salidas da.',
      esencial: [
        ['El dominio son las entradas que admite.', 'Lo decide la situación o la fórmula.'],
        ['La imagen son las salidas que efectivamente da.', 'En el gráfico, el dominio es la sombra sobre el eje horizontal y la imagen, la sombra sobre el vertical.'],
        ['Con una fracción: el denominador no puede ser 0.', `${m(fr(5, `${x} − 7`))} admite todos los reales menos 7.`],
        ['Con una raíz cuadrada: el radicando no puede ser negativo.', `${m(raiz(`${x} − 7`))} pide ${m(`${x} ≥ 7`)}: el dominio es ${m(iv(7, INF, 1, 0))}.`]
      ],
      fig: () => ejes({ ex: [-1, 8, 1], ey: [-1, 6, 1], alto: 180, curvas: [[t => 5 - (t - 1) * 4 / 5, 1, 6]], puntos: [[1, 5, ''], [6, 1, '']], guias: [[1, 5, 1, 0], [6, 1, 6, 0], [1, 5, 0, 5], [6, 1, 0, 1]], rot: 'Un segmento de (1; 5) a (6; 1): dominio de 1 a 6, imagen de 1 a 5' }),
      ejemplo: {
        t: 'Un bidón de 45 L se vacía a 5 L por minuto. Dominio e imagen del volumen',
        pasos: [
          [`${f_}(${t_}) = 45 − 5${t_}`, 'El volumen después de t minutos.'],
          [`45 − 5${t_} = 0`, '¿Cuándo queda vacío?'],
          [`${t_} = 9`, 'A los 9 minutos.'],
          ['Dominio: [0; 9]', 'El tiempo empieza en 0 y termina cuando se vacía.'],
          ['Imagen: [0; 45]', 'El volumen va de 45 L a 0 L.']
        ]
      },
      cuidado: 'La fórmula del bidón se puede calcular con 20 minutos: da −55. Pero esa entrada no está en el dominio, porque no puede haber −55 litros.',
      videos: [['sombras-del-grafico', 'Las sombras de un gráfico']],
      ej: [
        {
          tipo: 'num', ini: [3], rnd: () => { let a; do a = azar(-9, 9); while (!a); return [a]; },
          make: a => ({
            q: `¿Qué número no está en el dominio de ${m(`${fx(x)} = ${fr(9, `${x}${mas(a)}`)}`)}?`, r: -a,
            pistas: ['¿Qué cuenta no se puede hacer?', `¿Cuándo es 0 ${m(`${x}${mas(a)}`)}?`],
            err: [[a, 'Reemplazalo en el denominador: no da 0.'], [0, 'Con 0 el denominador no es 0: se puede.']],
            por: `Con ${m(`${x} = ${n(-a)}`)} habría que dividir por 0.`
          })
        },
        {
          tipo: 'op', ini: [4], rnd: () => [azar(1, 9)],
          make: a => ({
            q: `¿Cuál es el dominio de ${m(`${fx(x)} = ${raiz(`${x} + ${a}`)}`)}?`, ok: 1, ops: [m(iv(a, INF, 1, 0)), m(iv(-a, INF, 1, 0)), m(iv(-a, INF))],
            pistas: ['¿Qué números no tienen raíz cuadrada?', m(`${x} + ${a} ≥ 0`)],
            err: [[0, `Probá con 0: ${m(raiz(a))} se puede calcular.`], [2, `Con −${a} da ${m(raiz(0))}, que es 0: entra.`]],
            por: `${m(`${x} + ${a} ≥ 0`)} es ${m(`${x} ≥ −${a}`)}.`
          })
        },
        {
          tipo: 'num', ini: [30, 4], rnd: () => { const c = azar(2, 6); return [c * azar(4, 12), c]; },
          make: (a, c) => ({
            q: `Una impresora tiene ${a} hojas y usa ${c} por minuto hasta terminarlas. El tiempo va de 0 a M. ¿Cuánto vale M? ¿Y la mayor cantidad de hojas?`, r: [a / c, a], rot: ['M', 'Mayor cantidad'],
            pistas: [`La cantidad es ${m(`${a} − ${c}${t_}`)}.`, '¿Cuándo es 0? ¿Y cuánto hay al empezar?'],
            err: [[[a, a / c], 'Están al revés: M es un tiempo.']],
            por: `Se termina a los ${n(a / c)} minutos. Dominio ${m(iv(0, a / c, 1, 1))}, imagen ${m('[0; ' + a + ']')}.`
          })
        },
        {
          tipo: 'num', ini: [-2, 1, 4, 6], rnd: () => { const a = azar(-3, 0), c = azar(1, 3); return [a, c, a + azar(3, 5), c + azar(2, 3)]; },
          make: (a, b, c, d) => ({
            q: '¿Cuál es la imagen de esta función? Escribí la menor y la mayor salida.' + ejes({ ex: [-4, 6, 1], ey: [-1, 7, 1], alto: 190, curvas: [[t => b + (d - b) * (t - a) / (c - a), a, c]], puntos: [[a, b, ''], [c, d, '']], rot: 'Un segmento que sube' }), r: [b, d], rot: ['Menor', 'Mayor'],
            pistas: ['La imagen se lee en el eje vertical.', '¿A qué altura empieza y a qué altura termina?'],
            err: [[[a, c], 'Eso es el dominio: lo leíste en el eje horizontal.'], [[d, b], 'Son esas, pero al revés.']],
            por: `La sombra sobre el eje vertical va de ${n(b)} a ${n(d)}.`
          })
        },
        {
          tipo: 'txt', q: `Las funciones ${m(raiz(`${x} − 6`))} y ${m(fr(1, raiz(`${x} − 6`)))} se parecen. ¿Tienen el mismo dominio?`,
          modelo: 'No. En la primera x puede ser 6, porque la raíz de 0 es 0: el dominio es [6; +∞). En la segunda, con 6 habría que dividir por 0. El dominio es (6; +∞).',
          mirar: ['Prueba qué pasa con el 6 en cada una.', 'Usa corchete en una y paréntesis en la otra.']
        }
      ]
    },
    {
      id: 'signo', t: 'Ceros y signo', sec: 'Sección 2', pag: '55 a 58', antes: ['dominio'],
      meta: 'Encontrar dónde una función vale 0, dónde es positiva y dónde es negativa.',
      esencial: [
        ['Un cero es una entrada con salida 0.', 'En el gráfico, donde toca el eje horizontal.'],
        ['Positividad: las entradas con salida mayor que 0.', 'El gráfico está arriba del eje.'],
        ['Negatividad: las entradas con salida menor que 0.', 'El gráfico está abajo del eje.'],
        ['Con la fórmula: una ecuación para los ceros y una inecuación para el signo.', 'Al dividir por un negativo, el orden se da vuelta.'],
        ['Si el gráfico no tiene cortes, el signo no cambia entre dos ceros seguidos.', 'Alcanza con mirar un punto de cada tramo.']
      ],
      fig: () => ejes({ ex: [-4, 5, 1], ey: [-4, 4, 1], alto: 190, curvas: [[cubica(-3, 1, 4, .16)]], puntos: [[-3, 0, ''], [1, 0, ''], [4, 0, '']], rot: 'Curva con ceros en −3, 1 y 4' }),
      ejemplo: {
        t: `Ceros y signo de ${f_}(${x}) = −5${x} + 20`,
        pasos: [
          [`−5${x} + 20 = 0`, 'Para el cero, igualamos a 0.'],
          [`${x} = 4`, 'El cero es 4.'],
          [`−5${x} + 20 > 0`, 'Para la positividad.'],
          [`−5${x} > −20`, 'Restamos 20.'],
          [`${x} &lt; 4`, 'Dividimos por −5 y damos vuelta el signo.'],
          ['Positiva en (−∞; 4)', 'Y negativa en (4; +∞).']
        ]
      },
      cuidado: 'La positividad se escribe con entradas, no con salidas. "Es positiva entre −3 y 1" habla del eje horizontal.',
      videos: [['signo-por-tramos', '¿Dónde cambia el signo?']],
      ej: [
        {
          tipo: 'num', ini: [4, -28], rnd: () => { let a, z; do { a = azar(-6, 6); z = azar(-8, 8); } while (!a || !z || Math.abs(a) === 1); return [a, -a * z]; },
          make: (a, b) => ({
            q: `¿Cuál es el cero de ${m(`${fx(x)} = ${recta1(a, b)}`)}?`, r: -b / a,
            pistas: ['¿Qué ecuación hay que resolver?', m(`${recta1(a, b)} = 0`)],
            err: [[b / a, 'Revisá el signo al despejar.'], [b, 'Esa es la salida cuando la entrada es 0.']],
            por: `${m(`${coef(a, x)} = ${n(-b)}`)}, así que ${m(`${x} = ${n(-b / a)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [-2, 3], rnd: () => { let a; do a = azar(-5, 5); while (!a); return [a, azar(-6, 6)]; },
          make: (a, z) => ({
            q: `¿Dónde es positiva ${m(`${fx(x)} = ${recta1(a, -a * z)}`)}?`, ok: a > 0 ? 0 : 2, ops: [m(iv(z, INF)), m(iv(-z - 1, INF, 1)), m(iv(-INF, z))],
            pistas: [`Resolvé ${m(`${recta1(a, -a * z)} > 0`)}.`, `El cero es ${n(z)}. ¿La recta sube o baja?`],
            err: [[1, `Buscá primero el cero: es ${n(z)}.`], a > 0 ? [2, 'La pendiente es positiva: a la izquierda del cero es negativa.'] : [0, 'Al dividir por un negativo, el orden se da vuelta.']],
            por: a > 0 ? `La recta sube y corta el eje en ${n(z)}: es positiva después.` : `La recta baja y corta el eje en ${n(z)}: es positiva antes.`
          })
        },
        {
          tipo: 'op', ini: [-2, 0, 3], rnd: () => { const a = azar(-3, -1), b = a + azar(1, 3); return [a, b, b + azar(2, 3)]; },
          make: (a, b, c) => ({
            q: '¿Dónde es negativa esta función?' + ejes({ ex: [-4, 6, 1], ey: [-4, 4, 1], alto: 180, curvas: [[cubica(a, b, c, .3)]], puntos: [[a, 0, ''], [b, 0, ''], [c, 0, '']], rot: 'Curva con tres ceros' }), ok: 1, ops: [m(`${iv(a, b)} ∪ ${iv(c, INF)}`), m(`${iv(-INF, a)} ∪ ${iv(b, c)}`), m(iv(b, c))],
            pistas: ['¿Dónde está el gráfico debajo del eje?', 'Hay dos tramos.'],
            err: [[0, 'Ahí el gráfico está arriba del eje.'], [2, 'Falta un tramo, a la izquierda.']],
            por: `Está debajo antes de ${n(a)} y entre ${n(b)} y ${n(c)}.`
          })
        },
        {
          tipo: 'op', ini: [5, 2], rnd: () => [azar(1, 6), azar(1, 9)],
          make: (a, b) => ({
            q: `¿Cuántos ceros tiene ${m(`${fx(x)} = ${xe(2)} + ${b}`)}?`, ok: 2, ops: ['Dos', 'Uno: el 0', 'Ninguno'],
            pistas: [`¿Puede ${m(`${xe(2)}`)} valer −${b}?`, 'Un cuadrado nunca es negativo.'],
            err: [[0, `Haría falta ${m(`${xe(2)} = −${b}`)}.`], [1, `Con 0 la salida es ${b}, no 0.`]],
            por: `La salida es siempre ${b} o más: el gráfico no toca el eje.`
          })
        },
        {
          tipo: 'txt', q: 'Un gráfico sin cortes tiene ceros en 2 y en 9, y ninguno en el medio. En 5 la salida es −3. ¿Cuánto podés decir de la salida en 7?',
          modelo: 'Que es negativa. Entre dos ceros seguidos, si el gráfico no tiene cortes, el signo no cambia: para pasar a positivo tendría que cruzar el eje, y ahí habría otro cero. No se sabe cuánto vale, solo su signo.',
          mirar: ['Dice que es negativa.', 'Explica que para cambiar de signo haría falta otro cero.']
        }
      ]
    },
    {
      id: 'crecer', t: 'Crecimiento y extremos', sec: 'Sección 3', pag: '58 a 60', antes: ['dominio'],
      meta: 'Decir dónde crece una función, dónde decrece y cuál es su mayor salida.',
      esencial: [
        ['Crece en un intervalo si, al agrandar la entrada, siempre se agranda la salida.', 'Tiene que pasar con cualquier par de entradas del intervalo.'],
        ['Decrece si siempre se achica.', ''],
        ['Dos puntos no alcanzan.', 'Entre los dos puede subir y bajar.'],
        ['El máximo es la mayor salida; el mínimo, la menor.', 'Se dice también en qué entrada se alcanza. Puede no haber.']
      ],
      fig: () => ejes({ ex: [-1, 9, 1], ey: [-1, 7, 1], alto: 190, curvas: [[t => t < 3 ? 1 + 5 * (1 - Math.cos(Math.PI * t / 3)) / 2 : t < 7 ? 6 - 4 * (1 - Math.cos(Math.PI * (t - 3) / 4)) / 2 : 2 + 2 * (1 - Math.cos(Math.PI * (t - 7) / 2)) / 2 * .5, 0, 8]], puntos: [[0, 1, ''], [3, 6, '(3; 6)'], [7, 2, '(7; 2)', -12, 18], [8, 2.5, '']], rot: 'Sube de 0 a 3, baja de 3 a 7 y vuelve a subir hasta 8' }),
      ejemplo: {
        t: 'Leer el gráfico de "La idea", con dominio [0; 8]',
        pasos: [
          ['Crece en [0; 3]', 'De izquierda a derecha, sube.'],
          ['Decrece en [3; 7]', 'Baja hasta 7.'],
          ['Crece en [7; 8]', 'Vuelve a subir.'],
          ['Máximo: 6', 'Se alcanza en 3.'],
          ['Mínimo: 1', 'Se alcanza en 0, en el borde del dominio. En 7 vale 2, que es más.']
        ]
      },
      cuidado: 'El máximo es la salida, no la entrada. "El máximo es 6 y se alcanza en 3".',
      videos: [['comparar-dos-entradas', 'Comparar cualquier par']],
      ej: [
        {
          tipo: 'num', ini: [2, 5, 6], rnd: () => { const h = azar(-1, 4); return [h, azar(3, 6), elegir(1, .5)]; },
          make: (h, k, a) => ({
            q: '¿Cuál es el máximo de esta función y en qué entrada se alcanza?' + ejes({ ex: [-4, 7, 1], ey: [-2, 7, 1], alto: 180, curvas: [[t => k - (a > 1 ? .5 : a) * (t - h) ** 2]], puntos: [[h, k, '']], rot: 'Parábola que sube y después baja' }), r: [k, h], rot: ['Máximo', 'Entrada'],
            pistas: ['Buscá el punto más alto.', 'El máximo se lee en el eje vertical.'],
            err: [[[h, k], 'Están al revés: el máximo es la salida.']],
            por: `El punto más alto es ${m(par(h, k))}.`
          })
        },
        {
          tipo: 'op', ini: [2, 5], rnd: () => { const h = azar(-1, 4); return [h, azar(1, 3)]; },
          make: (h, k) => ({
            q: '¿Dónde crece esta función?' + ejes({ ex: [-4, 7, 1], ey: [-1, 7, 1], alto: 180, curvas: [[t => Math.min(k, 3) - 2 + .5 * (t - h) ** 2]], rot: 'Parábola que baja y después sube' }), ok: 0, ops: [m(iv(h, INF, 1, 0)), m(iv(-INF, h, 0, 1)), 'En todos los reales'],
            pistas: ['Recorré el gráfico de izquierda a derecha.', '¿Desde qué entrada empieza a subir?'],
            err: [[1, 'Ahí baja.'], [2, 'Una parte baja: no crece en todos.']],
            por: `Baja hasta ${n(h)} y desde ahí sube.`
          })
        },
        {
          tipo: 'op', ini: [1, 6, 4, 9], rnd: () => { const a = azar(-3, 2), c = a + azar(2, 6), b = azar(-2, 5); return [a, b, c, b + azar(1, 6)]; },
          make: (a, b, c, d) => ({
            q: `De una función se sabe que ${m(`${fx(n(a))} = ${n(b)}`)} y ${m(`${fx(n(c))} = ${n(d)}`)}. ¿Crece entre ${n(a)} y ${n(c)}?`, ok: 2, ops: ['Sí', 'No', 'No se puede saber'],
            pistas: ['¿Cuántos pares de entradas estás comparando?', '¿Podés dibujar una que suba, baje y vuelva a subir entre esos puntos?'],
            err: [[0, 'Entre los dos puntos puede haber bajado en algún tramo.'], [1, 'Podría crecer: por ejemplo, si es una recta.']],
            por: 'Dos puntos no alcanzan: hay que comparar cualquier par.'
          })
        },
        {
          tipo: 'op', ini: [-3], rnd: () => { let a; do a = azar(-7, 7); while (!a); return [a, azar(-9, 9)]; },
          make: (a, b = 8) => ({
            q: `¿Cómo es ${m(`${fx(x)} = ${recta1(a, b)}`)} en todos los reales?`, ok: a > 0 ? 0 : 1, ops: ['Creciente', 'Decreciente', b > 0 ? 'Creciente y después decreciente' : 'Decreciente y después creciente'],
            pistas: ['¿Qué dice la pendiente?', `Cuando la entrada aumenta 1, la salida cambia ${n(a)}.`],
            err: [[a > 0 ? 1 : 0, `La pendiente es ${n(a)}: fijate el signo.`], [2, 'Es una recta: no cambia de sentido.']],
            por: `La pendiente es ${n(a)}: ${a > 0 ? 'sube' : 'baja'} siempre.`
          })
        },
        {
          tipo: 'txt', q: `¿${m(`${fx(x)} = ${fr(1, x)}`)} tiene máximo en ${m(iv(0, INF))}?`,
          modelo: 'No. Cuanto más cerca de 0 está la entrada, más grande es la salida: con 0,1 da 10, con 0,01 da 100. Siempre se puede conseguir una salida mayor.',
          mirar: ['Prueba con entradas cercanas a 0.', 'Dice que siempre hay una salida más grande.']
        }
      ]
    },
    {
      id: 'mover', t: 'Trasladar un gráfico', sec: 'Sección 4', pag: '60 a 62', antes: ['crecer', 'signo'],
      meta: 'Correr un gráfico cambiando la fórmula, y saber hacia dónde va.',
      esencial: [
        ['Sumar afuera mueve en vertical.', `${m(`${fx(x)} + 5`)} sube 5. ${m(`${fx(x)} − 5`)} baja 5.`],
        ['Restar adentro mueve a la derecha.', `${m(fx(`${x} − 5`))} va 5 a la derecha: hace falta una entrada 5 más grande para repetir cada valor.`],
        ['Sumar adentro mueve a la izquierda.', `${m(fx(`${x} + 5`))} va 5 a la izquierda.`],
        [`La V de ${m(`${y_} = ${v(x)}`)} tiene el vértice en el origen.`, `${m(V(3, 2))} lo tiene en ${m(par(3, 2))}.`]
      ],
      fig: () => ejes({ ex: [-4, 8, 1], ey: [-1, 7, 1], alto: 190, curvas: [[Math.abs, -4, 8, 'eje'], [t => Math.abs(t - 3) + 2]], puntos: [[0, 0, ''], [3, 2, '(3; 2)', 10, 6]], rot: 'La V de |x| y la misma V corrida 3 a la derecha y 2 hacia arriba' }) + mover('transformar', 'Mover el gráfico'),
      ejemplo: {
        t: `¿Cómo se obtiene ${V(-6, -4)} a partir de ${y_} = ${v(x)}?`,
        pasos: [
          [`${x} + 6 = ${x} − (−6)`, 'Adentro hay una suma.'],
          ['6 a la izquierda', 'Con x = −6 da lo que antes daba con 0.'],
          ['4 hacia abajo', 'Afuera se resta 4.'],
          ['Vértice (−6; −4)', 'El origen fue a parar ahí.']
        ]
      },
      cuidado: `En ${m(v(`${x} − 3`))} el gráfico va a la derecha, no a la izquierda. Buscá qué entrada hace 0 lo de adentro: es 3.`,
      videos: [['el-segundo-micro', 'El segundo micro']],
      ej: [
        {
          tipo: 'num', ini: [7, -3], rnd: () => { let h, k; do { h = azar(-8, 8); k = azar(-8, 8); } while (!h || !k); return [h, k]; },
          make: (h, k) => ({
            q: `¿Dónde está el vértice de ${m(V(h, k))}?`, r: [h, k], rot: ['x', 'y'],
            pistas: ['¿Qué entrada hace 0 lo que está adentro?', `Con ${n(h)}, adentro da 0. ¿Cuánto vale la salida?`],
            err: [[[-h, k], 'El signo de adentro se lee al revés: buscá la entrada que da 0.'], [[k, h], 'Están al revés.'], [[-h, -k], 'El de afuera se lee con su signo. El de adentro, al revés.']],
            por: `Con ${m(`${x} = ${n(h)}`)} el módulo es 0 y la salida, ${n(k)}.`
          })
        },
        {
          tipo: 'op', ini: [2, 6], rnd: () => { const h = azar(1, 7); let k; do k = azar(1, 7); while (k === h); return [h, k]; },
          make: (h, k) => ({
            q: `¿Qué fórmula corre el gráfico de ${f_} ${h} a la derecha y ${k} hacia abajo?`, ok: 1, ops: [m(`${fx(`${x} + ${h}`)} − ${k}`), m(`${fx(`${x} − ${h}`)} − ${k}`), m(`${fx(`${x} − ${k}`)} − ${h}`)],
            pistas: ['El movimiento horizontal va adentro.', 'Para ir a la derecha, adentro se resta.'],
            err: [[0, 'Sumar adentro corre a la izquierda.'], [2, 'Los números están cambiados de lugar.']],
            por: `Adentro ${m(`${x} − ${h}`)} y afuera ${m(`− ${k}`)}.`
          })
        },
        {
          tipo: 'num', ini: [3, 5, 4, 2], rnd: () => [azar(-4, 6), azar(-4, 6), azar(1, 6), azar(1, 6)],
          make: (a, b, h, k) => ({
            q: `El gráfico de ${f_} pasa por ${m(par(a, b))}. ¿Por qué punto pasa seguro el de ${m(`${y_} = ${fx(`${x} − ${h}`)} + ${k}`)}?`, r: [a + h, b + k], rot: ['x', 'y'],
            pistas: ['¿Para qué lado se corre? ¿Sube o baja?', `La abscisa aumenta ${h} y la ordenada, ${k}.`],
            err: [[[a - h, b + k], 'Restar adentro corre a la derecha.'], [[a, b + k], 'También se corre en horizontal.']],
            por: `${m(`${par(a, b)}`)} pasa a ${m(par(a + h, b + k))}.`
          })
        },
        {
          tipo: 'op', ini: [-2, 1], rnd: () => { let h, k; do { h = azar(-3, 4); k = azar(-2, 3); } while (!h || !k || h === k || h === -k); return [h, k]; },
          make: (h, k) => ({
            q: '¿Cuál es la fórmula de esta V?' + ejes({ ex: [-6, 7, 1], ey: [-3, 6, 1], alto: 190, curvas: [[t => Math.abs(t - h) + k]], puntos: [[h, k, '']], rot: 'Una V trasladada' }), ok: 2, ops: [m(V(-h, k)), m(V(k, h)), m(V(h, k))],
            pistas: ['Leé el vértice.', `El vértice es ${m(par(h, k))}. ¿Qué va adentro para que dé 0 en ${n(h)}?`],
            err: [[0, `En ${n(h)}, adentro tiene que dar 0.`], [1, 'El número de adentro mueve en horizontal, y el de afuera, en vertical.']],
            por: `Vértice ${m(par(h, k))}.`
          })
        },
        {
          tipo: 'txt', q: `Un compañero dice que ${m(fx(`${x} + 2`))} mueve el gráfico a la derecha, "porque sumar es ir para adelante". ¿Cómo lo convencés?`,
          modelo: 'Le propongo mirar un punto. Si f vale 7 en la entrada 10, ¿dónde vale 7 la nueva? Hace falta x + 2 = 10, o sea x = 8. El mismo valor aparece 2 lugares antes: el gráfico va a la izquierda.',
          mirar: ['Usa un punto o una tabla.', 'Muestra que cada valor aparece antes.']
        }
      ]
    },
    {
      id: 'estirar', t: 'Reflejar y estirar', sec: 'Sección 4.1', pag: '62 y 63', antes: ['mover'],
      meta: 'Saber qué le pasa al gráfico cuando se multiplica la salida.',
      esencial: [
        ['Multiplicar la salida mueve los puntos en vertical.', 'La entrada no cambia.'],
        [`${m(`−${fx(x)}`)} refleja en el eje horizontal.`, 'Lo que estaba arriba pasa abajo.'],
        ['Multiplicar por un número mayor que 1 estira.', `${m(`3${fx(x)}`)}: cada altura se triplica.`],
        ['Multiplicar por un número entre 0 y 1 aplasta.', `Con ${m(fr(1, 2))}, cada altura es la mitad.`],
        ['Los ceros no se mueven.', '0 por cualquier número es 0.']
      ],
      fig: () => ejes({ ex: [-4, 4, 1], ey: [-4, 6, 1], alto: 210, curvas: [[Math.abs, -4, 4, 'eje'], [t => 3 * Math.abs(t)], [t => -Math.abs(t), -4, 4, '']], puntos: [[1, 1, '1', 8, 12], [1, 3, '3', 9, 4], [1, -1, '−1', 8, -4]], rot: 'Las V de |x|, 3|x| y −|x|, con las salidas de la entrada 1' }),
      ejemplo: {
        t: `El gráfico de ${f_} pasa por (2; 6). ¿Por dónde pasa el de ${y_} = −${fr(1, 3)}${f_}(${x})?`,
        pasos: [
          ['2', 'La entrada es la misma.'],
          [`−${fr(1, 3)} · 6`, 'La salida se multiplica.'],
          ['−2', 'Es un tercio de la altura y del otro lado del eje.'],
          ['(2; −2)', 'El punto nuevo.']
        ]
      },
      cuidado: `${m(`−${fx(x)}`)} da vuelta el gráfico de arriba hacia abajo, no de izquierda a derecha.`,
      videos: [['multiplicar-la-altura', 'Multiplicar la altura']],
      ej: [
        {
          tipo: 'num', ini: [5, 3, 4], rnd: () => { let a; do a = azar(-5, 5); while ([-1, 0, 1].includes(a)); return [azar(-5, 6), azar(1, 7), a]; },
          make: (p1, q, a) => ({
            q: `El gráfico de ${f_} pasa por ${m(par(p1, q))}. ¿Por qué punto pasa el de ${m(`${y_} = ${n(a)}${fx(x)}`)}?`, r: [p1, a * q], rot: ['x', 'y'],
            pistas: ['¿Cambia la entrada?', `La salida se multiplica por ${n(a)}.`],
            err: [[[a * p1, a * q], 'La entrada no cambia: solo se multiplica la salida.'], [[a * p1, q], 'Se multiplica la salida, no la entrada.'], [[p1, a + q], 'Se multiplica, no se suma.']].filter(z => z[0][0] !== p1 || z[0][1] !== a * q),
            por: `${m(`${p(a)} · ${q} = ${n(a * q)}`)}. La entrada sigue siendo ${n(p1)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 3)],
          make: k => { const F0 = [[`5${fx(x)}`, 1, 'Cada altura es 5 veces la de antes.'], [`${fr(1, 4)}${fx(x)}`, 2, 'Cada altura es la cuarta parte.'], [`−${fx(x)}`, 0, 'Cada altura cambia de signo.'], [`${fr(2, 3)}${fx(x)}`, 2, `${fr(2, 3)} está entre 0 y 1: las alturas se achican.`]][k]; const E0 = ['Reflejar cambia el signo de las alturas.', 'Estirar agranda las alturas: el número tiene que ser mayor que 1.', 'Aplastar achica las alturas: el número tiene que estar entre 0 y 1.']; return {
            q: `¿Qué le pasa al gráfico de ${f_} al pasar a ${m(`${y_} = ${F0[0]}`)}?`, ok: F0[1], ops: ['Se refleja en el eje horizontal', 'Se estira en vertical', 'Se aplasta en vertical'],
            pistas: ['¿Qué le pasa a una altura de 12?', 'Compará el resultado con 12: ¿más, menos o del otro lado?'],
            err: [0, 1, 2].filter(i => i !== F0[1]).map(i => [i, E0[i]]), por: F0[2] }; }
        },
        {
          tipo: 'op', ini: [-2, 6], rnd: () => { const a = azar(-6, 0); return [a, a + azar(3, 8)]; },
          make: (a, b) => ({
            q: `Una función tiene ceros en ${n(a)} y ${n(b)}. ¿Qué ceros tiene ${m(`${y_} = 4${fx(x)}`)}?`, ok: 0, ops: [`${n(a)} y ${n(b)}`, `${n(4 * a - (a ? 0 : 4))} y ${n(4 * b)}`, 'No se puede saber'],
            pistas: ['¿Cuánto vale la salida en un cero?', '4 por 0 es...'],
            err: [[1, 'Se multiplica la salida, no la entrada.'], [2, 'Donde la salida era 0, sigue siendo 0.']],
            por: 'Las salidas 0 siguen siendo 0: los ceros no se mueven.'
          })
        },
        {
          tipo: 'num', ini: [3, 5], rnd: () => { let a; do a = azar(-4, 5); while (Math.abs(a) < 2); return [a, azar(-4, 4)]; },
          make: (a, h) => ({
            q: `¿Cuánto vale la salida de ${m(`${y_} = ${n(a)}${v(`${x}${mas(-h || 0)}`)}`.replace(' + 0', ''))} para la entrada ${n(h + 2)}?`, r: 2 * a,
            pistas: ['Primero calculá el módulo.', `Adentro da 2. Después multiplicá por ${n(a)}.`],
            err: [[2, 'Falta multiplicar.'], [-2 * a, 'Revisá el signo del número de afuera.']],
            por: `${m(`${n(a)} · 2 = ${n(2 * a)}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Una función tiene máximo 8, que se alcanza en 3. ¿Qué pasa con ese punto si se multiplica la salida por −1? ¿Sigue siendo el máximo?',
          modelo: 'El punto (3; 8) pasa a (3; −8). Ahora es el mínimo: como todas las salidas eran 8 o menos, las nuevas son −8 o más. El gráfico queda reflejado en el eje horizontal.',
          mirar: ['Encuentra el punto (3; −8).', 'Explica por qué pasa a ser mínimo.']
        }
      ]
    },
    conMat({
      id: 'estudio', t: 'Estudio completo de una función', sec: 'Sección 4.2', pag: '63', antes: ['estirar'],
      meta: 'Contestar todas las preguntas del capítulo sobre una misma función.',
      esencial: [
        ['Con el vértice y los ceros alcanza.', 'Se dibuja la V y se lee lo demás.'],
        ['Imagen y extremos son alturas.', 'Se leen en el eje vertical.'],
        ['Dominio, ceros, signo y crecimiento se dicen con entradas.', 'Se leen en el eje horizontal.'],
        ['El vértice separa donde crece de donde decrece.', 'Los ceros separan donde es positiva de donde es negativa.']
      ],
      fig: () => ejes({ ex: [-5, 3, 1], ey: [-7, 6, 1], alto: 210, curvas: [[t => 3 * Math.abs(t + 1) - 6]], puntos: [[-1, -6, '(−1; −6)', -10, 10], [-3, 0, '', 0, 0], [1, 0, '', 0, 0]], rot: 'V con vértice (−1; −6), que abre hacia arriba y corta el eje horizontal en −3 y en 1' }),
      ejemplo: {
        t: 'Estudiar {f(x) = 3|x + 1| − 6}',
        pasos: [
          ['Vértice (−1; −6)', 'El 3 es positivo: abre hacia arriba.'],
          ['{|x + 1| = 2}', 'Los ceros están a distancia 2 del −1: son −3 y 1.'],
          ['Imagen [−6; +∞)', 'El vértice es el punto más bajo. El mínimo es −6, en −1. No tiene máximo.'],
          ['Negativa en (−3; 1)', 'Entre los ceros está debajo del eje. Es positiva en (−∞; −3) y en (1; +∞).'],
          ['Decrece en (−∞; −1)', 'Y crece en (−1; +∞).']
        ],
        fin: 'El dominio son todos los reales.'
      },
      cuidado: 'Positiva no es lo mismo que creciente. En −4, esta función es positiva y decrece.',
      videos: [['leer-una-v', 'Todo lo que dice un gráfico']],
      ej: [
        {
          tipo: 'num', ini: [2, -8, 4], rnd: () => { let a, h, d; do { a = elegir(2, 3, 4, 5); h = azar(-4, 5); d = azar(1, 5); } while (!h); return [a, h, d]; },
          make: (a, h, d) => { d = Math.abs(d); return {
            q: `¿Cuáles son los ceros de {f(x) = ${a}|x${mas(-h)}| − ${a * d}}?`, r: [h - d, h + d], rot: ['Menor', 'Mayor'],
            pistas: [`Despejá: {|x${mas(-h)}| = ${d}}.`, `Están a distancia ${d} del ${n(h)}.`],
            err: [[[-h - d, -h + d], 'Revisá el signo: ¿qué número anula lo de adentro?'], [[h - a * d, h + a * d], `Falta dividir por ${a}.`], [[h + d, h - d], 'Son esos, pero primero va el menor.']].filter(z => z[0].join() !== [h - d, h + d].join()),
            por: `{${n(h)} − ${d} = ${n(h - d)}} y {${n(h)} + ${d} = ${n(h + d)}}` }; }
        },
        {
          tipo: 'op', ini: [-2, 3, 5], rnd: () => { let l; do l = [elegir(-4, -3, -2, 2, 3, 4), azar(-6, 6), azar(-7, 7)]; while (!l[1] || !l[2] || l[1] === l[2] || l[0] === -2 && l[1] === 3 && l[2] === 4); return l; },
          make: (a, h, k) => { const w = a > 0 ? 0 : 1; return {
            q: `¿Cuál es la imagen de {f(x) = ${n(a)}|x${mas(-h)}|${mas(k)}}?`, ok: w, ops: [`[${n(k)}; +∞)`, `(−∞; ${n(k)}]`, `[${n(h)}; +∞)`],
            pistas: ['¿Hacia dónde abre la V?', `La altura del vértice es ${n(k)}. ¿Es la más alta o la más baja?`],
            err: [[1 - w, `El ${n(a)} es ${a > 0 ? 'positivo: abre hacia arriba' : 'negativo: abre hacia abajo'}.`], [2, `${n(h)} es la entrada del vértice. La imagen se lee en las alturas.`]],
            por: `El vértice está a la altura ${n(k)} y la V abre hacia ${w ? 'abajo' : 'arriba'}.` }; }
        },
        {
          tipo: 'op', ini: [1, 5, 1], rnd: () => { const p = azar(-6, 3); return [p, p + 2 * azar(1, 4), elegir(1, -1)]; },
          make: (p, q, a) => ({
            q: `Una V abre hacia ${a > 0 ? 'arriba' : 'abajo'} y sus ceros son ${n(p)} y ${n(q)}. ¿Dónde es positiva?`, ok: a > 0 ? 2 : 0, ops: [`En (${n(p)}; ${n(q)})`, `En (${n((p + q) / 2)}; +∞)`, `En (−∞; ${n(p)}) y en (${n(q)}; +∞)`],
            pistas: ['Hacé un boceto con los ceros marcados.', '¿Dónde queda arriba del eje horizontal?'],
            err: [[a > 0 ? 0 : 2, 'Ahí está debajo del eje.'], [1, 'Ese tramo empieza en el vértice: sirve para el crecimiento, no para el signo.']],
            por: a > 0 ? 'Abre hacia arriba: queda arriba del eje a los costados.' : 'Abre hacia abajo: queda arriba del eje entre los ceros.'
          })
        },
        {
          tipo: 'num', ini: [-5, 3], rnd: () => { const p = azar(-8, 3); return [p, p + 2 * azar(1, 5)]; },
          make: (p, q) => ({
            q: `Los ceros de una V son ${n(p)} y ${n(q)}. ¿En qué entrada tiene el vértice?`, r: (p + q) / 2,
            pistas: ['La V es simétrica.', 'El vértice está a la misma distancia de los dos ceros.'],
            err: errs((p + q) / 2, [(q - p) / 2, 'Esa es la distancia de cada cero al vértice.'], [p + q, 'Falta dividir por 2.']),
            por: `{[${n(p)} + ${p < 0 && q < 0 ? `(${n(q)})` : n(q)}/2] = ${n((p + q) / 2)}}`
          })
        },
        {
          tipo: 'txt', q: `De una función se sabe que decrece en (−∞; 2), crece en (2; +∞) y su mínimo es −3. ¿Cuántos ceros puede tener? Hacé un dibujo.`,
          modelo: 'Dos como mucho. En 2 está a la altura −3, debajo del eje. A cada lado sube, y puede cruzar el eje una sola vez, porque no vuelve a bajar. Si la gráfica no tiene cortes y sube lo suficiente, hay uno de cada lado. Si de un lado sube pero nunca llega a 0, ahí no hay.',
          mirar: ['Usa que el mínimo está debajo del eje.', 'Dice que de cada lado cruza una vez como mucho.']
        }
      ]
    })
  ],

  diag: [
    { t: 'dominio', q: `¿Cuál es el dominio de ${m(`${fx(x)} = ${fr(8, `${x} + 5`)}`)}?`, ok: 1, ops: ['Todos los reales menos 5', 'Todos los reales menos −5', 'Todos los reales menos 0'], err: { 0: 'Con 5 el denominador es 10: se puede.', 2: 'Con 0 el denominador es 5: se puede.' } },
    { t: 'dominio', q: 'Una pileta se llena desde 0 hasta 2.000 L en 40 minutos. ¿Cuál es la imagen del volumen?', ok: 2, ops: ['[0; 40]', '2.000', '[0; 2.000]'], err: { 0: 'Ese es el dominio: los tiempos.', 1: 'También pasa por todos los volúmenes intermedios.' } },
    { t: 'signo', q: `¿Cuál es el cero de ${m(`${fx(x)} = 2${x} + 10`)}?`, ok: 0, ops: ['−5', '10', '5'], err: { 1: 'Esa es la salida para la entrada 0.', 2: 'Con 5 da 20. Revisá el signo.' } },
    { t: 'signo', q: `¿Dónde es positiva ${m(`${fx(x)} = −${x} + 6`)}?`, ok: 1, ops: ['En (6; +∞)', 'En (−∞; 6)', 'En (−6; +∞)'], err: { 0: 'Con 7 da −1. La recta baja.', 2: 'El cero es 6, no −6.' } },
    { t: 'crecer', q: 'Una función sube de 0 a 5 y baja de 5 a 9. Su punto más alto es (5; 12). ¿Cuál es el máximo?', ok: 2, ops: ['5', '9', '12'], err: { 0: 'Esa es la entrada donde se alcanza.', 1: 'Ese es el final del dominio.' } },
    { t: 'crecer', q: `Si ${m(`${fx(1)} = 2`)} y ${m(`${fx(6)} = 9`)}, ¿crece entre 1 y 6?`, ok: 0, ops: ['No se puede saber', 'Sí, porque 9 es más que 2', 'No'], err: { 1: 'Entre 1 y 6 puede bajar en algún tramo.', 2: 'Podría crecer. Solo con dos puntos no se sabe.' } },
    { t: 'mover', q: `¿Hacia dónde se corre el gráfico al pasar de ${m(fx(x))} a ${m(fx(`${x} − 8`))}?`, ok: 1, ops: ['8 a la izquierda', '8 a la derecha', '8 hacia abajo'], err: { 0: 'Hace falta una entrada 8 más grande para repetir cada valor.', 2: 'Hacia abajo iría si se restara afuera.' } },
    { t: 'mover', q: `¿Dónde está el vértice de ${m(V(-1, 5))}?`, ok: 0, ops: ['(−1; 5)', '(1; 5)', '(5; −1)'], err: { 1: 'Adentro da 0 con −1, no con 1.', 2: 'Primero va la entrada.' } },
    { t: 'estirar', q: `El punto (4; 3) está en el gráfico de ${f_}. ¿Cuál está en el de ${m(`−2${fx(x)}`)}?`, ok: 2, ops: ['(−8; 3)', '(4; 1)', '(4; −6)'], err: { 0: 'Se multiplica la salida, no la entrada.', 1: 'Se multiplica por −2, no se resta.' } },
    { t: 'estirar', q: `¿Cuál es más cerrada que la V de ${m(`${y_} = ${v(x)}`)}?`, ok: 1, ops: [m(`${y_} = ${fr(1, 5)}${v(x)}`), m(`${y_} = 6${v(x)}`), m(`${y_} = −${v(x)}`)], err: { 0: 'Sus alturas son más chicas: queda más abierta.', 2: 'Es igual de abierta, pero para abajo.' } },
    ...conMat([
    { t: 'estudio', q: 'Una V abre hacia arriba y tiene vértice (4; −1). ¿Cuál es su imagen?', ok: 0, ops: ['[−1; +∞)', '[4; +∞)', '(−∞; −1]'], err: { 1: 'El 4 es la entrada del vértice. La imagen se lee en las alturas.', 2: 'Abre hacia arriba: el vértice es el punto más bajo.' } },
    { t: 'estudio', q: 'Una V abre hacia abajo y tiene ceros en −2 y en 6. ¿Dónde crece?', ok: 1, ops: ['En (−2; 6)', 'En (−∞; 2)', 'En (2; +∞)'], err: { 0: 'Ahí es positiva. Crece hasta el vértice, que está en 2.', 2: 'Abre hacia abajo: después del vértice baja.' } }
    ])
  ],

  examen: [
    { temas: ['dominio'], q: ['Escribí el dominio de cada función.', [m(`${fx(x)} = ${fr(4, `${x} − 9`)}`), m(`${g_}(${x}) = ${raiz(`${x} − 10`)}`), `La altura de una vela de 24 cm que se consume 3 cm por hora, según el tiempo.`]],
      res: ['<b>a)</b> Todos los reales menos 9.', `<b>b)</b> ${m('[10; +∞)')}.`, `<b>c)</b> ${m('24 ÷ 3 = 8')}: ${m('[0; 8]')}. En ese tiempo la altura va de 24 a 0.`],
      si: 'Dice qué cuenta o qué situación pone el límite.', no: 'En c, dejar todos los reales.' },
    { temas: ['signo'], q: [`Estudiá ${m(`${fx(x)} = −3${x} + 21`)}.`, ['Encontrá el cero.', '¿Dónde es positiva y dónde negativa?', 'Controlá con un número de cada lado.']],
      res: [`<b>a)</b> ${m(`−3${x} + 21 = 0`)} da ${m(`${x} = 7`)}.`, '<b>b)</b> Positiva en (−∞; 7) y negativa en (7; +∞).', '<b>c)</b> Con 0 da 21, positivo. Con 10 da −9, negativo.'],
      si: 'Da vuelta el signo al dividir por −3.', no: 'Escribir la positividad con salidas.' },
    { temas: ['crecer', 'signo', 'dominio'], q: ['Mirá el gráfico y contestá.' + ejes({ ex: [-4, 6, 1], ey: [-4, 5, 1], alto: 200, curvas: [[t => t < 1 ? -3 + 7 * (t + 3) / 4 : 4 - 1.5 * (t - 1), -3, 5]], puntos: [[-3, -3, ''], [1, 4, ''], [5, -2, '']], rot: 'Dos segmentos: sube de (−3; −3) a (1; 4) y baja hasta (5; −2)' }), ['¿Cuáles son el dominio y la imagen?', '¿Dónde crece y dónde decrece?', '¿Cuáles son el máximo y el mínimo, y dónde se alcanzan?', '¿Cuántos ceros tiene?']],
      res: ['<b>a)</b> Dominio [−3; 5]. Imagen [−3; 4].', '<b>b)</b> Crece en [−3; 1] y decrece en [1; 5].', '<b>c)</b> Máximo 4, en 1. Mínimo −3, en −3.', '<b>d)</b> Dos: corta el eje una vez al subir y otra al bajar.'],
      si: 'Lee el dominio en el eje horizontal y la imagen en el vertical.', no: 'Decir que el mínimo es −2, sin mirar el otro borde.' },
    { temas: ['mover'], q: [`Partimos de ${m(`${y_} = ${v(x)}`)}.`, [`Describí cómo se obtiene ${m(V(5, 3))}.`, 'Escribí la fórmula de la V corrida 2 a la izquierda y 7 hacia abajo.', '¿Cuáles son los ceros de la última?']],
      res: ['<b>a)</b> Se corre 5 a la derecha y 3 hacia arriba. Vértice (5; 3).', `<b>b)</b> ${m(V(-2, -7))}.`, `<b>c)</b> ${m(`${v(`${x} + 2`)} = 7`)}: los números a 7 del −2, que son −9 y 5.`],
      si: 'Comprueba el vértice reemplazando.', no: `En b, escribir ${m(v(`${x} − 2`))}.` },
    { temas: ['estirar', 'mover'], q: [`El gráfico de ${f_} pasa por (6; −4). Encontrá un punto del gráfico de cada una.`, [m(`${y_} = −${fx(x)}`), m(`${y_} = ${fr(1, 2)}${fx(x)}`), m(`${y_} = ${fx(`${x} + 1`)} + 9`)]],
      res: ['<b>a)</b> (6; 4).', '<b>b)</b> (6; −2).', '<b>c)</b> Una a la izquierda y 9 arriba: (5; 5).'],
      si: 'En a y b deja igual la entrada.', no: 'En c, poner (7; 5).' },
    { temas: ['crecer'], q: ['Decidí si es verdadero o falso y explicá.', [`Si ${m(`${fx(2)} &lt; ${fx(8)}`)}, la función crece en [2; 8].`, 'Una recta con pendiente negativa no tiene máximo si su dominio son todos los reales.']],
      res: ['<b>a)</b> Falso. Puede bajar en algún tramo entre 2 y 8. Hay que comparar cualquier par.', '<b>b)</b> Verdadero. Hacia la izquierda, las salidas son cada vez más grandes: siempre hay una mayor.'],
      si: 'En a dibuja un contraejemplo.', no: 'En a, contestar que sí porque la segunda es más grande.' }
  ]
};
})();

CAPS[4].resumen = {
  dominio: [
    ['Qué entradas se pueden usar', 'Son las que tienen sentido en el problema y las que la fórmula permite calcular. Se llaman dominio.', 'Un bidón de 45 litros que pierde 5 por minuto se vacía en 9 minutos: el tiempo va de 0 a 9.', 'Abajo de una fracción no puede haber 0.<br>Adentro de una raíz cuadrada no puede haber un negativo.', ''],
    ['Qué salidas da', 'Son los valores a los que la función llega de verdad. Se llaman imagen.', 'En el dibujo, el dominio es [1; 6] y la imagen, [1; 5].', '', 'El dominio se lee en el eje horizontal. La imagen, en el vertical.']
  ],
  signo: [
    ['Dónde vale 0', 'Es donde el gráfico toca el eje horizontal. Con la fórmula, igualás a 0 y resolvés.', '{−5x + 20 = 0} da {x = 4}.', 'Un cero es un {x} con {f(x) = 0}.', ''],
    ['Dónde es positiva y dónde negativa', 'Positiva: el gráfico está arriba del eje. Negativa: está abajo.', 'En el dibujo, es positiva entre −3 y 1, y después de 4. Es negativa antes de −3, y entre 1 y 4.', 'Positiva: {f(x) > 0}. Negativa: {f(x) < 0}.', 'Se contesta con entradas. Si el gráfico no tiene cortes, el signo solo cambia en un cero.']
  ],
  crecer: [
    ['Sube o baja', 'Mirá de izquierda a derecha. Si siempre sube, crece. Si siempre baja, decrece.', 'En el dibujo, crece de 0 a 3, decrece de 3 a 7 y vuelve a crecer.', 'Crece: si {x_1 < x_2}, entonces {f(x_1) < f(x_2)}.', 'Tiene que pasar con cualquier par. Dos puntos no alcanzan.'],
    ['La salida más alta y la más baja', 'Se llaman máximo y mínimo. Mirá también los bordes del dominio.', 'En el dibujo, el máximo es 6 y se alcanza en 3. El mínimo es 1 y se alcanza en 0.', '', 'Una función puede no tener máximo o mínimo.']
  ],
  mover: [
    ['Subir o bajar', 'Se suma o se resta afuera, a la salida.', '{|x| + 2} es la V de {|x|}, 2 más arriba.', '{f(x) + k}: sube {k} si {k} es positivo.', ''],
    ['Ir a la derecha o a la izquierda', 'Se cambia adentro, y va al revés de lo que parece: restar corre a la derecha; sumar, a la izquierda.', '{|x − 3| + 2} tiene el vértice en (3; 2): fue 3 a la derecha y 2 hacia arriba.', '{f(x − h)}: corre {h} a la derecha si {h} es positivo.', 'Para no confundirte, buscá qué entrada hace 0 lo de adentro.']
  ],
  estirar: [
    ['Multiplicar la salida', 'Las entradas quedan igual y cada altura se multiplica. Más que 1, se estira. Entre 0 y 1, se aplasta.', 'La entrada 1 da 1 en {|x|} y da 3 en {3|x|}.', '{(p; q)} pasa a {(p; a · q)}.', 'Los ceros no se mueven.'],
    ['Dar vuelta', 'Con un signo menos adelante, lo de arriba pasa abajo.', 'La entrada 1 da −1 en {−|x|}.', '{−f(x)} es el reflejo de {f(x)} en el eje horizontal.', '']
  ],
  estudio: [
    ['Todo de una función', 'Ubicá el vértice y los ceros, hacé el dibujo y leé lo demás.', '{f(x) = 3|x + 1| − 6}: vértice (−1; −6), ceros −3 y 1, imagen [−6; +∞), negativa en (−3; 1) y creciente en (−1; +∞).', '', 'Imagen y extremos se leen en el eje vertical. Lo demás, en el horizontal.']
  ]
};
CAPS[4].figs = { dominio: 1, signo: 1, crecer: 0, mover: 1, estirar: 0, estudio: 0 };
