// Capítulo 5
CAPS[5] = (() => {
const y_ = '<i>y</i>', z_ = '<i>z</i>', ter = (a, b, c) => `(${n(a)}; ${n(b)}; ${n(c)})`, ec = (a, b, c, s = '=') => m(`${suma([a, x], [b, y_])} ${s} ${n(c)}`);
const sis = (...l) => `<span class="m">${l[0]}</span> y ${l[1]}`;
const nz = (a, b) => { let v; do v = azar(a, b); while (!v); return v; };
// Recta a x + b y = c dentro de un gráfico
const bor = (a, b, c, k) => [t => (c - a * t) / b, undefined, undefined, k];
return {
  num: 5, titulo: 'Sistemas e inecuaciones con dos variables', corto: 'sistemas e inecuaciones', neg: true,
  mapa: [['sustituir', 'reducir'], ['clasificar'], ['ternas', 'semiplano'], ['region'], ['vertices']],
  fuera: 'La cuenta del Conejo, que supone que todos los animales son gallinas (sección 2.1, página 59), está solo en un video. Las soluciones que no sirven para el problema (sección 3.1, páginas 60 y 61) aparecen en un ejercicio. Leé las dos en el libro.',
  previo: 'Este capítulo usa las rectas y la igualación de Matemática 2 (capítulos 6 y 7) y las inecuaciones con una variable.',
  pregunta: 'dos precios desconocidos y dos compras. ¿Cuándo alcanza para saber los precios?',

  temas: [
    {
      id: 'sustituir', t: 'Método de sustitución', sec: 'Sección 1', pag: '57 y 58', antes: [],
      meta: 'Resolver un sistema reemplazando una incógnita por una expresión que vale lo mismo.',
      esencial: [
        ['Una solución es un par que cumple las dos ecuaciones.', 'En el gráfico, el punto donde se cortan las rectas.'],
        ['Despejamos una incógnita en una ecuación.', 'Conviene la que no tiene número adelante.'],
        ['La reemplazamos en la otra.', 'Con paréntesis. Queda una sola incógnita.'],
        ['Volvemos a la primera para encontrar la otra.', 'La solución es un par, no un número.'],
        ['No se pierden soluciones.', 'Lo que se reemplaza es el mismo número.']
      ],
      ejemplo: {
        t: `Resolver ${x} + 4${y_} = 18 y 3${x} − 2${y_} = 12`,
        pasos: [
          [`${x} = 18 − 4${y_}`, `Despejamos ${x} en la primera: no tiene número adelante.`],
          [`3(18 − 4${y_}) − 2${y_} = 12`, 'Reemplazamos en la segunda, con paréntesis.'],
          [`54 − 12${y_} − 2${y_} = 12`, 'Distributiva.'],
          [`−14${y_} = −42`, 'Restamos 54 y juntamos.'],
          [`${y_} = 3`, 'Dividimos por −14.'],
          [`${x} = 18 − 4 · 3 = 6`, 'Volvemos a la primera.']
        ],
        fin: 'La solución es (6; 3). Control: 6 + 4 · 3 = 18 y 3 · 6 − 2 · 3 = 12.'
      },
      cuidado: `Sin paréntesis, el 3 multiplica solo al 18. Tiene que multiplicar a toda la expresión.`,
      videos: [['punto-exacto', 'El punto exacto']],
      ej: [
        {
          tipo: 'op', ini: [4, 3, 2, 5, 9], rnd: () => { const s = azar(1, 6), t = azar(1, 6); return [azar(2, 5), azar(2, 5), azar(2, 9), s, t]; },
          make: (a, b, c) => ({
            q: `En ${m(`${x} = ${c} + ${a}${y_}`)} y ${m(`${b}${x} + ${y_} = 40`)}, ¿qué queda al sustituir?`, ok: 1, ops: [m(`${b} · ${c} + ${a}${y_} + ${y_} = 40`), m(`${b}(${c} + ${a}${y_}) + ${y_} = 40`), m(`${b}${x} + ${c} + ${a}${y_} = 40`)],
            pistas: [`¿Por qué expresión se cambia ${x}?`, `${b} multiplica a todo ${x}.`],
            err: [[0, `Falta el paréntesis: el ${b} multiplica también a ${m(`${a}${y_}`)}.`], [2, `Se reemplaza ${x}, no ${y_}.`]],
            por: `Donde decía ${x} va ${m(`(${c} + ${a}${y_})`)}.`
          })
        },
        {
          tipo: 'num', ini: [3, 5, 2, 4], rnd: () => [azar(1, 7), azar(-4, 6), azar(2, 4), azar(2, 5)],
          make: (s, k, a, b) => { const t = a * s + k; return {
            q: `Resolvé: ${m(`${y_} = ${recta1(a, k)}`)} y ${ec(b, 1, b * s + t)}.`, r: [s, t], rot: ['x', 'y'],
            pistas: [`Ya está despejada ${y_}.`, `Queda ${m(`${b}${x} + ${recta1(a, k)} = ${n(b * s + t)}`)}.`],
            err: [[[t, s], 'Son esos números, pero cambiados de lugar.']],
            por: `${m(`${a + b}${x} = ${n((a + b) * s)}`)}, ${m(`${x} = ${s}`)} e ${m(`${y_} = ${n(t)}`)}.` }; }
        },
        {
          tipo: 'num', ini: [2, -1, 3, 4, 3], rnd: () => [nz(-5, 6), nz(-5, 6), azar(2, 4), azar(2, 4), nz(-4, 5)],
          make: (s, t, a, b, c) => ({
            q: `Resolvé: ${ec(1, a, s + a * t)} y ${ec(b, c, b * s + c * t)}.`, r: [s, t], rot: ['x', 'y'],
            pistas: ['¿Qué incógnita conviene despejar?', `${m(`${x} = ${suma([s + a * t, ''], [-a, y_])}`)}. Reemplazala en la otra, con paréntesis.`],
            err: [[[t, s], 'Son esos números, pero cambiados de lugar.']],
            por: `Reemplazando queda ${m(`${y_} = ${n(t)}`)}, y entonces ${m(`${x} = ${n(s)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [7, 4, 3], rnd: () => { const k = azar(2, 4), v = azar(3, 9); return [k * v + azar(1, 5), v, k]; },
          make: (u, v, k) => ({
            q: `Un número es ${u - k * v} más que el ${['', '', 'doble', 'triple', 'cuádruple'][k]} de otro, y los dos suman ${u + v}. ¿Cuáles son?`.replace(/es -(\d+) más/, 'es $1 menos'), r: [u, v], rot: ['Uno', 'El otro'],
            pistas: ['Poneles nombre a los dos números y escribí dos ecuaciones.', `${m(`${x} = ${k}${y_}${mas(u - k * v)}`)} y ${m(`${x} + ${y_} = ${u + v}`)}`],
            err: [[[v, u], 'Son esos, pero el primero es el que se compara con el otro.']],
            por: `${m(`${k}${y_}${mas(u - k * v)} + ${y_} = ${u + v}`)} da ${m(`${y_} = ${v}`)}.`
          })
        },
        {
          tipo: 'txt', q: `En ${m(`7${x} + ${y_} = 24`)} y ${m(`3${x} − 5${y_} = −6`)}, ¿qué incógnita despejarías y por qué? No hace falta resolver.`,
          modelo: 'La y de la primera, porque no tiene número adelante: queda y = 24 − 7x, sin fracciones. Con cualquier otra habría que dividir y aparecen fracciones. Igual se podría, pero la cuenta es más larga.',
          mirar: ['Elige la y de la primera ecuación.', 'Explica que así no aparecen fracciones.']
        }
      ]
    },
    {
      id: 'reducir', t: 'Método de reducción', sec: 'Sección 2', pag: '58 y 59', antes: [],
      meta: 'Resolver un sistema sumando las ecuaciones para que se vaya una incógnita.',
      esencial: [
        ['Si dos igualdades valen, su suma también vale.', 'Se suman cosas iguales a cosas iguales.'],
        ['Buscamos que una incógnita quede con números opuestos.', 'Al sumar, desaparece.'],
        ['Si no los tiene, multiplicamos antes.', 'Los dos miembros enteros, por un número distinto de 0.'],
        ['La ecuación sumada es otra recta que pasa por el mismo punto.', 'Sola no reemplaza al sistema: hay que volver a una de las originales.']
      ],
      ejemplo: {
        t: `Resolver 3${x} + 4${y_} = 2 y 5${x} + 6${y_} = 4`,
        pasos: [
          [`9${x} + 12${y_} = 6`, 'La primera por 3.'],
          [`−10${x} − 12${y_} = −8`, 'La segunda por −2. Quedan 12 y −12.'],
          [`−${x} = −2`, `Sumamos: ${y_} desaparece.`],
          [`${x} = 2`, 'Ya tenemos una.'],
          [`3 · 2 + 4${y_} = 2`, 'Volvemos a la primera original.'],
          [`${y_} = −1`, 'Restamos 6 y dividimos por 4.']
        ],
        fin: 'La solución es (2; −1). Control en la segunda: 5 · 2 + 6 · (−1) = 4.'
      },
      cuidado: 'Al multiplicar una ecuación, se multiplica también el número del otro miembro.',
      videos: [['todas-pasan-por-ahi', 'Todas pasan por ahí'], ['todas-gallinas', 'Si fueran todas gallinas']],
      ej: [
        {
          tipo: 'num', ini: [4, 1, 2, 3, 3], rnd: () => [azar(1, 7), azar(1, 7), azar(1, 5), azar(2, 5), azar(1, 5)],
          make: (s, t, a, b, c) => ({
            q: `Sumá las ecuaciones: ${ec(a, b, a * s + b * t)} y ${ec(c, -b, c * s - b * t)}. ¿Cuánto vale ${x}?`, r: s,
            pistas: [`¿Qué pasa con los términos en ${y_}?`, `Queda ${m(`${a + c}${x} = ${n((a + c) * s)}`)}.`],
            err: [[t, `Ese es ${y_}.`], [(a + c) * s, `Falta dividir por ${a + c}.`]],
            por: `${m(`${a + c}${x} = ${n((a + c) * s)}`)}, así que ${m(`${x} = ${s}`)}.`
          })
        },
        {
          tipo: 'op', ini: [2, 3, 5], rnd: () => { const [a, b] = elegir([2, 3], [3, 4], [2, 5], [3, 5], [4, 5]); return [a, b, azar(2, 9)]; },
          make: (a, b, c) => ({
            q: `En ${ec(a, a, 2 * c * a)} y ${m(`${c}${x} − ${b}${y_} = 7`)}, queremos eliminar ${y_}. ¿Qué se hace antes de sumar?`, ok: 0, ops: [`La primera por ${b} y la segunda por ${a}`, `La primera por ${a} y la segunda por ${b}`, 'Nada: se suman así'],
            pistas: [`¿Qué números tiene ${y_} en cada una?`, `Hay que llegar a ${a * b} y −${a * b}.`],
            err: [[1, `Quedarían ${a * a} y −${b * b}: no son opuestos.`], [2, `Quedaría ${m(`${n(a - b) === '−1' ? '−' : n(a - b)}${y_}`)}: no desaparece.`]],
            por: `Los números de ${y_} pasan a ser ${a * b} y −${a * b}.`
          })
        },
        {
          tipo: 'num', ini: [3, -2, 4, 3, 5, 2], rnd: () => { let a, b, c, d; do { a = azar(2, 5); b = azar(2, 5); c = azar(2, 5); d = nz(-5, 5); } while (a * d === b * c || Math.abs(d) < 2 || a === c || Math.abs(d) === b); return [nz(-5, 6), nz(-5, 6), a, b, c, d]; },
          make: (s, t, a, b, c, d) => ({
            q: `Resolvé por reducción: ${ec(a, b, a * s + b * t)} y ${ec(c, d, c * s + d * t)}.`, r: [s, t], rot: ['x', 'y'],
            pistas: ['Elegí qué incógnita eliminar.', d > 0 ? `Para eliminar ${y_}: la primera por ${d} y la segunda por −${b}.` : `Para eliminar ${y_}: la primera por ${-d} y la segunda por ${b}.`],
            err: [[[t, s], 'Son esos números, pero cambiados de lugar.'], [[s, -t], `Revisá el signo de ${y_}.`], [[-s, t], `Revisá el signo de ${x}.`]],
            por: `Reemplazá ${m(par(s, t))} en las dos: se cumplen.`
          })
        },
        {
          tipo: 'num', ini: [3, 2, 4, 1, 12, 9], rnd: () => { let a, b, c, d; do { a = azar(1, 5); b = azar(1, 5); c = azar(1, 5); d = azar(1, 5); } while (a * d === b * c || a * d - b * c === 0); return [a, b, c, d, azar(3, 14), azar(3, 14)]; },
          make: (a, b, c, d, u, v) => { const e = [a * u + b * v, c * u + d * v].map(z => '$' + n(z * 100)), pl = (k, s, q) => k === 1 ? `1 ${s}` : `${k} ${q}`; return {
            q: `${pl(a, 'lápiz', 'lápices')} y ${pl(b, 'goma', 'gomas')} cuestan ${e[0]}. ${pl(c, 'lápiz', 'lápices')} y ${pl(d, 'goma', 'gomas')}, ${e[1]}. ¿Cuánto cuesta cada cosa?`.replace(/^1 lápiz y 1 goma cuestan/, '1 lápiz y 1 goma cuestan'), r: [u * 100, v * 100], rot: ['Lápiz ($)', 'Goma ($)'],
            pistas: ['Escribí una ecuación por cada compra.', 'Multiplicá para que la misma cosa aparezca con números opuestos.'],
            err: [[[v * 100, u * 100], 'Los precios están cambiados de lugar.']],
            por: `Con ${m('$' + n(u * 100))} y ${m('$' + n(v * 100))} se cumplen las dos compras.` }; }
        },
        {
          tipo: 'txt', q: 'Alguien resuelve un sistema, suma las ecuaciones y queda 6x = 30. Contesta: "la solución es 5". ¿Qué le falta?',
          modelo: 'Le falta la otra incógnita. La solución de un sistema es un par. Tiene que reemplazar x por 5 en una de las ecuaciones originales y encontrar y. Todos los puntos con x = 5 cumplen la ecuación sumada, pero uno solo cumple el sistema.',
          mirar: ['Dice que la solución es un par.', 'Dice que hay que volver a una ecuación original.']
        }
      ]
    },
    {
      id: 'clasificar', t: '¿Una, ninguna o infinitas?', sec: 'Sección 3', pag: '60 y 61', antes: ['sustituir', 'reducir'],
      meta: 'Decidir en la cuenta cuántas soluciones tiene un sistema.',
      esencial: [
        ['Reducimos y miramos qué queda.', 'A veces se van las dos incógnitas juntas.'],
        ['Queda un valor: una solución.', 'Las rectas se cortan en un punto.'],
        ['Queda 0 = 0: infinitas.', 'Las dos ecuaciones son la misma recta.'],
        ['Queda 0 = 5, o algo parecido: ninguna.', 'Ningún par cumple eso. Las rectas son paralelas.']
      ],
      fig: () => { const W = 340, k = [[8, 'Una'], [122, 'Ninguna'], [236, 'Infinitas']]; return svg(W, 122, k.map(([a, t], i) => L(a, 92, a + 96, 92).replace('/>', ` ${PUNTA}/>`) + L(a + 10, 100, a + 10, 6).replace('/>', ` ${PUNTA}/>`) + (i === 0 ? L(a + 14, 84, a + 84, 20, 'gr') + L(a + 14, 26, a + 84, 74, 'gr') + C(a + 46.5, 48.5, 4.4, 'n') : i === 1 ? L(a + 14, 60, a + 74, 14, 'gr') + L(a + 28, 86, a + 88, 40, 'gr') : L(a + 14, 80, a + 88, 20, 'gr')) + T(a + 50, 116, t, 'f')).join(''), 'Rectas que se cortan, rectas paralelas y una sola recta dibujada dos veces'); },
      ejemplo: {
        t: `¿Cuántas soluciones tiene 2${x} − 6${y_} = 5 y −3${x} + 9${y_} = 4?`,
        pasos: [
          [`6${x} − 18${y_} = 15`, 'La primera por 3.'],
          [`−6${x} + 18${y_} = 8`, 'La segunda por 2.'],
          ['0 = 23', 'Al sumar se van las dos incógnitas.'],
          ['Ninguna solución', '0 no es 23: ningún par cumple las dos. Las rectas son paralelas.']
        ]
      },
      cuidado: '0 = 0 no quiere decir "la solución es 0". Quiere decir que quedó una sola condición: todos los puntos de la recta sirven.',
      videos: [['una-ninguna-infinitas', 'Una, ninguna o infinitas']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 2), azar(2, 9), azar(2, 9)],
          make: (k, a = 7, b = 3) => ({
            q: `Al reducir un sistema quedó ${m([`0 = ${a}`, '0 = 0', `${x} = 0`][k])}. ¿Cuántas soluciones tiene?`, ok: [2, 1, 0][k], ops: ['Una', 'Infinitas', 'Ninguna'],
            pistas: ['¿Qué pares cumplen lo que quedó?', ['¿Puede 0 ser igual a ese número?', '¿Se cumple siempre, nunca o a veces?', `Quedó el valor de ${x}. ¿Falta encontrar algo?`][k]],
            err: [[0, k === 0 ? 'Eso es falso siempre: ningún par lo cumple.' : 'Eso vale siempre: no da ningún valor.'], [1, k === 0 ? 'Eso es falso siempre: ningún par lo cumple.' : `Quedó un valor de ${x}: hay un solo par.`], [2, k === 1 ? '0 = 0 es verdadero: no impide nada.' : `${x} puede valer 0. Es un valor como cualquier otro.`]].filter(e => e[0] !== [2, 1, 0][k]),
            por: ['Ningún par puede hacer eso verdadero.', 'Se cumple siempre: queda una sola recta.', `Hay un solo valor de ${x} y, con él, uno de ${y_}.`][k]
          })
        },
        {
          tipo: 'op', ini: [3, -2, 5, 2, 1], rnd: () => [nz(1, 5), nz(-5, 5), nz(-6, 7), elegir(2, 3, -2, -3), azar(0, 2)],
          make: (a, b, c, k, w) => ({
            q: `¿Cuántas soluciones tiene ${ec(a, b, c)} y ${w === 2 ? ec(k * a, -k * b, k * c) : ec(k * a, k * b, k * c + (w ? 0 : 4))}?`, ok: [2, 1, 0][w], ops: ['Una', 'Infinitas', 'Ninguna'],
            pistas: [`Multiplicá la primera por ${n(k)} y compará.`, w === 2 ? `Fijate los signos de ${y_}.` : '¿Coinciden también los números del otro miembro?'],
            err: [[0, 'Al reducir se van las dos incógnitas.'], [1, w === 2 ? `Los términos en ${y_} no coinciden.` : 'Coinciden los primeros miembros, pero no los segundos.'], [2, w === 2 ? 'Las rectas no son paralelas: tienen distinta pendiente.' : 'La segunda es la primera multiplicada: es la misma recta.']].filter(e => e[0] !== [2, 1, 0][w]),
            por: [`Al reducir queda una igualdad falsa.`, 'Al reducir queda 0 = 0.', 'Al sumar o restar queda una sola incógnita, con un valor.'][w]
          })
        },
        {
          tipo: 'num', ini: [2, -3, 4, 5], rnd: () => [azar(1, 5), nz(-5, 5), nz(-5, 6), elegir(2, 3, 4, 5, -2, -3)],
          make: (a, b, c, k) => ({
            q: `¿Cuánto tiene que valer ${N} para que ${ec(a, b, c)} y ${m(`${suma([k * a, x], [k * b, y_])} = ${N}`)} tengan infinitas soluciones?`, r: k * c,
            pistas: ['¿Por qué número se multiplicó el primer miembro?', `Por ${n(k)}. El segundo miembro tiene que multiplicarse por lo mismo.`],
            err: [[c, 'Así las rectas son paralelas: falta multiplicar también ese número.'], [c + k, 'Se multiplica, no se suma.']].filter(e => e[0] !== k * c),
            por: `${m(`${p(c)} · ${p(k)} = ${n(k * c)}`)}: las dos ecuaciones son la misma recta.`
          })
        },
        {
          tipo: 'op', ini: [27, 7], rnd: () => [2 * azar(12, 22) + 1, azar(5, 9)],
          make: (t, c) => ({
            q: `En una playa hay ${c + Math.floor(t / 4)} vehículos, entre autos de 4 ruedas y motos de 2. Alguien contó ${2 * (c + Math.floor(t / 4)) + 2 * (c - 2) + 1} ruedas. ¿Qué se puede decir?`, ok: 2, ops: ['Falta un dato', 'Hay medio auto', 'Alguien contó mal'],
            pistas: ['¿Qué cantidades de ruedas son posibles?', 'Las motos suman de a 2 y los autos, de a 4.'],
            err: [[0, 'Con dos ecuaciones alcanza, pero la solución no es entera.'], [1, 'El sistema da eso, pero en el problema no puede haber medio auto.']],
            por: 'El total de ruedas siempre es par. El sistema tiene solución, pero el problema no.'
          })
        },
        {
          tipo: 'txt', q: '¿Puede un sistema de dos ecuaciones lineales tener exactamente dos soluciones? Explicalo con las rectas.',
          modelo: 'No. Cada ecuación es una recta. Si las rectas tuvieran dos puntos en común, serían la misma, porque por dos puntos pasa una sola recta. Entonces tendrían infinitas soluciones.',
          mirar: ['Dice que no.', 'Usa que por dos puntos pasa una sola recta.']
        }
      ]
    },
    {
      id: 'ternas', t: 'Tres incógnitas', sec: 'Sección 3.2', pag: '61', antes: ['clasificar'],
      meta: 'Encontrar soluciones de una ecuación con tres incógnitas y decidir cuáles sirven.',
      esencial: [
        ['Una solución es una terna.', `Tres números en orden, ${m(`(${x}; ${y_}; ${z_})`)}, que cumplen la igualdad.`],
        ['Elegimos dos y la tercera queda decidida.', `En ${m(`${x} + ${y_} + 2${z_} = 4`)}, con ${m(`${y_} = 1`)} y ${m(`${z_} = 1`)}, ${x} tiene que ser 1.`],
        ['Hay infinitas soluciones en los reales.', 'Se puede elegir cualquier par de números para empezar. En el espacio, todas juntas forman un plano.'],
        ['En un problema pueden servir pocas.', 'Si se cuentan cosas, van números naturales, contando el 0.']
      ],
      fig: () => { const o = [150, 118], a = [58, 176], b = [290, 118], c = [150, 34], q = [150 + 35 - 23, 118 + 14.5 - 42]; return svg(340, 206, P([a, b, c], 'g') + L(...o, 34, 191).replace('/>', ` ${PUNTA}/>`) + L(...o, 326, 118).replace('/>', ` ${PUNTA}/>`) + L(...o, 150, 8).replace('/>', ` ${PUNTA}/>`) + [a, b, c].map(v => C(...v, 3.6, 'n')).join('') + C(...q, 4.6, 'n') + T(a[0] + 12, a[1] + 14, '4', 'f izq') + T(b[0], b[1] + 20, '4', 'f') + T(c[0] - 10, c[1] + 4, '2', 'f der') + T(q[0] + 9, q[1] - 4, '(1; 1; 1)', 'f izq') + T(22, 200, 'x', 'f') + T(328, 106, 'y', 'f') + T(164, 16, 'z', 'f'), 'Tres ejes en el espacio. Un triángulo gris corta a los ejes en 4, 4 y 2, y pasa por el punto (1; 1; 1). Es la parte del plano x + y + 2z = 4 con coordenadas positivas o nulas'); },
      ejemplo: {
        t: 'Se guardan 11 libros en cajas de 2, de 3 y de 5, todas llenas. Se usa una sola de 5. ¿Cuántas de cada una?',
        pasos: [
          [`2${x} + 3${y_} + 5${z_} = 11`, `${x} cajas de 2, ${y_} de 3 y ${z_} de 5.`],
          [`2${x} + 3${y_} = 6`, `Reemplazamos ${z_} por 1 y restamos 5.`],
          [`${y_} = 0: ${x} = 3`, 'Primera posibilidad.'],
          [`${y_} = 1: 2${x} = 3`, 'No sirve: no hay una caja y media.'],
          [`${y_} = 2: ${x} = 0`, `Segunda. Con más cajas de 3, ${x} sería negativo.`],
          ['(3; 0; 1) y (0; 2; 1)', 'Las dos maneras de guardarlos.']
        ],
        fin: 'Control: 6 + 0 + 5 = 11 y 0 + 6 + 5 = 11.'
      },
      cuidado: 'El orden importa. (3; 0; 1) y (1; 0; 3) son ternas distintas: la segunda da 2 + 15 = 17.',
      videos: [['tres-incognitas', 'Tres incógnitas']],
      ej: [
        {
          tipo: 'op', ini: [2, 1, 3, 1, 4, 2], rnd: () => { let l, k; do { l = [azar(1, 4), azar(1, 4), azar(2, 5), azar(0, 5), azar(0, 5), azar(0, 5)]; k = l[0] * l[3] + l[1] * l[4] + l[2] * l[5]; } while (l[0] * l[5] + l[1] * l[4] + l[2] * l[3] === k || l[3] === l[5]); return l; },
          make: (a, b, c, s, t, u) => { const k = a * s + b * t + c * u, v = (i, j, h) => a * i + b * j + c * h; return {
            q: `¿Qué terna es solución de ${m(`${suma([a, x], [b, y_], [c, z_])} = ${k}`)}?`, ok: 2, ops: [ter(u, t, s), ter(s, t + 1, u), ter(s, t, u)],
            pistas: [`El primer número va en ${x}, el segundo en ${y_} y el tercero en ${z_}.`, 'Reemplazá cada terna y fijate cuál da el otro miembro.'],
            err: [[0, `Da ${v(u, t, s)}. Fijate qué número va en cada letra.`], [1, `Da ${v(s, t + 1, u)}, y tiene que dar ${k}.`]],
            por: m(`${a} · ${s} + ${b} · ${t} + ${c} · ${u} = ${k}`) }; }
        },
        {
          tipo: 'num', ini: [3, 4, 2, 5, -1], rnd: () => [azar(2, 5), azar(2, 6), nz(-6, 7), nz(-4, 6), nz(-4, 6)],
          make: (b, c, s, t, u) => { const k = s + b * t + c * u; return {
            q: `En ${m(`${x} + ${b}${y_} + ${c}${z_} = ${n(k)}`)}, se elige ${m(`${y_} = ${n(t)}`)} y ${m(`${z_} = ${n(u)}`)}. ¿Cuánto vale ${x}?`, r: s,
            pistas: ['Reemplazá las dos letras que ya conocés.', m(`${x}${mas(b * t)}${mas(c * u)} = ${n(k)}`)],
            err: [[k + b * t + c * u, 'Revisá los signos al despejar.'], [k - t - u, 'Falta multiplicar por los números de adelante.'], [k, 'Falta restar lo que aportan las otras dos.']].filter(e => e[0] !== s),
            por: `${m(`${n(s)}${mas(b * t)}${mas(c * u)} = ${n(k)}`)}: la terna es ${m(ter(s, t, u))}.` }; }
        },
        {
          tipo: 'num', ini: [18, 2], rnd: () => { const k = azar(1, 3); return [5 * k + azar(4, 13), k]; },
          make: (T0, k) => { const r = T0 - 5 * k, c = Math.floor(r / 2) + 1; return {
            q: `En un juego hay fichas de 1, 2 y 5 puntos. ¿De cuántas maneras se juntan ${T0} puntos justos usando ${k === 1 ? 'una sola ficha' : `exactamente ${k} fichas`} de 5?`, r: c,
            pistas: [`¿Cuántos puntos faltan juntar con fichas de 1 y de 2?`, `Faltan ${r}. ¿Cuántas fichas de 2 se pueden usar? Contá también la posibilidad de no usar ninguna.`],
            err: [[c - 1, 'Falta una: también se puede no usar fichas de 2.'], [r, 'Esos son los puntos que faltan juntar. Contá de cuántas maneras se logra.']].filter(e => e[0] !== c),
            por: `Con las fichas de 2 se puede ir de 0 a ${c - 1}. Lo que falta se completa con fichas de 1.` }; }
        },
        {
          tipo: 'op', ini: [2, 5, 20, 1], rnd: () => { const a = azar(2, 4), b = azar(3, 6); return [a, b, a + b + azar(5, 20), azar(0, 1)]; },
          make: (a, b, c, w) => ({
            q: `¿Cuántas soluciones tiene ${m(`${x} + ${a}${y_} + ${b}${z_} = ${c}`)} ${w ? 'si las tres letras cuentan cajas' : 'si las letras pueden ser cualquier número real'}?`, ok: w ? 1 : 2, ops: ['Una sola', 'Varias, y se pueden contar todas', 'Infinitas'],
            pistas: ['Elegí dos números y calculá el tercero. ¿Podés volver a elegir?', w ? 'Una cantidad de cajas no puede ser negativa ni tener decimales.' : '¿Se terminan los números para elegir?'],
            err: [[0, 'Si cambiás los dos que elegís, aparece otra.'], w ? [2, `Hay un límite: ${y_} no puede pasar de ${Math.floor(c / a)}, por ejemplo.`] : [1, 'También valen los negativos y los decimales: no se terminan.']],
            por: w ? 'Cada letra es un natural y tiene un máximo: la cantidad es finita.' : `Para cada par ${m(`(${y_}; ${z_})`)} hay un ${x}, y los pares no se terminan.`
          })
        },
        {
          tipo: 'num', ini: [15, 3, 4], rnd: () => [azar(9, 25), azar(2, 5), azar(2, 7)],
          make: (s, k, u) => ({
            q: `Tres números cumplen ${m(`${x} + ${y_} + ${z_} = ${s}`)} y ${m(`${x} + ${y_} + ${k}${z_} = ${s + (k - 1) * u}`)}. ¿Cuánto vale ${z_}?`, r: u,
            pistas: ['¿Qué pasa si restás las dos ecuaciones?', `Queda ${m(`${suma([k - 1, z_])} = ${(k - 1) * u}`)}.`],
            err: [[(k - 1) * u, `Falta dividir por ${k - 1}.`], [s - u, `Eso vale ${m(`${x} + ${y_}`)}.`]].filter(e => e[0] !== u),
            por: `Al restar se van ${x} e ${y_}. De ellas se sabe solo que suman ${s - u}.`
          })
        },
        {
          tipo: 'txt', q: `Alguien encuentra que (2; 2; 1) cumple ${m(`${x} + ${y_} + ${z_} = 5`)} y dice: "listo, esa es la solución". ¿Qué le dirías?`,
          modelo: 'Que esa terna cumple, pero no es la única. Por ejemplo, (5; 0; 0) y (1; 1; 3) también suman 5. Se pueden elegir dos números cualesquiera y calcular el tercero, así que en los reales hay infinitas.',
          mirar: ['Da por lo menos otra terna que cumple.', 'Explica por qué hay infinitas.']
        }
      ]
    },
    {
      id: 'semiplano', t: 'Inecuaciones y semiplanos', sec: 'Sección 4', pag: '61 y 62', antes: ['clasificar'],
      meta: 'Representar todos los puntos que cumplen una inecuación con dos variables.',
      esencial: [
        ['El borde es una recta.', 'Son los puntos que cumplen la igualdad.'],
        ['Las soluciones son todos los puntos de un lado.', 'Ese lado se llama semiplano.'],
        ['Con un punto de prueba decidimos el lado.', 'Tiene que estar fuera de la recta. Si se puede, conviene el (0; 0).'],
        [`Con ${m('≤')} o ${m('≥')}, el borde entra.`, `Con ${m('&lt;')} o ${m('>')} no entra, y se dibuja punteado.`]
      ],
      fig: () => ejes({ ex: [-2, 7, 1], ey: [-2, 6, 1], alto: 200, fondo: pol([[-3, 6.25], [9, -2.75], [-3, -2.75]]), curvas: [bor(3, 4, 16)], puntos: [[0, 0, 'cumple', 8, -7], [4, 4, 'no cumple', 8, -7, 1]], rot: 'El borde 3x + 4y = 16 y el semiplano que contiene el origen, sombreado' }) + mover('region', 'Mover la recta'),
      ejemplo: {
        t: `Representar 3${x} + 4${y_} ≤ 16`,
        pasos: [
          [`3${x} + 4${y_} = 16`, 'El borde.'],
          ['(0; 4) y (4; 1)', 'Dos puntos de la recta.'],
          ['¿Entra el borde?', 'Sí, porque el signo es ≤. Línea entera.'],
          ['3 · 0 + 4 · 0 = 0', 'Probamos con el (0; 0).'],
          ['0 ≤ 16', 'Cumple: pintamos el lado del origen.']
        ]
      },
      cuidado: `El signo ${m('≤')} no siempre es "abajo". En ${m(`${x} − ${y_} ≤ 2`)} el (0; 0) cumple y está arriba de la recta. Probá siempre con un punto.`,
      videos: [['de-que-lado', '¿De qué lado están?']],
      ej: [
        {
          tipo: 'op', ini: [3, -2, 5, 2, 1], rnd: () => { let a, b, c, s, t; do { a = azar(1, 5); b = nz(-5, 5); s = azar(-4, 5); t = azar(-4, 5); c = azar(-6, 14); } while (Math.abs(a * s + b * t - c) < 1 || Math.abs(a * s + b * t - c) > 9); return [a, b, c, s, t]; },
          make: (a, b, c, s, t) => { const v = a * s + b * t; return {
            q: `¿${m(par(s, t))} cumple ${ec(a, b, c, '&lt;')}?`, ok: v < c ? 0 : 1, ops: ['Sí', 'No', 'Está en el borde'],
            pistas: ['Reemplazá las dos coordenadas.', m(`${a} · ${p(s)}${b < 0 ? ' − ' : ' + '}${Math.abs(b)} · ${p(t)}`)],
            err: [[v < c ? 1 : 0, `Da ${n(v)}. Compará con ${n(c)}.`], [2, `Da ${n(v)}, que no es ${n(c)}.`]],
            por: `Da ${n(v)}, que es ${v < c ? 'menor' : 'mayor'} que ${n(c)}.` }; }
        },
        {
          tipo: 'op', ini: [2, 1, 6], rnd: () => [azar(1, 4), azar(1, 4), 2 * azar(2, 6)],
          make: (a, b, c) => ({
            q: `¿Cómo se dibuja ${ec(a, b, c, '>')}?`, ok: 1, ops: ['Del lado del origen, con borde entero', 'Del lado que no tiene al origen, con borde punteado', 'Del lado que no tiene al origen, con borde entero'],
            pistas: ['¿El origen cumple?', `¿Entran los puntos donde da justo ${c}?`],
            err: [[0, `En el origen da 0, que no es mayor que ${c}.`], [2, 'Con > el borde no entra: va punteado.']],
            por: `0 no es mayor que ${c}, y la desigualdad es estricta.`
          })
        },
        {
          tipo: 'op', ini: [1, 1, 1], rnd: () => [elegir(1, .5, -1, -.5), azar(1, 3), azar(0, 1)],
          make: (k, b, ar) => ({
            q: '¿Qué inecuación representa la zona sombreada?' + ejes({ ex: [-4, 5, 1], ey: [-3, 6, 1], alto: 200, fondo: pol(ar ? [[-6, b - 6 * k], [7, b + 7 * k], [7, 30], [-6, 30]] : [[-6, b - 6 * k], [7, b + 7 * k], [7, -30], [-6, -30]]), curvas: [[t => k * t + b]], rot: `Una recta que corta el eje vertical en ${b}, con el lado de ${ar ? 'arriba' : 'abajo'} sombreado` }), ok: ar ? 0 : 1, ops: [m(`${y_} ≥ ${suma([k, x], [b, ''])}`), m(`${y_} ≤ ${suma([k, x], [b, ''])}`), m(`${y_} ≥ ${suma([-k, x], [b, ''])}`)],
            pistas: ['¿La recta sube o baja? ¿Dónde corta el eje vertical?', 'Elegí un punto sombreado y probá.'],
            err: [[ar ? 1 : 0, 'Probá con el origen: ¿está sombreado? ¿Cumple?'], [2, 'La pendiente tiene el signo contrario.']],
            por: `El borde es ${m(`${y_} = ${suma([k, x], [b, ''])}`)} y está sombreado lo de ${ar ? 'arriba' : 'abajo'}.`
          })
        },
        {
          tipo: 'num', ini: [4, 3, 30, 3], rnd: () => { const a = azar(2, 6), b = azar(2, 6), t = azar(1, 4); return [a, b, b * t + a * azar(2, 7) + azar(0, a - 1), t]; },
          make: (a, b, c, t) => ({
            q: `Con ${c} kg como máximo se cargan cajas de ${a} kg y bolsas de ${b} kg. Si ya hay ${t} ${t === 1 ? 'bolsa' : 'bolsas'}, ¿cuántas cajas entran como mucho?`, r: Math.floor((c - b * t) / a),
            pistas: [`La inecuación es ${ec(a, b, c, '≤')}.`, `Con ${m(`${y_} = ${t}`)} queda ${m(`${a}${x} ≤ ${c - b * t}`)}.`],
            err: [[Math.floor(c / a), 'Falta descontar las bolsas.'], [Math.floor((c - b * t) / a) + 1, 'Con esa cantidad se pasa del máximo.']],
            por: `${m(`${a}${x} ≤ ${c - b * t}`)}. La mayor cantidad entera es ${Math.floor((c - b * t) / a)}.`
          })
        },
        {
          tipo: 'txt', q: `Alguien quiere representar ${m(`5${x} − ${y_} > 0`)} y prueba con el origen. ¿Qué problema aparece? ¿Qué hacés?`,
          modelo: 'El origen está en la recta 5x − y = 0, así que no dice de qué lado está la solución. Pruebo con otro punto, por ejemplo (1; 0): da 5, que es mayor que 0. Pinto el lado del (1; 0), con el borde punteado.',
          mirar: ['Dice que el origen está en el borde.', 'Elige otro punto y decide el lado.']
        }
      ]
    },
    {
      id: 'region', t: 'Varias restricciones a la vez', sec: 'Sección 5', pag: '63 y 64', antes: ['semiplano'],
      meta: 'Escribir las condiciones de un problema y encontrar la región que las cumple todas.',
      esencial: [
        ['Cada condición es una inecuación.', '"A lo sumo" y "como máximo" son ≤. "Al menos" y "como mínimo" son ≥.'],
        ['Si son cantidades, no pueden ser negativas.', `${m(`${x} ≥ 0`)} e ${m(`${y_} ≥ 0`)}: el primer cuadrante.`],
        ['La región es la parte común.', 'Un punto sirve si cumple todas. Si falla en una, queda afuera.'],
        ['Si se cuentan cosas enteras, sirven solo los puntos enteros.', 'No hay media caja.']
      ],
      fig: () => ejes({ ex: [0, 10, 1], ey: [0, 10, 1], alto: 220, fondo: pol([[0, 0], [6, 0], [4, 4], [0, 6]]), curvas: [[t => 12 - 2 * t, 1, 6], [t => 6 - t / 2, 0, 10]], puntos: [[0, 0, ''], [6, 0, ''], [4, 4, '(4; 4)'], [0, 6, '']], rot: 'Región con esquinas en (0; 0), (6; 0), (4; 4) y (0; 6)' }),
      ejemplo: {
        t: 'Mesas y bancos: cada mesa lleva 4 tablas y 1 hora; cada banco, 2 tablas y 2 horas. Hay 24 tablas y 12 horas',
        pasos: [
          [`${x} mesas, ${y_} bancos`, 'Les ponemos nombre a las cantidades.'],
          [`4${x} + 2${y_} ≤ 24`, 'Las tablas.'],
          [`${x} + 2${y_} ≤ 12`, 'Las horas.'],
          [`${x} ≥ 0, ${y_} ≥ 0`, 'No hay cantidades negativas.'],
          ['(3; 4)', 'Usa 20 tablas y 11 horas. Cumple todas: sí.'],
          ['(5; 3)', 'Usa 26 tablas: no alcanzan.']
        ],
        fin: 'La región es la del dibujo de "La idea".'
      },
      cuidado: 'Alcanza con que falle una condición para que el punto quede afuera.',
      videos: [['tapar-lo-que-no', 'Tapar lo que no cumple']],
      ej: [
        {
          tipo: 'op', ini: [15], rnd: () => [azar(8, 40), azar(0, 1)],
          make: (k, w = 0) => ({
            q: `"Entre ${x} varones e ${y_} mujeres tienen que ser ${w ? 'al menos' : 'a lo sumo'} ${k} personas". ¿Qué inecuación es?`.replace('varones', 'chicos de tercero').replace('mujeres', 'de cuarto'), ok: w ? 2 : 0, ops: [m(`${x} + ${y_} ≤ ${k}`), m(`${x} + ${y_} &lt; ${k}`), m(`${x} + ${y_} ≥ ${k}`)],
            pistas: [`¿Pueden ser justo ${k}?`, w ? '"Al menos" pone un mínimo.' : '"A lo sumo" pone un máximo.'],
            err: [[w ? 0 : 2, w ? 'Eso pone un máximo, no un mínimo.' : 'Eso pone un mínimo, no un máximo.'], [1, `Justo ${k} también se puede.`]],
            por: w ? `Pueden ser ${k} o más.` : `Pueden ser ${k} o menos.`
          })
        },
        {
          tipo: 'op', ini: [3, 3, 9, 2, 1], rnd: () => { const a = azar(2, 4), b = azar(2, 4), s = azar(1, 5), t = azar(1, 5), w = azar(0, 2); return [a, b, s, t, w]; },
          make: (a, b, s, t, w) => { const u = s + t + (w === 1 ? -1 : 2), v = a * s + b * t + (w === 2 ? -1 : 3); return {
            q: `La región cumple ${m(`${x} + ${y_} ≤ ${u}`)} y ${ec(a, b, v, '≤')}. ¿Está ${m(par(s, t))}?`, ok: w ? 1 : 0, ops: ['Sí', 'No, no cumple una', 'No, no cumple ninguna'],
            pistas: ['Probá el punto en cada inecuación.', `Las cuentas dan ${s + t} y ${a * s + b * t}.`],
            err: [[w ? 0 : 1, w ? `Falla en la ${w === 1 ? 'primera' : 'segunda'}.` : 'Volvé a reemplazar: cumple las dos.'], [2, `Las cuentas dan ${s + t} y ${a * s + b * t}. Compará cada una con su máximo.`]],
            por: `${s + t} ${s + t <= u ? 'no pasa' : 'pasa'} de ${u} y ${a * s + b * t} ${a * s + b * t <= v ? 'no pasa' : 'pasa'} de ${v}.` }; }
        },
        {
          tipo: 'op', ini: [4, 6], rnd: () => { let a, b; do { a = azar(3, 8); b = azar(3, 8); } while (a === b); return [a, b]; },
          make: (a, b) => ({
            q: '¿Qué condiciones dan esta región?' + ejes({ ex: [0, 9, 1], ey: [0, 9, 1], alto: 200, fondo: pol([[0, 0], [a, 0], [a, b], [0, b]]), curvas: [[t => b, 0, 9]], guias: [], rot: `Rectángulo de base ${a} y altura ${b} con una esquina en el origen` }), ok: 1, ops: [m(`0 ≤ ${x} ≤ ${b}, 0 ≤ ${y_} ≤ ${a}`), m(`0 ≤ ${x} ≤ ${a}, 0 ≤ ${y_} ≤ ${b}`), m(`${x} + ${y_} ≤ ${a + b}`)],
            pistas: [`¿Hasta qué valor llega ${x}?`, `¿Hasta qué altura llega ${y_}?`],
            err: [[0, `${x} se lee en el eje horizontal.`], [2, 'Esa daría un borde inclinado.']],
            por: `${x} va de 0 a ${a} e ${y_}, de 0 a ${b}.`
          })
        },
        {
          tipo: 'num', ini: [3, 2], rnd: () => [azar(2, 5), azar(1, 3)],
          make: (a, b) => { let k = 0; for (let i = 0; i <= a; i++) for (let j = 0; j <= b; j++) if (i + j <= a) k++; return {
            q: `¿Cuántos puntos con las dos coordenadas enteras cumplen ${m(`${x} ≥ 0`)}, ${m(`${y_} ≥ 0`)}, ${m(`${y_} ≤ ${b}`)} y ${m(`${x} + ${y_} ≤ ${a}`)}?`, r: k,
            pistas: [`Ordená por filas: primero los de ${m(`${y_} = 0`)}.`, `En la primera fila hay ${a + 1}. En la siguiente, uno menos.`],
            err: [[k - a - 1, `Faltan los de la fila ${m(`${y_} = 0`)}.`], [(a + 1) * (b + 1), `Ese es el rectángulo entero: falta descontar los que no cumplen ${m(`${x} + ${y_} ≤ ${a}`)}.`]].filter(e => e[0] !== k),
            por: `Filas de ${Array.from({ length: Math.min(b, a) + 1 }, (_, j) => a + 1 - j).join(', ')}: en total, ${k}.` }; }
        },
        {
          tipo: 'txt', q: `Una región pide ${m(`${x} + ${y_} ≤ 5`)} y también ${m(`${x} + ${y_} ≥ 9`)}. ¿Qué puntos tiene?`,
          modelo: 'Ninguno. La suma de las dos coordenadas no puede ser a la vez 5 o menos y 9 o más. En el dibujo son dos semiplanos con bordes paralelos que no se tocan.',
          mirar: ['Dice que no hay ninguno.', 'Explica por qué las dos condiciones no se pueden cumplir juntas.']
        }
      ]
    },
    {
      id: 'vertices', t: 'Vértices y mayor ganancia', sec: 'Sección 5', pag: '64 y 65', antes: ['region'],
      meta: 'Calcular las esquinas de una región y decidir qué combinación conviene más.',
      esencial: [
        ['Cada esquina se llama vértice.', 'Es donde se cortan dos bordes.'],
        ['Se calcula con un sistema.', 'Con las dos ecuaciones de esos bordes.'],
        ['La mayor ganancia está en algún vértice.', 'El libro lo admite, para regiones como estas y una ganancia fija por producto.'],
        ['Calculamos la ganancia en cada vértice y comparamos.', 'No alcanza con mirar el que está más arriba o más lejos.']
      ],
      fig: () => ejes({ ex: [0, 10, 1], ey: [0, 10, 1], alto: 220, fondo: pol([[0, 0], [6, 0], [4, 4], [0, 6]]), curvas: [[t => 12 - 2 * t, 4, 6], [t => 6 - t / 2, 0, 4], [t => (36 - 5 * t) / 4, 0, 7.2, 'eje'], [t => (20 - 5 * t) / 4, 0, 4, 'eje']], puntos: [[0, 0, ''], [6, 0, '(6; 0)', 8, -8], [4, 4, '(4; 4)', 8, -8], [0, 6, '(0; 6)', 8, -8]], rot: 'La región con sus vértices y dos rectas de igual ganancia' }),
      ejemplo: {
        t: 'Las mesas dejan $5.000 y los bancos, $4.000. ¿Qué conviene hacer?',
        pasos: [
          [`4${x} + 2${y_} = 24 y ${x} + 2${y_} = 12`, 'Los bordes que se cortan arriba a la derecha.'],
          [`3${x} = 12`, 'Restamos.'],
          ['(4; 4)', 'Volvemos a la segunda: la otra también vale 4.'],
          ['(6; 0): 30.000', '5.000 · 6.'],
          ['(0; 6): 24.000', '4.000 · 6.'],
          ['(4; 4): 36.000', `${m('5.000 · 4')} + ${m('4.000 · 4')}. Es la mayor.`]
        ],
        fin: 'Conviene hacer 4 mesas y 4 bancos. En (0; 0) no se gana nada.'
      },
      cuidado: 'El vértice de los dos bordes inclinados no siempre gana. Si una cosa deja mucho más que la otra, puede ganar una esquina sobre un eje.',
      videos: [['la-ultima-esquina', 'La última esquina']],
      ej: [
        {
          tipo: 'num', ini: [3, 5, 3, 2], rnd: () => { let a, b; do { a = azar(2, 4); b = azar(1, 4); } while (a === b); return [azar(1, 7), azar(1, 7), a, b]; },
          make: (s, t, a, b) => ({
            q: `¿En qué punto se cortan los bordes ${m(`${x} + ${y_} = ${s + t}`)} y ${ec(a, b, a * s + b * t)}?`, r: [s, t], rot: ['x', 'y'],
            pistas: ['Un vértice cumple las dos ecuaciones.', `Reemplazá ${m(`${y_} = ${s + t} − ${x}`)} en la otra.`],
            err: [[[t, s], 'Son esos números, pero cambiados de lugar.']],
            por: `Reemplazá ${m(par(s, t))}: cumple las dos.`
          })
        },
        {
          tipo: 'num', ini: [3, 7, 20, 10], rnd: () => [azar(1, 9), azar(1, 9), azar(2, 9), azar(2, 9)],
          make: (s, t, a, b) => ({
            q: `Cada torta deja $${n(a * 1000)} y cada budín, $${n(b * 1000)}. ¿Cuánto deja la combinación ${m(par(s, t))}, con las tortas primero?`, r: (a * s + b * t) * 1000,
            pistas: ['Multiplicá cada cantidad por lo que deja.', m(`${n(a * 1000)} · ${s} + ${n(b * 1000)} · ${t}`)],
            err: [[(a * t + b * s) * 1000, 'La primera coordenada son las tortas.'], [(a + b) * (s + t) * 1000, 'Cada producto lleva su propia ganancia.']].filter(e => e[0] !== (a * s + b * t) * 1000),
            por: m(`${n(a * s * 1000)} + ${n(b * t * 1000)} = ${n((a * s + b * t) * 1000)}`)
          })
        },
        {
          tipo: 'op', ini: [6, 5, 3, 5, 1, 4], rnd: () => { let q, d; do { const s = azar(2, 6), t = azar(2, 6); q = [s + azar(1, 3), t + azar(1, 3), s, t, azar(1, 9), azar(1, 9)]; const g = [q[4] * q[0], q[5] * q[1], q[4] * s + q[5] * t]; d = new Set(g).size === 3; } while (!d); return q; },
          make: (a, b, s, t, u, v) => { const g = [u * a, v * b, u * s + v * t], k = g.indexOf(Math.max(...g)); return {
            q: `La región tiene vértices ${m('(0; 0)')}, ${m(par(a, 0))}, ${m(par(s, t))} y ${m(par(0, b))}. La ganancia, en miles de pesos, es ${m(suma([u, x], [v, y_]))}. ¿Dónde es mayor?`, ok: k, ops: [m(par(a, 0)), m(par(0, b)), m(par(s, t))],
            pistas: ['Calculá la ganancia en cada vértice.', `En ${m(par(s, t))} da ${g[2]}.`],
            err: [0, 1, 2].filter(i => i !== k).map(i => [i, `Ahí da ${g[i]}. Hay otro que da más.`]),
            por: `Dan ${g[0]}, ${g[1]} y ${g[2]}.` }; }
        },
        {
          tipo: 'num', ini: [2, 8], rnd: () => { const a = azar(2, 4); return [a, a * azar(2, 6)]; },
          make: (a, c) => ({
            q: `La región cumple ${m(`${x} ≥ 0`)}, ${m(`${y_} ≥ 0`)} y ${ec(a, 1, c, '≤')}. ¿En qué puntos corta el borde a los ejes?`, r: [c / a, c], rot: ['En el eje x', 'En el eje y'],
            pistas: [`Sobre el eje horizontal, ${m(`${y_} = 0`)}.`, `Con ${m(`${y_} = 0`)} queda ${m(`${a}${x} = ${c}`)}.`],
            err: [[[c, c / a], `Están al revés: con ${m(`${y_} = 0`)} se encuentra ${x}.`]],
            por: `Los vértices son ${m('(0; 0)')}, ${m(par(c / a, 0))} y ${m(par(0, c))}.`
          })
        },
        {
          tipo: 'txt', q: 'En una región, el vértice que más gana es (7; 2,5), y se cuentan objetos enteros. ¿Se puede hacer eso? ¿Qué harías?',
          modelo: 'No, porque no hay medio objeto. Miraría los puntos enteros de la región que están cerca del vértice, comprobaría que cumplen todas las condiciones y compararía lo que gana cada uno.',
          mirar: ['Dice que no se puede con cantidades enteras.', 'Propone comparar puntos enteros que estén en la región.']
        }
      ]
    }
  ],

  diag: [
    { t: 'sustituir', q: `En ${m(`${y_} = 4 − ${x}`)} y ${m(`2${x} − 3${y_} = 3`)}, ¿qué queda al sustituir?`, ok: 1, ops: [m(`2${x} − 3 · 4 − ${x} = 3`), m(`2${x} − 3(4 − ${x}) = 3`), m(`2(4 − ${x}) − 3${y_} = 3`)], err: { 0: 'Faltan los paréntesis.', 2: 'Se reemplaza y, no x.' } },
    { t: 'sustituir', q: `¿Cuál es la solución de ${m(`${y_} = 2${x}`)} y ${m(`${x} + ${y_} = 12`)}?`, ok: 2, ops: ['(8; 4)', '(6; 6)', '(4; 8)'], err: { 0: 'En (8; 4), y no es el doble de x.', 1: 'En (6; 6), y no es el doble de x.' } },
    { t: 'reducir', q: `¿Qué queda al sumar ${m(`4${x} + 3${y_} = 11`)} y ${m(`2${x} − 3${y_} = 7`)}?`, ok: 0, ops: [m(`6${x} = 18`), m(`6${x} + 6${y_} = 18`), m(`2${x} = 4`)], err: { 1: '3 y −3 suman 0.', 2: 'Eso sale de restar, y al restar la y no desaparece.' } },
    { t: 'reducir', q: `Para eliminar ${y_} en ${m(`${x} + 2${y_} = 8`)} y ${m(`3${x} − ${y_} = 3`)}, ¿qué conviene?`, ok: 1, ops: ['Sumarlas así', 'Multiplicar la segunda por 2 y sumar', 'Multiplicar la primera por 2 y sumar'], err: { 0: 'Quedaría y con 1 adelante.', 2: 'Quedarían 4 y −1: no son opuestos.' } },
    { t: 'clasificar', q: `Al reducir quedó ${m('0 = −6')}. ¿Cuántas soluciones hay?`, ok: 2, ops: ['Infinitas', 'Una', 'Ninguna'], err: { 0: 'Infinitas hay cuando queda 0 = 0.', 1: 'No quedó el valor de ninguna incógnita.' } },
    { t: 'clasificar', q: `¿Cómo son las rectas ${m(`${x} + 5${y_} = 2`)} y ${m(`3${x} + 15${y_} = 6`)}?`, ok: 0, ops: ['Son la misma', 'Son paralelas', 'Se cortan en un punto'], err: { 1: 'La segunda es la primera por 3, también el otro miembro.', 2: 'Al reducir se van las dos incógnitas.' } },
    { t: 'semiplano', q: `¿Qué punto cumple ${m(`${x} − 2${y_} > 3`)}?`, ok: 1, ops: ['(0; 0)', '(5; 0)', '(5; 1)'], err: { 0: 'Da 0, que no es mayor que 3.', 2: 'Da justo 3, y el borde no entra.' } },
    { t: 'semiplano', q: `¿Cómo se dibuja el borde de ${m(`${x} + ${y_} &lt; 7`)}?`, ok: 2, ops: ['Entero, porque es una recta', 'No se dibuja', 'Punteado, porque no entra'], err: { 0: 'Con &lt; los puntos del borde no cumplen.', 1: 'Hace falta para ver dónde cambia.' } },
    { t: 'region', q: `Una región pide ${m(`${x} + ${y_} ≤ 9`)} y ${m(`${x} ≥ 4`)}. ¿Qué punto está?`, ok: 0, ops: ['(5; 3)', '(3; 2)', '(6; 5)'], err: { 1: 'Cumple la primera, pero 3 no es 4 o más.', 2: 'Cumple la segunda, pero 6 + 5 pasa de 9.' } },
    { t: 'region', q: `"Al menos 12 entre ${x} e ${y_}". ¿Cómo se escribe?`, ok: 1, ops: [m(`${x} + ${y_} ≤ 12`), m(`${x} + ${y_} ≥ 12`), m(`${x} + ${y_} > 12`)], err: { 0: 'Eso es "a lo sumo".', 2: 'Justo 12 también sirve.' } },
    { t: 'vertices', q: '¿Cómo se calcula el vértice donde se cortan dos bordes?', ok: 2, ops: ['Midiendo en el dibujo', 'Probando con el origen', 'Resolviendo el sistema de esos bordes'], err: { 0: 'El dibujo da una idea, pero no es exacto.', 1: 'Eso sirve para saber qué lado cumple.' } },
    { t: 'vertices', q: `La ganancia es ${m(`6${x} + ${y_}`)} y los vértices, (0; 0), (5; 0), (3; 4) y (0; 6). ¿Dónde es mayor?`, ok: 0, ops: ['(5; 0)', '(3; 4)', '(0; 6)'], err: { 1: 'Ahí da 22. En (5; 0) da 30.', 2: 'Ahí da 6. En (5; 0) da 30.' } },
    { t: 'ternas', q: `¿Cuál es una solución de ${m(`${x} + 3${y_} + 2${z_} = 9`)}?`, ok: 1, ops: ['(2; 1; 1)', '(1; 2; 1)', '(1; 1; 2)'], err: { 0: 'Da 2 + 3 + 2 = 7.', 2: 'Da 1 + 3 + 4 = 8.' } },
    { t: 'ternas', q: `¿Cuántas soluciones reales tiene ${m(`${x} + ${y_} + ${z_} = 3`)}?`, ok: 2, ops: ['Una: (1; 1; 1)', 'Tres', 'Infinitas'], err: { 0: 'Esa cumple, pero (3; 0; 0) también.', 1: 'Que haya tres letras no dice cuántas soluciones hay.' } }
  ],

  examen: [
    { temas: ['sustituir', 'reducir'], q: ['Resolvé cada sistema con el método que prefieras y controlá.', [`${m(`${y_} = 5${x} − 9`)} y ${m(`2${x} + ${y_} = 12`)}`, `${m(`4${x} + 5${y_} = 3`)} y ${m(`3${x} − 2${y_} = 8`)}`]],
      res: [`<b>a)</b> ${m(`2${x} + 5${x} − 9 = 12`)}, ${m(`7${x} = 21`)}: (3; 6).`, `<b>b)</b> Por 2 y por 5: ${m(`8${x} + 10${y_} = 6`)} y ${m(`15${x} − 10${y_} = 40`)}. Al sumar, ${m(`23${x} = 46`)}: (2; −1).`],
      si: 'Escribe la solución como par y la controla en las dos ecuaciones.', no: 'Encontrar una sola incógnita.' },
    { temas: ['reducir', 'sustituir'], q: ['En una función se vendieron plateas a $9.000 y populares a $6.000. Fueron 50 entradas y se juntaron $360.000.', ['Escribí el sistema.', '¿Cuántas de cada una se vendieron?']],
      res: [`<b>a)</b> Con ${x} plateas e ${y_} populares: ${m(`${x} + ${y_} = 50`)} y ${m(`9.000${x} + 6.000${y_} = 360.000`)}.`, `<b>b)</b> Restamos 6.000 veces la primera: ${m(`3.000${x} = 60.000`)}. Son 20 plateas y 30 populares.`],
      si: 'Dice qué representa cada letra y controla con el dinero.', no: 'Sumar los precios y dividir.' },
    { temas: ['clasificar', 'ternas'], q: ['Decidí cuántas soluciones reales hay en cada caso, sin graficar.', [`${m(`${x} − 4${y_} = 3`)} y ${m(`−2${x} + 8${y_} = −6`)}`, `${m(`5${x} + ${y_} = 2`)} y ${m(`10${x} + 2${y_} = 9`)}`, `${m(`${x} + ${y_} = 0`)} y ${m(`${x} − ${y_} = 0`)}`, `${m(`${x} − 2${y_} + ${z_} = 5`)}. Escribí también dos soluciones.`]],
      res: ['<b>a)</b> La segunda es la primera por −2: queda 0 = 0. Infinitas.', '<b>b)</b> Queda 0 = 5. Ninguna.', `<b>c)</b> Al sumar, ${m(`2${x} = 0`)}. Una: (0; 0).`, `<b>d)</b> Infinitas: se eligen ${y_} y ${z_}, y queda decidido ${x}. Por ejemplo, (5; 0; 0) y (6; 1; 1).`],
      si: 'Muestra lo que queda al reducir.', no: 'En c, contestar "ninguna" porque da 0.' },
    { temas: ['semiplano'], q: ['Representá cada inecuación en un gráfico distinto.', [m(`${x} + 3${y_} ≤ 9`), m(`${y_} > ${x} + 2`)]],
      res: ['<b>a)</b> Borde por (0; 3) y (9; 0), entero. El origen cumple: va el lado del origen.', '<b>b)</b> Borde por (0; 2) y (−2; 0), punteado. En el origen queda 0 > 2, que es falso: va el otro lado, el de arriba.'],
      si: 'Decide el lado con un punto y distingue el borde entero del punteado.', no: 'Dibujar solo la recta.' },
    { temas: ['region', 'vertices'], q: [`Una región cumple ${m(`${x} + ${y_} ≤ 10`)}, ${m(`${x} ≤ 7`)}, ${m(`${y_} ≤ 6`)}, ${m(`${x} ≥ 0`)} e ${m(`${y_} ≥ 0`)}.`, ['Dibujala.', 'Calculá sus vértices.', '¿Está el punto (6; 5)?']],
      res: ['<b>a)</b> Es un rectángulo de 7 por 6 al que le falta una esquina.', '<b>b)</b> (0; 0), (7; 0), (7; 3), (4; 6) y (0; 6).', '<b>c)</b> No: 6 + 5 = 11, más que 10. Cumple las otras, pero no alcanza.'],
      si: 'Calcula (7; 3) y (4; 6) reemplazando en el borde inclinado.', no: 'Poner (7; 6) como vértice.' },
    { temas: ['vertices', 'region'], q: ['Una persona arma lámparas chicas y grandes. Cada chica lleva 1 hora y 1 foco; cada grande, 2 horas y 1 foco. Tiene 14 horas y 9 focos. Las chicas dejan $3.000 y las grandes, $5.000.', ['Escribí las restricciones.', 'Calculá los vértices de la región.', '¿Qué conviene armar? ¿Cuánto gana?']],
      res: [`<b>a)</b> Con ${x} chicas e ${y_} grandes: ${m(`${x} + 2${y_} ≤ 14`)}, ${m(`${x} + ${y_} ≤ 9`)}, ${m(`${x} ≥ 0`)}, ${m(`${y_} ≥ 0`)}.`, `<b>b)</b> (0; 0), (9; 0), (0; 7) y el corte de los bordes. Al restar, ${m(`${y_} = 5`)}: (4; 5).`, '<b>c)</b> (9; 0) da 27.000, (0; 7) da 35.000 y (4; 5) da 12.000 + 25.000 = 37.000. Conviene armar 4 chicas y 5 grandes.'],
      si: 'Compara la ganancia de todos los vértices.', no: 'Elegir las grandes porque dejan más cada una.' }
  ]
};
})();

