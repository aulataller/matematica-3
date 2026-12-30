// Capítulo 3
CAPS[3] = (() => {
const x2 = xe(2), k_ = '<i>k</i>';
const bin = a => `(${x}${mas(a)})`;                                           // (x − 3)
const prod = (a, b) => a === b ? `${bin(a)}<sup>2</sup>` : bin(a) + bin(b);
const lineal = (a, b, v) => suma([a, v], [b, '']);                            // 3n + 1
const esc = (h, k) => { let s = ''; for (let i = 0; i < h; i++) for (let j = 0; j <= h; j++) s += C(170 - (h + 1) * k / 2 + k / 2 + j * k, 4 + k / 2 + i * k, k * .34, j <= i ? 'n' : 'b'); return svg(340, h * k + 10, s, `Dos escaleras de ${h} escalones forman un rectángulo de ${h} por ${h + 1}`); };
return {
  num: 3, titulo: 'Expresiones algebraicas: factorización, patrones y demostraciones', corto: 'expresiones algebraicas', neg: true,
  mapa: [['productos', 'patrones'], ['factorizar', 'probar'], ['cero', 'dominio'], ['denominadores', 'racionalizar']],
  fuera: 'La fórmula que parece dar siempre primos (sección 4.1, páginas 42 y 43) y los capicúas (sección 4, página 42) no están en esta ruta: si entran, estudialos del libro.',
  pregunta: 'si multiplicás dos números que difieren en 2 y sumás 1, siempre da un cuadrado. ¿Por qué?',

  temas: [
    {
      id: 'productos', t: 'Multiplicar binomios', sec: 'Sección 1', pag: '35 y 36', antes: [],
      meta: 'Desarrollar un producto de dos binomios y reconocer la suma por diferencia.',
      esencial: [
        ['Cada término del primero multiplica a cada término del segundo.', 'Es la distributiva, dos veces.'],
        [`${m(`(${x} + <i>p</i>)(${x} + <i>q</i>) = ${x2} + (<i>p</i> + <i>q</i>)${x} + <i>pq</i>`)}`, `Los dos números se suman en el medio y se multiplican al final: ${m(`(${x} + 3)(${x} + 4) = ${x2} + 7${x} + 12`)}.`],
        [`Suma por diferencia: ${m(`(${A} + ${B})(${A} − ${B}) = ${A}<sup>2</sup> − ${B}<sup>2</sup>`)}`, 'Los términos del medio se anulan.'],
        ['Sirve para calcular rápido.', m('22 · 18 = (20 + 2)(20 − 2) = 400 − 4 = 396')]
      ],
      fig: () => svg(340, 176, R(92, 24, 110, 84, 'g') + R(202, 24, 54, 84, 'cl') + R(92, 108, 110, 40, 'cl') + R(202, 108, 54, 40, 'b') + T(147, 71, 'x²', 'f') + T(229, 71, '4x', 'f') + T(147, 133, '3x', 'f') + T(229, 133, '12', 'f') + T(147, 16, 'x') + T(229, 16, '4') + T(80, 71, 'x') + T(80, 133, '3') + T(174, 168, '(x + 3)(x + 4)'), 'Rectángulo de lados x + 3 y x + 4 partido en cuatro'),
      ejemplo: {
        t: `Desarrollar (${x} + 6)(${x} − 2)`,
        pasos: [
          [`${x}(${x} − 2) + 6(${x} − 2)`, 'Distributiva: cada término del primero por el segundo.'],
          [`${x2} − 2${x} + 6${x} − 12`, 'Distributiva otra vez.'],
          [`${x2} + 4${x} − 12`, 'Juntamos los términos en x.'],
          [`${m('7 · (−1) = −7')}`, `Comprobamos con ${x} = 1: ${m('1 + 4 − 12 = −7')}.`]
        ]
      },
      cuidado: `En ${m(`(${x} + 6)(${x} − 2)`)} faltarían términos si solo multiplicás los primeros y los últimos: ${m(`${x2} − 12`)} no es el resultado.`,
      videos: [['lo-que-sobra', 'Lo que sobra es un cuadrado']],
      ej: [
        {
          tipo: 'num', ini: [2, 9], rnd: () => { let a, b; do { a = azar(-9, 9); b = azar(-9, 9); } while (!a || !b || a === b || a === -b); return [a, b]; },
          make: (a, b) => ({
            q: `${m(`${bin(a)}${bin(b)} = ${x2} + <i>b</i>${x} + <i>c</i>`)}. ¿Cuánto valen <i>b</i> y <i>c</i>?`, r: [a + b, a * b], rot: ['b', 'c'],
            pistas: ['¿De qué productos salen los términos en x?', `El del medio es la suma de ${n(a)} y ${n(b)}. El último, su producto.`],
            err: [[[a * b, a + b], 'Están al revés: el del medio es la suma.']],
            por: `${m(`${n(a)} + ${p(b)} = ${n(a + b)}`)} y ${m(`${p(a)} · ${p(b)} = ${n(a * b)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [6, 1], rnd: () => [azar(3, 12), elegir(1, 2, 3)],
          make: (a, c) => ({
            q: `¿Cuánto da ${m(`(${coef(c, x)} + ${a})(${coef(c, x)} − ${a})`)}?`, ok: 1, ops: [m(suma([c * c, x2], [a * a, ''])), m(suma([c * c, x2], [-a * a, ''])), m(suma([c * c, x2], [-2 * a * c, x], [-a * a, '']))],
            pistas: ['Es una suma por una diferencia.', '¿Qué pasa con los dos términos del medio?'],
            err: [[0, `${m(`${a} · (−${a})`)} es negativo.`], [2, 'Los términos del medio tienen signos opuestos: se anulan.']],
            por: `Es el cuadrado del primero menos el cuadrado del segundo.`
          })
        },
        {
          tipo: 'num', ini: [30, 4], rnd: () => [10 * azar(2, 9), azar(1, 5)],
          make: (a, b) => ({
            q: `Calculá sin calculadora ${m(`${a + b} · ${a - b}`)}.`, r: a * a - b * b,
            pistas: ['¿Qué número está justo en el medio?', m(`(${a} + ${b})(${a} − ${b})`)],
            err: [[a * a, `No es igual al cuadrado del medio: faltan restar ${b * b}.`], [a * a + b * b, 'El segundo cuadrado se resta.']],
            por: `${m(`${n(a * a)} − ${b * b} = ${n(a * a - b * b)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [3, 7], rnd: () => { const a = azar(1, 6); return [a, a + azar(1, 6)]; },
          make: (a, b) => ({
            q: `${m(`(${x} + <i>p</i>)(${x} + <i>q</i>) = ${poli(1, a + b, a * b)}`)}. ¿Cuáles son los dos números?`, r: [a, b], rot: ['El menor', 'El mayor'],
            pistas: [`Buscá dos números que sumen ${a + b}.`, `Además, su producto tiene que ser ${a * b}.`],
            err: [[[b, a], 'Son esos. Poné primero el menor.']],
            por: `${m(`${a} + ${b} = ${a + b}`)} y ${m(`${a} · ${b} = ${a * b}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Un cuadrado de lado 20 cm se cambia por un rectángulo: un lado crece 4 cm y el otro se achica 4 cm. ¿El área es la misma? Explicá qué sobra o qué falta.',
          modelo: 'No. El cuadrado tiene 400 cm² y el rectángulo, 24 · 16 = 384 cm². Se pierde una franja de 4 por 20 y se agrega una de 4 por 16. La que se agrega es más corta: falta un cuadrado de 4 por 4, que son 16 cm².',
          mirar: ['Compara la franja que se agrega con la que se pierde.', 'Dice que la diferencia es 4 al cuadrado.']
        }
      ]
    },
    {
      id: 'patrones', t: 'Sucesiones, patrones y sumas', sec: 'Sección 3', pag: '39 a 42', antes: [],
      meta: 'Encontrar el término que ocupa el lugar n y sumar los primeros naturales.',
      esencial: [
        ['El término n-ésimo es una fórmula que da el número según su lugar.', `${m(`2${N}`)} da los pares: 2, 4, 6...`],
        ['Si la sucesión sube siempre lo mismo, ese número multiplica a n.', 'Después se corrige con el primer término.'],
        ['La suma de los primeros naturales es la mitad de un rectángulo.', `${m(`1 + 2 + … + ${N} = ${fr(`${N}(${N} + 1)`, 2)}`)}`],
        ['La suma de los primeros n impares es un cuadrado.', `${m(`1 + 3 + 5 = 9`)}, que es ${m('3<sup>2</sup>')}.`]
      ],
      fig: () => esc(4, 24),
      ejemplo: {
        t: 'Encontrar el término n-ésimo de 9, 13, 17, 21, ...',
        pasos: [
          ['13 − 9 = 4', 'Sube siempre 4.'],
          [`4${N}`, 'Da 4, 8, 12, 16: también sube de a 4.'],
          ['9 − 4 = 5', 'En el lugar 1 falta 5, y falta lo mismo en todos.'],
          [`4${N} + 5`, 'El término n-ésimo.'],
          ['4 · 4 + 5 = 21', 'Comprobamos con el cuarto.']
        ]
      },
      cuidado: `En 9, 13, 17, ... la fórmula no es ${m(`${N} + 4`)}. El 4 se repite en cada lugar: multiplica a n.`,
      videos: [['escalera-doble', 'Dos escaleras iguales']],
      ej: [
        {
          tipo: 'op', ini: [6, 5], rnd: () => { const a = azar(2, 9); let b; do b = azar(1, 9); while (b === a); return [a, b]; },
          make: (a, b) => ({
            q: `¿Cuál es el término n-ésimo de ${[1, 2, 3, 4].map(i => a * i + b).join(', ')}, ...?`, ok: 2, ops: [m(lineal(1, a, N)), m(lineal(a, a + b, N)), m(lineal(a, b, N))],
            pistas: ['¿Cuánto sube cada vez?', `Compará con ${m(coef(a, N))} en el lugar 1.`],
            err: [[0, `Con esa fórmula subiría de a 1.`], [1, `En el lugar 1 daría ${2 * a + b}.`]],
            por: `Sube de a ${a}. En el lugar 1, ${m(`${a} · 1 + ${b} = ${a + b}`)}.`
          })
        },
        {
          tipo: 'num', ini: [7, 2, 30], rnd: () => [azar(3, 9), azar(1, 9), 10 * azar(2, 6)],
          make: (a, b, k) => ({
            q: `Una sucesión empieza con ${a + b} y sube ${a} cada vez. ¿Qué número está en el lugar ${k}?`, r: a * k + b,
            pistas: ['Buscá primero la fórmula.', `Es ${m(lineal(a, b, N))}.`],
            err: [[a + b + a * k, `Desde el lugar 1 hasta el ${k} hay ${k - 1} saltos.`], [a * k, 'Falta corregir con el primer término.']],
            por: `${m(`${a} · ${k} + ${b} = ${a * k + b}`)}.`
          })
        },
        {
          tipo: 'num', ini: [20], rnd: () => [elegir(12, 15, 18, 24, 25, 40, 60, 80, 200)],
          make: k => ({
            q: `¿Cuánto es ${m(`1 + 2 + 3 + … + ${k}`)}?`, r: k * (k + 1) / 2,
            pistas: ['Pensalo como la mitad de un rectángulo.', `El rectángulo tiene ${k} filas de ${k + 1}.`],
            err: [[k * (k + 1), 'Ese es el rectángulo entero: falta la mitad.'], [k * k / 2, `El rectángulo es de ${k} por ${k + 1}.`]],
            por: `${m(`${fr(`${k} · ${k + 1}`, 2)} = ${n(k * (k + 1) / 2)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [12], rnd: () => [azar(7, 25)],
          make: k => ({
            q: `¿Cuánto suman los primeros ${k} números impares?`, r: k * k,
            pistas: ['Probá con los primeros 2, 3 y 4 impares.', 'Dan 4, 9 y 16. ¿Qué tienen en común?'],
            err: [[2 * k - 1, `Ese es el impar que ocupa el lugar ${k}. Se pide la suma.`], [k * (k + 1) / 2, 'Esa es la suma de los primeros naturales, no de los impares.']],
            por: `Forman un cuadrado de ${k} por ${k}: ${n(k * k)}.`
          })
        },
        {
          tipo: 'txt', q: '¿Por qué dos escaleras iguales de 9 escalones forman un rectángulo de 9 por 10 y no un cuadrado de 9 por 9?',
          modelo: 'En cada fila se juntan un escalón de una y uno de la otra, dada vuelta: 1 con 9, 2 con 8, y así hasta 9 con 1. Siempre suman 10. Hay 9 filas de 10 fichas.',
          mirar: ['Muestra que cada fila suma 10.', 'Cuenta 9 filas.']
        }
      ]
    },
    {
      id: 'factorizar', t: 'Factorizar', sec: 'Secciones 2 y 2.2', pag: '36 a 39', antes: ['productos'],
      meta: 'Escribir una suma como un producto, reconociendo tres formas.',
      esencial: [
        ['Factorizar es pasar de una suma a un producto.', 'El valor no cambia: es la misma expresión escrita de otra manera.'],
        ['Factor común: algo que está en todos los términos.', m(`8${x2} + 12${x} = 4${x}(2${x} + 3)`)],
        ['Diferencia de cuadrados: un cuadrado menos otro.', m(`${x2} − 64 = (${x} + 8)(${x} − 8)`)],
        ['Trinomio cuadrado perfecto: dos cuadrados y el doble producto.', m(`${x2} + 18${x} + 81 = (${x} + 9)<sup>2</sup>`)],
        ['Empezá por el factor común.', 'Después mirá si lo que quedó se puede factorizar.']
      ],
      ejemplo: {
        t: `Factorizar 3${x2} − 48`,
        pasos: [
          [`3(${x2} − 16)`, '3 es factor común.'],
          [`${x2} − 4<sup>2</sup>`, 'Lo del paréntesis es una diferencia de cuadrados.'],
          [`3(${x} + 4)(${x} − 4)`, 'Suma por diferencia, leída al revés.'],
          ['3 · 5 · (−3) = −45', `Comprobamos con ${x} = 1: ${m('3 − 48 = −45')}.`]
        ]
      },
      cuidado: `${m(`${x2} + 10${x} + 16`)} no es un trinomio cuadrado perfecto. Las bases son ${x} y 4, y su doble producto es ${m(`8${x}`)}, no ${m(`10${x}`)}.`,
      videos: [['el-termino-del-medio', 'El número del medio']],
      ej: [
        {
          tipo: 'op', ini: [5, 2], rnd: () => { const c = azar(2, 6); let b; do b = azar(2, 7); while (b === c); return [c, b]; },
          make: (c, b) => ({
            q: `¿Cuál es una factorización de ${m(suma([c, x2], [c * b, x]))}?`, ok: 0, ops: [m(`${c}${x}(${x} + ${b})`), m(`${c}(${x2} + ${b})`), m(`${c}${x}(${x} + ${c * b})`)],
            pistas: ['¿Qué está en los dos términos?', `Los dos tienen ${c} y ${x}.`],
            err: [[1, `Al distribuir, el segundo término queda sin ${x}.`], [2, `Al distribuir da ${m(suma([c, x2], [c * c * b, x]))}.`]],
            por: `Al distribuir se vuelve a ${m(suma([c, x2], [c * b, x]))}.`
          })
        },
        {
          tipo: 'num', ini: [2, 11], rnd: () => [elegir(1, 2, 3, 5), azar(4, 12)],
          make: (a, b) => ({
            q: `${m(`${suma([a * a, x2], [-b * b, ''])} = (${coef(a, x)} + k)(${coef(a, x)} − k)`)}. ¿Cuánto vale k?`, r: b,
            pistas: ['Es una diferencia de cuadrados.', `¿Qué número positivo al cuadrado da ${b * b}?`],
            err: [[b * b, 'Ese es el cuadrado. Se pide la base.'], [-b, 'Funciona igual, pero elegí el positivo.']],
            por: `${m(`${b}<sup>2</sup> = ${b * b}`)}.`
          })
        },
        {
          tipo: 'op', ini: [6, 1], rnd: () => [azar(3, 12), elegir(-1, 1)],
          make: (b, s) => ({
            q: `¿Cuál es un trinomio cuadrado perfecto?`, ok: 1, ops: [m(poli(1, s * (2 * b + 2), b * b)), m(poli(1, s * 2 * b, b * b)), m(poli(1, s * 2 * b, -b * b))],
            pistas: ['Buscá las dos bases y calculá su doble producto.', `Con bases ${x} y ${n(s * b)}, el doble producto es ${m(coef(2 * s * b, x))}.`],
            err: [[0, `Los cuadrados están, pero el doble producto es ${m(coef(2 * s * b, x))}.`], [2, 'Un cuadrado no puede ser negativo.']],
            por: `Es ${m(`${bin(s * b)}<sup>2</sup>`)}.`
          })
        },
        {
          tipo: 'op', ini: [5, 3], rnd: () => { const c = azar(2, 6); return [c, azar(2, 9)]; },
          make: (c, b) => ({
            q: `¿Cuál es la factorización completa de ${m(suma([c, x2], [-c * b * b, '']))}?`, ok: 2, ops: [m(`${c}(${x2} − ${b * b})`), m(`(${c}${x} + ${b})(${x} − ${b})`), m(`${c}(${x} + ${b})(${x} − ${b})`)],
            pistas: ['Empezá por el factor común.', `Quedó ${m(`${x2} − ${b * b}`)}. ¿Qué forma tiene?`],
            err: [[0, 'Va bien, pero lo del paréntesis se puede seguir factorizando.'], [1, `Al desarrollar aparece un término en ${x}: no es igual.`]],
            por: `Primero el factor común ${c}; después, la diferencia de cuadrados.`
          })
        },
        {
          tipo: 'txt', q: `El producto de 14 y 16, más 1, es 225. ¿De qué número es cuadrado? Explicá por qué pasa lo mismo con ${m(`${N}(${N} + 2) + 1`)}.`,
          modelo: '225 es 15 al cuadrado, y 15 está en el medio de 14 y 16. Con letras: n(n + 2) + 1 = n² + 2n + 1. Es un trinomio cuadrado perfecto de bases n y 1: (n + 1)². Siempre es el cuadrado del número del medio.',
          mirar: ['Reconoce al 15 como el del medio.', 'Factoriza el trinomio.']
        }
      ]
    },
    {
      id: 'probar', t: 'Demostraciones con letras', sec: 'Sección 4', pag: '42 y 43', antes: ['patrones'],
      meta: 'Probar que algo vale siempre, o mostrar que no con un contraejemplo.',
      esencial: [
        ['Los ejemplos no prueban que algo vale siempre.', 'Siempre queda un número sin probar.'],
        ['Para probar hace falta un argumento con letras.', `Un par es ${m(`2${k_}`)} y un impar, ${m(`2${k_} + 1`)}, con ${k_} entero.`],
        ['Para refutar alcanza un contraejemplo.', 'Un solo caso que no cumple.'],
        ['Factorizar muestra de qué es múltiplo.', `${m(`6${k_} + 3 = 3(2${k_} + 1)`)} es múltiplo de 3.`]
      ],
      ejemplo: {
        t: 'Probar que la suma de tres enteros consecutivos es múltiplo de 3',
        pasos: [
          [`${N}, ${N} + 1, ${N} + 2`, 'Tres consecutivos cualesquiera.'],
          [`${N} + ${N} + 1 + ${N} + 2`, 'Los sumamos.'],
          [`3${N} + 3`, 'Juntamos términos.'],
          [`3(${N} + 1)`, 'Factor común 3: es múltiplo de 3, sea cual sea n.']
        ]
      },
      cuidado: 'Probar con 5, con 100 o con 1.000 casos no alcanza. Y para refutar no hace falta más de uno.',
      videos: [['cuarenta-aciertos', 'Cuarenta aciertos y un error']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: `Si ${k_} es entero, ¿qué expresión da siempre un número impar?`, ok: 1, ops: [m(`3${k_}`), m(`2${k_} + 5`), m(`${k_} + 1`)],
            pistas: [`Probá con ${k_} par y con ${k_} impar.`, `${m(`2${k_}`)} es siempre par. ¿Qué pasa al sumarle un impar?`],
            err: [[0, `Con ${m(`${k_} = 2`)} da 6.`], [2, `Con ${m(`${k_} = 1`)} da 2.`]],
            por: `${m(`2${k_} + 5 = 2(${k_} + 2) + 1`)}: un par más 1.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(1, 3)],
          make: i => { const c = [['la suma de dos impares es impar', '3 + 5 = 8', '3 + 4 = 7', '5 + 5 = 10, que es par y es múltiplo de 5'], ['todo múltiplo de 4 es múltiplo de 8', '12', '16', '24'], ['el cuadrado de un número es mayor que el número', '0,5', '3', '−2'], ['si un número es múltiplo de 2 y de 6, es múltiplo de 12', '18', '24', '36']][i]; const ops = [c[2], c[1], c[3]]; return i ? {
            q: `Alguien afirma: "${c[0]}". ¿Cuál es un contraejemplo?`, ok: 1, ops,
            pistas: ['Tiene que cumplir lo que pide la frase.', 'Y no cumplir lo que la frase asegura.'],
            err: [[0, 'Ese caso cumple la afirmación.'], [2, 'Ese caso también cumple la afirmación.']],
            por: ['', '12 es múltiplo de 4 y no de 8.', `${m('0,5 · 0,5 = 0,25')}, que es menor que 0,5.`, '18 es múltiplo de 2 y de 6, y no de 12.'][i]
          } : {
            q: `Alguien afirma: "${c[0]}". ¿Cuál es un contraejemplo?`, ok: 1, ops: ['3 + 4 = 7', '3 + 5 = 8', 'No hay ninguno'],
            pistas: ['Tiene que ser una suma de dos impares.', '¿El resultado es impar?'],
            err: [[0, '4 no es impar: ese caso no entra en la afirmación.'], [2, 'Probá con dos impares cualesquiera.']],
            por: '3 y 5 son impares y su suma es par.'
          }; }
        },
        {
          tipo: 'num', ini: [10, 15], rnd: () => { const c = azar(3, 9); return [c * azar(2, 4), c * azar(5, 9)]; },
          make: (a, b) => { const g = mcd(a, b); return {
            q: `¿Cuál es el mayor número del que ${m(`${a}${k_} + ${b}`)} es múltiplo para cualquier entero ${k_}?`, r: g,
            pistas: ['Sacá el mayor factor común.', `¿Qué número divide a ${a} y a ${b}?`],
            err: [[a, `${b} no es múltiplo de ${a}.`], ...(b % a ? [[b, `${a} no es múltiplo de ${b}.`]] : [])].filter(z => z[0] !== g),
            por: `${m(`${a}${k_} + ${b} = ${g}(${a / g === 1 ? '' : a / g}${k_} + ${b / g})`)}.` };
          }
        },
        {
          tipo: 'op', ini: [4], rnd: null,
          make: () => ({
            q: '"La suma de un número y su doble es múltiplo de 3." ¿Qué lo prueba?', ok: 2, ops: ['Con 5 da 15, con 8 da 24 y con 100 da 300', 'Lo comprobé con 1.000 números', m(`${N} + 2${N} = 3${N}`)],
            pistas: ['¿Cuál vale para todos los números?', 'Un ejemplo muestra un solo caso.'],
            err: [[0, 'Son tres casos: faltan todos los demás.'], [1, 'Mil casos tampoco son todos.']],
            por: 'La letra n puede ser cualquier entero.'
          })
        },
        {
          tipo: 'txt', q: 'Probá que la suma de un número par y uno impar es siempre impar.',
          modelo: 'El par es 2k y el impar, 2m + 1, con k y m enteros que pueden ser distintos. La suma es 2k + 2m + 1 = 2(k + m) + 1. Es un par más 1: es impar.',
          mirar: ['Usa letras distintas para los dos números.', 'Llega a un par más 1.']
        }
      ]
    },
    {
      id: 'cero', t: 'Resolver con el producto cero', sec: 'Sección 2.1', pag: '38', antes: ['factorizar'],
      meta: 'Usar la factorización para resolver una ecuación.',
      esencial: [
        ['Si un producto da 0, algún factor es 0.', `Si ${m(`(${x} − 5)(${x} + 1) = 0`)}, entonces ${m(`${x} − 5 = 0`)} o ${m(`${x} + 1 = 0`)}.`],
        ['Primero, todo de un lado y 0 del otro.', ''],
        ['Después se factoriza y se mira cada factor.', 'Cada factor da una ecuación más simple.'],
        ['No sirve si el producto da otro número.', `De ${m(`${A}${B} = 6`)} no sabés cuánto vale cada uno.`]
      ],
      ejemplo: {
        t: `Resolver ${x2} = 7${x}`,
        pasos: [
          [`${x2} − 7${x} = 0`, 'Pasamos todo a un miembro: restamos 7x.'],
          [`${x}(${x} − 7) = 0`, 'Factor común x.'],
          [`${x} = 0 o ${x} − 7 = 0`, 'Producto cero.'],
          [`${x} = 0 o ${x} = 7`, 'Dos soluciones.'],
          ['0 = 0 y 49 = 49', 'Comprobamos las dos en la ecuación original.']
        ]
      },
      cuidado: `En ${m(`${x2} = 7${x}`)} no dividas por ${x}: si ${x} es 0, no se puede, y perdés esa solución.`,
      videos: [['solucion-perdida', 'La solución que se pierde']],
      ej: [
        {
          tipo: 'num', ini: [-3, 8], rnd: () => { const a = azar(-9, 4); return [a, a + azar(2, 9)]; },
          make: (a, b) => ({
            q: `Resolvé ${m(`${a ? bin(-a) : x}${b ? bin(-b) : x} = 0`)}.`, r: [a, b], rot: ['La menor', 'La mayor'],
            pistas: ['Un producto da 0. ¿Qué pasa con los factores?', '¿Qué número hace 0 cada paréntesis?'],
            err: [[[-b, -a], 'Los signos están cambiados: buscá el número que hace 0 cada factor.'], [[b, a], 'Son esas. Poné primero la menor.']],
            por: `Con ${m(`${x} = ${n(a)}`)} se anula un factor y con ${m(`${x} = ${n(b)}`)}, el otro.`
          })
        },
        {
          tipo: 'num', ini: [3, 5], rnd: () => { const a = azar(2, 6); return [a, azar(2, 9)]; },
          make: (a, b) => ({
            q: `Resolvé ${m(`${suma([a, x2], [-a * b, x])} = 0`)}.`, r: [0, b], rot: ['La menor', 'La mayor'],
            pistas: ['¿Qué factor está en los dos términos?', m(`${a}${x}(${x} − ${b}) = 0`)],
            err: [[[b, 0], 'Son esas. Poné primero la menor.'], [[0, a * b], `Falta dividir por ${a}.`]],
            por: `${m(`${a}${x} = 0`)} da 0 y ${m(`${x} − ${b} = 0`)} da ${b}.`
          })
        },
        {
          tipo: 'num', ini: [2, 9], rnd: () => { let a, b; do { a = elegir(2, 4, 5); b = azar(3, 15); } while (mcd(a, b) > 1); return [a, b]; },
          make: (a, b) => ({
            q: `¿Cuál es la solución positiva de ${m(`${suma([a * a, x2], [-b * b, ''])} = 0`)}?`, r: b / a,
            pistas: ['Es una diferencia de cuadrados.', m(`(${a}${x} − ${b})(${a}${x} + ${b}) = 0`)],
            err: [[b, `Falta dividir por ${a}.`], [+(b * b / (a * a)).toFixed(4), 'Ese es el cuadrado de la solución.']],
            por: `De ${m(`${a}${x} − ${b} = 0`)} sale ${m(`${x} = ${fr(b, a)} = ${n(b / a)}`)}. La otra es su opuesta.`
          })
        },
        {
          tipo: 'op', ini: [6], rnd: () => [azar(3, 12)],
          make: b => ({
            q: `¿Cuántas soluciones tiene ${m(`${poli(1, -2 * b, b * b)} = 0`)}?`, ok: 0, ops: [`Una: ${b}`, `Dos: ${b} y −${b}`, 'Ninguna'],
            pistas: ['¿Es un trinomio cuadrado perfecto?', m(`(${x} − ${b})<sup>2</sup> = 0`)],
            err: [[1, `Con −${b} da ${4 * b * b}, no 0.`], [2, `Probá con ${b}.`]],
            por: `Los dos factores son iguales, ${m(`${x} − ${b}`)}: dan la misma solución.`
          })
        },
        {
          tipo: 'txt', q: `Para resolver ${m(`(${x} − 2)(${x} + 4) = 7`)}, alguien escribe ${m(`${x} − 2 = 7`)} o ${m(`${x} + 4 = 7`)}. ¿Por qué no vale?`,
          modelo: 'Porque el producto da 7, no 0. Un factor puede ser 14 y el otro, un medio: ninguno es 7. Solo con 0 se sabe que algún factor tiene que ser 0. Por ejemplo, con x = 9 el producto es 7 · 13 = 91. Hay que desarrollar y dejar 0 en un miembro.',
          mirar: ['Dice que la propiedad vale solo con 0.', 'Comprueba con un número o da un ejemplo.']
        }
      ]
    },
    {
      id: 'dominio', t: 'Expresiones con denominador', sec: 'Sección 5', pag: '44 a 46', antes: ['factorizar'],
      meta: 'Simplificar una expresión y decir para qué números vale.',
      esencial: [
        ['No se puede dividir por 0.', `${m(fr(`${x2} − 9`, `${x} − 3`))} no está definida en 3.`],
        ['El dominio son los números para los que se puede calcular.', 'Se busca qué anula el denominador y se lo saca.'],
        ['Para simplificar, primero factorizá.', `${m(`${fr(`(${x} + 3)(${x} − 3)`, `${x} − 3`)} = ${x} + 3`)}`],
        ['Al simplificar se dice dónde vale.', `Es igual a ${m(`${x} + 3`)} para todo número distinto de 3.`]
      ],
      fig: () => ejes({ ex: [-4, 5, 1], ey: [-1, 8, 1], alto: 200, curvas: [[t => t + 3, -4, 5]], puntos: [[3, 6, '(3; 6)', -10, -8, 1]], rot: 'La recta x + 3 con un hueco en el punto de abscisa 3' }),
      ejemplo: {
        t: `Resolver ${fr(`${x2} − 9`, `${x} − 3`)} = 0`,
        pasos: [
          [`${x} ≠ 3`, 'Con 3, el denominador es 0: queda afuera del dominio.'],
          [`${fr(`(${x} + 3)(${x} − 3)`, `${x} − 3`)}`, 'Factorizamos el numerador.'],
          [`${x} + 3 = 0`, 'Simplificamos: vale para x distinto de 3.'],
          [`${x} = −3`, 'Está en el dominio: es la única solución.']
        ]
      },
      cuidado: `Solo se simplifican factores, no términos. En ${m(fr(`${x} + 8`, `${x} + 2`))} no se tachan las ${x}: con ${m(`${x} = 1`)} da 3, no 4.`,
      videos: [['recta-con-hueco', 'Una recta con un hueco']],
      ej: [
        {
          tipo: 'num', ini: [4], rnd: () => { let a; do a = azar(-9, 9); while (!a); return [a]; },
          make: a => ({
            q: `¿Qué número queda afuera del dominio de ${m(fr(`${x} + 11`, `${x}${mas(a)}`))}?`, r: -a,
            pistas: ['¿Qué parte no puede ser 0?', m(`${x}${mas(a)} = 0`)],
            err: [[a, 'El signo está cambiado: reemplazalo en el denominador.'], [-11, 'Ese anula el numerador, y eso sí se puede.']].filter(z => z[0] !== -a),
            por: `Con ${m(`${x} = ${n(-a)}`)} el denominador es 0.`
          })
        },
        {
          tipo: 'op', ini: [6], rnd: () => [azar(2, 12)],
          make: a => ({
            q: `Si ${m(`${x} ≠ −${a}`)}, ¿a qué es igual ${m(fr(`${x2} − ${a * a}`, `${x} + ${a}`))}?`, ok: 1, ops: [m(`${x} + ${a}`), m(`${x} − ${a}`), m(`${x} − ${a * a}`)],
            pistas: ['Factorizá el numerador.', m(fr(`(${x} + ${a})(${x} − ${a})`, `${x} + ${a}`))],
            err: [[0, 'Ese es el factor que se simplifica.'], [2, 'Tachaste términos. Hay que factorizar primero.']],
            por: `Se simplifica el factor ${m(`${x} + ${a}`)}.`
          })
        },
        {
          tipo: 'op', ini: [5, 3], rnd: () => { const a = azar(2, 9); return [a, azar(2, 6)]; },
          make: (a, c) => ({
            q: `Alguien simplifica ${m(`${fr(`${c}${x2} + ${c * a}${x}`, x)} = ${c}${x} + ${c * a}`)}. ¿Para qué números vale la igualdad?`, ok: 2, ops: ['Para todos', `Para todos menos −${a}`, 'Para todos menos el 0'],
            pistas: ['¿Los dos miembros se pueden calcular siempre?', '¿Cuándo es 0 el denominador?'],
            err: [[0, 'Con 0, el primer miembro no está definido.'], [1, `Con −${a} los dos miembros dan 0: ahí vale.`]],
            por: `El denominador es ${x}: el 0 queda afuera.`
          })
        },
        {
          tipo: 'op', ini: [7], rnd: () => [azar(4, 12)],
          make: a => ({
            q: `¿Qué soluciones tiene ${m(`${fr(`${x2} − ${a * a}`, `${x} − ${a}`)} = 0`)}?`, ok: 0, ops: [`Solo −${a}`, `${a} y −${a}`, `Solo ${a}`],
            pistas: ['¿Qué número está fuera del dominio?', `Simplificada queda ${m(`${x} + ${a}`)}.`],
            err: [[1, `${a} anula el numerador, pero también el denominador: no está en el dominio.`], [2, `Con ${a} la expresión no se puede calcular.`]],
            por: `${m(`${x} + ${a} = 0`)} da −${a}, que está en el dominio.`
          })
        },
        {
          tipo: 'txt', q: `¿Son lo mismo ${m(fr(`${x2} − 16`, `${x} − 4`))} y ${m(`${x} + 4`)}? ¿En qué se diferencian sus gráficos?`,
          modelo: 'Dan lo mismo para todos los números menos el 4. En 4, la primera no se puede calcular, porque el denominador es 0; la segunda da 8. Los dos gráficos son la misma recta, pero al primero le falta el punto (4; 8).',
          mirar: ['Nombra el número que queda afuera.', 'Dice que al gráfico le falta un punto.']
        }
      ]
    },
    conMat({
      id: 'denominadores', t: 'Operar con denominadores', sec: 'Sección 5.1', pag: '45', antes: ['dominio'],
      meta: 'Sumar, restar y multiplicar expresiones con la letra en el denominador.',
      esencial: [
        ['Se opera como con las fracciones.', 'Cada letra ocupa el lugar de un número.'],
        ['Para sumar o restar hace falta el mismo denominador.', 'El producto de los dos denominadores sirve siempre.'],
        ['Al cambiar el denominador, también cambia el numerador.', '{[4/x] = [4(x + 5)/x(x + 5)]}'],
        ['Para multiplicar, factorizá antes.', 'Así ves qué factores se simplifican.'],
        ['El dominio se mira al principio.', 'Quedan afuera los números que anulan algún denominador.']
      ],
      ejemplo: {
        t: 'Escribir {[4/x] − [1/x + 5]} como una sola fracción',
        pasos: [
          ['{x ≠ 0} y {x ≠ −5}', 'Con esos números no se puede calcular.'],
          ['{[4(x + 5)/x(x + 5)] − [x/x(x + 5)]}', 'Llevamos las dos al mismo denominador.'],
          ['{[4x + 20 − x/x(x + 5)]}', 'Restamos los numeradores.'],
          ['{[3x + 20/x(x + 5)]}', 'Controlamos con 5: {[4/5] − [1/10] = [7/10]} y {[35/50] = [7/10]}.']
        ]
      },
      cuidado: 'Los denominadores no se suman. {[1/2] + [1/3]} no es {[2/5]}: da {[5/6]}.',
      videos: [['un-mismo-denominador', 'Sumar fracciones con letras']],
      ej: [
        {
          tipo: 'num', ini: [2, 3, 4], rnd: () => [azar(2, 7), azar(2, 7), azar(3, 9)],
          make: (a, b, c) => ({
            q: `{[${a}/x] + [${b}/x + ${c}] = [P · x + Q/x(x + ${c})]}. ¿Cuánto valen {P} y {Q}?`, r: [a + b, a * c], rot: ['{P}', '{Q}'],
            pistas: ['¿Por qué hay que multiplicar cada numerador para llegar al mismo denominador?', `Arriba queda {${a}(x + ${c}) + ${b}x}.`],
            err: [[[a + b, a], `El ${a} multiplica también al ${c}.`], [[a * c, a + b], 'Están al revés.'], [[a, a * c], `Falta sumar los ${b}{x} de la otra fracción.`]].filter(z => z[0].join() !== [a + b, a * c].join()),
            por: `{${a}x + ${a * c} + ${b}x = ${a + b}x + ${a * c}}`
          })
        },
        {
          tipo: 'op', ini: [6, 4], rnd: () => { let a, b; do { a = azar(1, 9); b = azar(1, 9); } while (a === b); return [a, b]; },
          make: (a, b) => ({
            q: `¿Para qué números se puede calcular {[5/x − ${a}] + [2/x + ${b}]}?`, ok: 1, ops: [`Todos menos el ${a}`, `Todos menos el ${a} y el −${b}`, `Todos menos el −${a} y el ${b}`],
            pistas: ['Mirá los dos denominadores.', `{x − ${a} = 0} y {x + ${b} = 0}`],
            err: [[0, 'El segundo denominador también puede ser 0.'], [2, 'Revisá los signos: reemplazalos en cada denominador.']],
            por: `Con ${a} se anula el primer denominador y con −${b}, el segundo.`
          })
        },
        {
          tipo: 'op', ini: [6], rnd: () => { let a; do a = azar(2, 11); while (a === 3 || a === 4); return [a]; },
          make: a => ({
            q: `Simplificá {[x^2 − ${a * a}/x] · [x/x + ${a}]}.`, ok: 2, ops: [`{x + ${a}}`, `{x − ${a * a}}`, `{x − ${a}}`],
            pistas: ['¿Se puede factorizar algún numerador?', `{[(x + ${a})(x − ${a}) · x/x(x + ${a})]}`],
            err: [[0, 'Ese es el factor que se simplifica.'], [1, 'Se simplifican factores, no términos. Factorizá primero.']],
            por: `Se simplifican {x} y {x + ${a}}. Vale para {x} distinto de 0 y de −${a}.`
          })
        },
        {
          tipo: 'op', ini: [3, 7], rnd: () => [azar(2, 9), azar(2, 9)],
          make: (a, b) => ({
            q: `¿A qué es igual {[${a}/x]} dividido {[${b}/x + 1]}?`, ok: 0, ops: [`{[${a}(x + 1)/${b}x]}`, `{[${a * b}/x(x + 1)]}`, `{[${b}x/${a}(x + 1)]}`],
            pistas: ['Para dividir, se multiplica por la fracción inversa.', `{[${a}/x] · [x + 1/${b}]}`],
            err: [[1, 'Eso es multiplicar. Falta invertir la segunda.'], [2, 'Se invierte la segunda fracción, no la primera.']],
            por: `{[${a}/x] · [x + 1/${b}] = [${a}(x + 1)/${b}x]}`
          })
        },
        {
          tipo: 'txt', q: 'Alguien escribe {[1/x] + [1/6] = [2/x + 6]}. Probá con {x = 3} y explicá qué pasó.',
          modelo: 'Con 3, el primer miembro es 1/3 + 1/6 = 1/2, y el segundo, 2/9. No son iguales. Sumó numeradores y denominadores por separado. Con el mismo denominador queda (6 + x) sobre 6x, y con 3 da 9/18, que es 1/2.',
          mirar: ['Reemplaza en los dos miembros.', 'Dice que hace falta el mismo denominador.']
        }
      ]
    }),
    conMat({
      id: 'racionalizar', t: 'Racionalizar con dos términos', sec: 'Sección 1.2', pag: '36', antes: ['dominio'],
      meta: 'Sacar las raíces de un denominador como {√(11) − √(6)}.',
      esencial: [
        ['Racionalizar es escribir la misma fracción sin raíces en el denominador.', ''],
        ['Con dos términos se usa la suma por diferencia.', '{(√(a) − √(b))(√(a) + √(b)) = a − b}: cada raíz queda al cuadrado.'],
        ['Si el denominador es una resta, se multiplica por la suma.', 'Y si es una suma, por la resta. Los números son los mismos.'],
        ['Se multiplica arriba y abajo por lo mismo.', 'Es multiplicar por 1: el valor no cambia.']
      ],
      ejemplo: {
        t: 'Racionalizar {[10/√(11) − √(6)]}',
        pasos: [
          ['{√(11) + √(6)}', 'Es una resta: elegimos la suma de los mismos números.'],
          ['{[10(√(11) + √(6))/(√(11) − √(6))(√(11) + √(6))]}', 'Multiplicamos arriba y abajo.'],
          ['{[10(√(11) + √(6))/11 − 6]}', 'Suma por diferencia: desaparecen las dos raíces.'],
          ['{2(√(11) + √(6))}', '10 dividido 5 es 2.']
        ]
      },
      cuidado: 'Multiplicar por {√(11)} no alcanza: abajo queda {11 − √(66)}. Todavía hay una raíz.',
      videos: [['sacar-las-raices-de-abajo', 'Dos raíces menos']],
      ej: [
        {
          tipo: 'op', ini: [7, 2, 1], rnd: () => { let a, b; do { a = azar(5, 15); b = azar(2, a - 1); } while ([a, b].some(v => Number.isInteger(Math.sqrt(v))) || a === 5 && b === 3 || a === 7 && b === 3); return [a, b, azar(0, 1)]; },
          make: (a, b, w) => ({
            q: `¿Por qué expresión conviene multiplicar arriba y abajo {[1/√(${a}) ${w ? '+' : '−'} √(${b})]}?`, ok: w ? 1 : 0, ops: [`{√(${a}) + √(${b})}`, `{√(${a}) − √(${b})}`, `{√(${a})}`],
            pistas: ['¿Qué producto deja los dos términos al cuadrado?', 'Suma por diferencia: los mismos números, con el otro signo.'],
            err: [[w ? 0 : 1, 'Queda un binomio al cuadrado, y el término del medio tiene una raíz.'], [2, `Queda {${a} ${w ? '+' : '−'} √(${a * b})}: todavía hay una raíz.`]],
            por: `{(√(${a}) + √(${b}))(√(${a}) − √(${b})) = ${a - b}}`
          })
        },
        {
          tipo: 'num', ini: [13, 5], rnd: () => { let a, b; do { a = azar(5, 19); b = azar(2, a - 1); } while ([a, b].some(v => Number.isInteger(Math.sqrt(v)))); return [a, b]; },
          make: (a, b) => ({
            q: `¿Cuánto da {(√(${a}) − √(${b}))(√(${a}) + √(${b}))}?`, r: a - b,
            pistas: ['¿Qué producto de binomios es?', 'Cada raíz queda al cuadrado, y se restan.'],
            err: errs(a - b, [a * a - b * b, 'El cuadrado de la raíz de un número es ese número.'], [a + b, 'Los cuadrados se restan.'], [a * b, 'No se multiplican entre sí: es una resta de cuadrados.']),
            por: `{${a} − ${b} = ${a - b}}`
          })
        },
        {
          tipo: 'num', ini: [4, 7], rnd: () => { let k, b; do { k = azar(2, 7); b = azar(2, k * k - 2); } while (Number.isInteger(Math.sqrt(b)) || k === 3 && b === 3); return [k, b]; },
          make: (k, b) => ({
            q: `Al racionalizar {[1/${k} − √(${b})]}, ¿qué número queda en el denominador?`, r: k * k - b,
            pistas: [`Multiplicá por {${k} + √(${b})}.`, `{${k}^2 − (√(${b}))^2}`],
            err: errs(k * k - b, [k - b, `El ${k} también queda al cuadrado.`], [k * k + b, 'En una suma por diferencia, los cuadrados se restan.']),
            por: `{${k * k} − ${b} = ${k * k - b}}`
          })
        },
        {
          tipo: 'num', ini: [3, 10, 6], rnd: () => { let a, b; do { a = azar(5, 15); b = azar(2, a - 2); } while ([a, b].some(v => Number.isInteger(Math.sqrt(v))) || a === 7 && b === 3); return [azar(2, 6), a, b]; },
          make: (c, a, b) => ({
            q: `{[${c * (a - b)}/√(${a}) + √(${b})] = k(√(${a}) − √(${b}))}. ¿Cuánto vale {k}?`, r: c,
            pistas: ['¿Qué queda en el denominador al multiplicar por la resta?', `{[${c * (a - b)}/${a} − ${b}]}`],
            err: errs(c, [c * (a - b), `Falta dividir por ${a - b}.`], [a - b, 'Ese es el denominador que queda.']),
            por: `{[${c * (a - b)}/${a - b}] = ${c}}`
          })
        },
        {
          tipo: 'txt', q: 'Alguien multiplica solo el denominador de {[1/√(7) − √(5)]} por {√(7) + √(5)} y escribe {[1/2]}. ¿Qué pasó?',
          modelo: 'Cambió el valor de la fracción. Hay que multiplicar arriba y abajo por lo mismo, que es multiplicar por 1. Arriba queda √7 + √5, y el resultado es (√7 + √5) sobre 2.',
          mirar: ['Dice que cambió el valor.', 'Multiplica también el numerador.']
        }
      ]
    })
  ],

  diag: [
    { t: 'productos', q: `¿Cuánto da ${m(`(${x} + 5)(${x} − 3)`)}?`, ok: 2, ops: [m(`${x2} − 15`), m(`${x2} + 8${x} − 15`), m(`${x2} + 2${x} − 15`)], err: { 0: 'Faltan los productos cruzados.', 1: `Los términos del medio son 5${x} y −3${x}.` } },
    { t: 'productos', q: `¿Cuánto da ${m(`(${x} + 10)(${x} − 10)`)}?`, ok: 0, ops: [m(`${x2} − 100`), m(`${x2} + 100`), m(`${x2} − 20${x} + 100`)], err: { 1: 'El producto de 10 y −10 es negativo.', 2: 'Los términos del medio se anulan.' } },
    { t: 'patrones', q: '¿Cuál es el término n-ésimo de 8, 11, 14, 17, ...?', ok: 1, ops: [m(`${N} + 3`), m(`3${N} + 5`), m(`8${N}`)], err: { 0: 'Con esa fórmula subiría de a 1.', 2: 'Solo coincide en el primer lugar.' } },
    { t: 'patrones', q: '¿Cuánto es 1 + 2 + 3 + ... + 16?', ok: 2, ops: ['272', '128', '136'], err: { 0: 'Falta la mitad.', 1: 'El rectángulo es de 16 por 17, no de 16 por 16.' } },
    { t: 'factorizar', q: `¿Cuál es igual a ${m(`${x2} − 14${x} + 49`)}?`, ok: 0, ops: [m(`(${x} − 7)<sup>2</sup>`), m(`(${x} + 7)(${x} − 7)`), m(`${x}(${x} − 14) · 49`)], err: { 1: `Eso da ${m(`${x2} − 49`)}.`, 2: 'El 49 se suma, no multiplica.' } },
    { t: 'factorizar', q: `¿Cuál es la factorización completa de ${m(`2${x2} − 18`)}?`, ok: 1, ops: [m(`2(${x2} − 9)`), m(`2(${x} + 3)(${x} − 3)`), m(`(2${x} + 3)(${x} − 6)`)], err: { 0: 'Todavía queda una diferencia de cuadrados.', 2: `Al desarrollar aparece un término en ${x}.` } },
    { t: 'probar', q: 'Una afirmación se cumple en 500 casos seguidos. ¿Está probada?', ok: 2, ops: ['Sí, son muchos casos', 'Sí, si los casos son seguidos', 'No, hace falta un argumento general'], err: { 0: 'Puede fallar en el 501.', 1: 'Seguidos o no, siempre quedan casos sin mirar.' } },
    { t: 'probar', q: `¿Cómo se escribe un número impar cualquiera, con ${k_} entero?`, ok: 1, ops: [m(`${k_} + 1`), m(`2${k_} + 1`), m(`3${k_}`)], err: { 0: `Con ${m(`${k_} = 1`)} da 2.`, 2: `Con ${m(`${k_} = 2`)} da 6.` } },
    { t: 'cero', q: `¿Qué soluciones tiene ${m(`(${x} + 2)(${x} − 9) = 0`)}?`, ok: 0, ops: ['−2 y 9', '2 y −9', 'Solo 9'], err: { 1: 'Los signos están cambiados: con 2 el primer factor da 4.', 2: 'El otro factor también puede ser 0.' } },
    { t: 'cero', q: `¿Qué soluciones tiene ${m(`${x2} = 12${x}`)}?`, ok: 2, ops: ['Solo 12', '12 y −12', '0 y 12'], err: { 0: 'Con 0 también se cumple.', 1: `Con −12 da 144 y −144.` } },
    { t: 'dominio', q: `¿Para qué números se puede calcular ${m(fr(5, `${x} − 8`))}?`, ok: 1, ops: ['Para todos', 'Para todos menos el 8', 'Para todos menos el −8'], err: { 0: 'Con 8, el denominador es 0.', 2: 'Con −8 el denominador es −16: se puede.' } },
    { t: 'dominio', q: `¿Cuánto da ${m(fr(`${x} + 12`, `${x} + 4`))} cuando ${m(`${x} = 4`)}?`, ok: 0, ops: ['2', '3', '4'], err: { 1: 'Tachaste las x. No son factores: primero hay que reemplazar.', 2: 'Reemplazá: 16 dividido 8.' } },
    ...conMat([
    { t: 'denominadores', q: '¿A qué es igual {[2/x] + [3/x + 1]}?', ok: 1, ops: ['{[5/2x + 1]}', '{[5x + 2/x(x + 1)]}', '{[5/x(x + 1)]}'], err: { 0: 'Los denominadores no se suman.', 2: 'Al cambiar el denominador, cada numerador también cambia.' } },
    { t: 'denominadores', q: '¿Para qué números se puede calcular {[1/x] · [x/x − 7]}?', ok: 2, ops: ['Para todos', 'Para todos menos el 7', 'Para todos menos el 0 y el 7'], err: { 0: 'Hay denominadores que pueden ser 0.', 1: 'La {x} se simplifica después: con 0 la primera fracción no existe.' } },
    { t: 'racionalizar', q: '¿Cuánto da {(√(10) − √(3))(√(10) + √(3))}?', ok: 0, ops: ['7', '91', '{√(7)}'], err: { 1: 'El cuadrado de {√(10)} es 10, no 100.', 2: 'Cada raíz queda al cuadrado: ya no hay raíces.' } },
    { t: 'racionalizar', q: '¿Por qué conviene multiplicar arriba y abajo {[1/√(6) + √(5)]}?', ok: 1, ops: ['{√(6) + √(5)}', '{√(6) − √(5)}', '{√(5)}'], err: { 0: 'Queda {11 + 2√(30)}: sigue habiendo una raíz.', 2: 'Queda {√(30) + 5}: sigue habiendo una raíz.' } }
    ])
  ],

  examen: [
    { temas: ['productos'], q: ['Desarrollá.', [m(`(${x} + 8)(${x} + 2)`), m(`(${x} − 5)(${x} + 9)`), m(`(3${x} − 4)(3${x} + 4)`)]],
      res: [`<b>a)</b> ${m(`${x2} + 10${x} + 16`)}.`, `<b>b)</b> ${m(`${x2} + 4${x} − 45`)}.`, `<b>c)</b> ${m(`9${x2} − 16`)}.`],
      si: 'En c reconoce la suma por diferencia o desarrolla todo.', no: `En c, escribir ${m(`3${x2} − 16`)}.` },
    { temas: ['factorizar'], q: ['Factorizá hasta donde se pueda.', [m(`10${x2} − 15${x}`), m(`${x2} + 20${x} + 100`), m(`4${x2} − 36`)]],
      res: [`<b>a)</b> ${m(`5${x}(2${x} − 3)`)}.`, `<b>b)</b> ${m(`(${x} + 10)<sup>2</sup>`)}.`, `<b>c)</b> ${m(`4(${x2} − 9) = 4(${x} + 3)(${x} − 3)`)}.`],
      si: 'En c saca primero el factor común.', no: `En c, dejar ${m(`4(${x2} − 9)`)} como final.` },
    { temas: ['cero', 'factorizar'], q: ['Resolvé factorizando y comprobá.', [m(`${x2} − 121 = 0`), m(`3${x2} = 24${x}`), m(`${x2} − 22${x} + 121 = 0`)]],
      res: [`<b>a)</b> ${m(`(${x} + 11)(${x} − 11) = 0`)}: −11 y 11.`, `<b>b)</b> ${m(`3${x}(${x} − 8) = 0`)}: 0 y 8.`, `<b>c)</b> ${m(`(${x} − 11)<sup>2</sup> = 0`)}: solo 11.`],
      si: 'Deja 0 en un miembro antes de factorizar.', no: `En b, dividir por ${x} y perder el 0.` },
    { temas: ['patrones'], q: ['Un anfiteatro tiene 14 asientos en la primera fila y 6 más en cada fila siguiente.', ['¿Cuántos asientos tiene la fila n?', '¿Cuántos hay en la fila 12?', '¿Qué fila tiene 104 asientos?']],
      res: [`<b>a)</b> ${m(`6${N} + 8`)}.`, `<b>b)</b> ${m('6 · 12 + 8 = 80')}.`, `<b>c)</b> ${m(`6${N} + 8 = 104`)}, ${m(`6${N} = 96`)}: la fila 16.`],
      si: 'Comprueba la fórmula con la primera fila.', no: `Escribir ${m(`6${N} + 14`)}: la primera tendría 20.` },
    { temas: ['probar'], q: ['Decidí si cada afirmación es verdadera. Si lo es, probala. Si no, da un contraejemplo.', ['La suma de dos múltiplos de 7 es múltiplo de 7.', 'La suma de dos cuadrados es siempre un cuadrado.']],
      res: [`<b>a)</b> Verdadera. ${m(`7${k_} + 7<i>m</i> = 7(${k_} + <i>m</i>)`)}.`, `<b>b)</b> Falsa. ${m('1 + 4 = 5')}, que no es un cuadrado.`],
      si: 'En a usa dos letras distintas.', no: 'En a, dar solo ejemplos.' },
    { temas: ['dominio'], q: [`Mirá la expresión ${m(fr(`${x2} − 36`, `${x} + 6`))}.`, ['¿Cuál es su dominio?', 'Simplificala.', '¿Cuándo vale 0? ¿Puede valer −12?']],
      res: ['<b>a)</b> Todos los números menos el −6.', `<b>b)</b> ${m(`${x} − 6`)}, con ${m(`${x} ≠ −6`)}.`, `<b>c)</b> Vale 0 en 6. Para dar −12 haría falta ${m(`${x} = −6`)}, que no está en el dominio: no puede.`],
      si: 'En c vuelve a mirar el dominio.', no: 'Decir que vale 0 en 6 y en −6.' }
  ]
};
})();

CAPS[3].resumen = {
  productos: [
    ['Multiplicar dos paréntesis', 'Cada parte del primero multiplica a cada parte del segundo. Después se juntan los términos parecidos.', '{(x + 3)(x + 4) = x^2 + 4x + 3x + 12 = x^2 + 7x + 12}', '{(x + p)(x + q) = x^2 + (p + q)x + pq}', 'Los números se suman en el medio y se multiplican al final.'],
    ['Suma por diferencia', 'Si los paréntesis solo se diferencian en un signo, lo del medio se anula. Queda un cuadrado menos otro.', '{(20 + 2)(20 − 2) = 400 − 4 = 396}', '{(a + b)(a − b) = a^2 − b^2}', '']
  ],
  patrones: [
    ['La fórmula de una lista', 'Fijate cuánto sube cada vez: ese número multiplica al lugar. Después corregí con el primero.', '9, 13, 17, 21: sube de a 4. En el lugar 1, 4 · 1 es 4 y falta 5. Es {4n + 5}.', 'Si sube {d} cada vez, es {dn + c}.', 'Comprobá con otro lugar de la lista.'],
    ['Sumar 1 + 2 + 3 + ...', 'Dos escaleras iguales forman un rectángulo. La suma es la mitad.', 'Hasta 4: el rectángulo es de 4 por 5. La suma es {[4 · 5/2] = 10}.', '{1 + 2 + … + n = [n(n + 1)/2]}', ''],
    ['Sumar impares', 'La suma de los primeros impares siempre es un cuadrado.', '{1 + 3 + 5 + 7 = 16}: son 4 impares y {4^2 = 16}.', 'Los primeros {n} impares suman {n^2}.', '']
  ],
  factorizar: [
    ['Sacar lo que se repite', 'Si algo multiplica en todos los términos, escribilo una sola vez afuera.', '{8x^2 + 12x = 4x(2x + 3)}', '{a · b + a · c = a · (b + c)}', 'Se llama factor común. Es lo primero que conviene mirar.'],
    ['Un cuadrado menos otro', 'Se escribe como la suma por la diferencia de las bases.', '{x^2 − 64 = (x + 8)(x − 8)}', '{a^2 − b^2 = (a + b)(a − b)}', 'Con una suma, como {x^2 + 64}, no se puede.'],
    ['El cuadrado de una suma', 'Hay dos cuadrados, y el término del medio es el doble del producto de las bases.', 'En {x^2 + 18x + 81} las bases son {x} y 9, y {2 · 9 · x = 18x}. Es {(x + 9)^2}.', '{a^2 + 2ab + b^2 = (a + b)^2}<br>{a^2 − 2ab + b^2 = (a − b)^2}', 'Se llama trinomio cuadrado perfecto. Controlá siempre el del medio.']
  ],
  probar: [
    ['Probar que vale siempre', 'No alcanza con ejemplos. Se usan letras, que valen por cualquier número.', 'Tres enteros seguidos suman {n + (n + 1) + (n + 2) = 3(n + 1)}: siempre es múltiplo de 3.', 'Par: {2k}. Impar: {2k + 1}.', '{k} es un número entero.'],
    ['Mostrar que no vale siempre', 'Alcanza con un solo caso que no cumpla. Se llama contraejemplo.', '"Todo múltiplo de 4 es múltiplo de 8": el 12 no cumple.', '', '']
  ],
  cero: [
    ['Un producto que da 0', 'Si multiplicás y da 0, alguno de los factores es 0.', 'En {(x − 5)(x + 1) = 0}, o {x} es 5, o {x} es −1.', 'Si {a · b = 0}, entonces {a = 0} o {b = 0}.', 'Vale solo con 0. Si el producto da 7, no se puede.'],
    ['Resolver factorizando', 'Dejá 0 de un lado, factorizá el otro y mirá cada factor.', '{x^2 = 7x}<br>{x^2 − 7x = 0}<br>{x(x − 7) = 0}<br>{x} es 0 o 7.', '', 'No dividas por {x}: se pierde la solución 0.']
  ],
  dominio: [
    ['Qué números quedan afuera', 'Los que hacen 0 el denominador, porque no se puede dividir por 0. Los demás forman el dominio.', 'En {[x^2 − 9/x − 3]}, el 3 queda afuera.', '', ''],
    ['Simplificar', 'Factorizá arriba y abajo. Si hay un factor repetido, se simplifica.', '{[(x + 3)(x − 3)/x − 3] = x + 3}, para {x} distinto de 3. El gráfico es una recta con un hueco.', '{[a · c/b · c] = [a/b]}, con {b} y {c} distintos de 0.', 'No se tachan términos que se suman.']
  ],
  denominadores: [
    ['Sumar o restar', 'Se busca un denominador común, que puede ser el producto. Después se operan los numeradores.', '{[4/x] − [1/x + 5] = [3x + 20/x(x + 5)]}', '', 'Los denominadores no se suman.'],
    ['Multiplicar y dividir', 'Factorizá, multiplicá arriba y abajo, y simplificá los factores iguales. Para dividir, multiplicá por la inversa.', '{[x^{2} − 9/x] · [x/x + 3] = x − 3}', '', 'Vale para los números que no anulan ningún denominador.']
  ],
  racionalizar: [
    ['Dos raíces en el denominador', 'Multiplicá arriba y abajo por los mismos números, con el otro signo en el medio.', '{[10/√(11) − √(6)] = [10(√(11) + √(6))/11 − 6] = 2(√(11) + √(6))}', '{(√(a) − √(b))(√(a) + √(b)) = a − b}', '']
  ]
};
CAPS[3].figs = { productos: 0, patrones: 1, dominio: 1 };