CAPS[5].resumen = {
  sustituir: [
    ['Reemplazar por algo que vale lo mismo', 'Despejás una incógnita en una ecuación y ponés esa expresión en la otra. Queda una sola incógnita.', 'Si {y = 2x} y {x + y = 12}, entonces {x + 2x = 12}. Queda {x = 4} e {y = 8}.', '', 'La expresión va entre paréntesis si algo la multiplica.'],
    ['La respuesta es un par', 'Tiene que cumplir las dos ecuaciones. Es el punto donde se cortan las rectas.', '(4; 8) cumple las dos: 8 es el doble de 4, y {4 + 8 = 12}.', '', 'Controlá siempre en las dos ecuaciones originales.']
  ],
  reducir: [
    ['Sumar para que una se vaya', 'Si una incógnita tiene números opuestos, al sumar las ecuaciones desaparece.', '{4x + 3y = 11} y {2x − 3y = 7} suman {6x = 18}.', 'Si {A = B} y {C = D}, entonces {A + C = B + D}.', 'Después volvés a una ecuación original para encontrar la otra.'],
    ['Si no se va sola', 'Multiplicás antes una ecuación, o las dos, para que los números queden opuestos.', 'En {x + 2y = 8} y {3x − y = 3}, la segunda por 2 es {6x − 2y = 6}. Al sumar queda {7x = 14}.', 'Si {A = B}, entonces {k · A = k · B}.', 'Se multiplican los dos miembros, y no por 0.']
  ],
  clasificar: [
    ['Cuántas soluciones hay', 'Al reducir, lo que queda te lo dice.', 'Si queda {x = 4}, hay una. Si queda 0 = 0, hay infinitas. Si queda 0 = 5, no hay ninguna.', 'Rectas que se cortan: una.<br>Paralelas: ninguna.<br>La misma recta: infinitas.', '']
  ],
  ternas: [
    ['Elegir dos y calcular la tercera', 'Una solución son tres números en orden que cumplen la igualdad. Se llama terna.', 'En {x + y + 2z = 4}, si elegís {y = 1} y {z = 1}, queda {x = 1}. La terna es (1; 1; 1).', 'Si {x + by + cz = d}, entonces {x = d − by − cz}.', 'Como podés elegir los dos primeros a gusto, hay infinitas. En el espacio forman un plano.'],
    ['Cuáles sirven en un problema', 'Si las letras cuentan cosas, sirven solo los números naturales, contando el 0.', 'Con cajas de 2, 3 y 5, una sola de 5 y 11 libros, hay dos maneras: (3; 0; 1) y (0; 2; 1).', '', '']
  ],
  semiplano: [
    ['El borde y un lado', 'Los puntos que cumplen una inecuación con dos letras son todos los de un lado de una recta.', 'En el dibujo, {3x + 4y ≤ 16}. El (0; 0) da 0, que cumple: es el lado del origen.', '', 'Ese lado se llama semiplano. Para decidirlo, probá con un punto que no esté en la recta.'],
    ['¿Entra el borde?', 'Entra si el signo incluye el igual.', '(4; 1) da justo 16: cumple {3x + 4y ≤ 16}, pero no {3x + 4y < 16}.', '≤ y ≥: línea entera.<br>&lt; y >: línea punteada.', '']
  ],
  region: [
    ['La parte común', 'Cada condición es un lado de una recta. La región son los puntos que cumplen todas juntas.', 'En el dibujo se cumplen {4x + 2y ≤ 24}, {x + 2y ≤ 12}, {x ≥ 0} e {y ≥ 0}. (3; 4) está. (5; 3) no: necesita 26 tablas.', '', 'Si se cuentan objetos, sirven solo los puntos con coordenadas enteras.']
  ],
  vertices: [
    ['Las esquinas', 'En cada esquina se cortan dos bordes. Resolvés el sistema de esas dos rectas.', '{4x + 2y = 24} y {x + 2y = 12} se cortan en (4; 4).', '', 'Cada esquina se llama vértice.'],
    ['Dónde se gana más', 'Calculás la ganancia en cada vértice y te quedás con la mayor.', 'Con 5.000 por mesa y 4.000 por banco: (6; 0) da 30.000; (0; 6), 24.000; (4; 4), 36.000.', '', 'Vale para regiones como estas, con una ganancia fija por cada producto. El libro lo admite, sin probarlo.']
  ]
};
CAPS[5].figs = { clasificar: 0, ternas: 0, semiplano: 0, region: 0, vertices: 1 };
