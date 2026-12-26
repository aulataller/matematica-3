// Capítulo 14
CAPS[14] = (() => {
const cond = (a, b) => `P(${a} dado ${b})`;
// Tabla de doble entrada: filas f, columnas c, celdas [[a, b], [d, e]]
const doble = (t, f, c, [[a, b], [d, e]]) => tabla([t, ...c, 'Total'], [[f[0], a, b, a + b], [f[1], d, e, d + e], ['Total', a + d, b + e, a + b + d + e]]);
const socios = () => doble('Socios', ['Menores', 'Mayores'], ['Nada', 'No nada'], [[70, 50], [30, 90]]);
const TEMAS_ = [['Club', ['Menores', 'Mayores'], ['Nada', 'No nada'], 'un socio', 'es menor', 'nada'], ['Taller', ['Turno 1', 'Turno 2'], ['Falla', 'No falla'], 'una pieza', 'es del turno 1', 'falla'], ['Curso', ['3.º A', '3.º B'], ['Aprobó', 'No aprobó'], 'un estudiante', 'es de 3.º A', 'aprobó']];
const celdas = () => { let c; do c = [azar(1, 12), azar(1, 12), azar(1, 12), azar(1, 12)].map(v => 5 * v); while (new Set(c).size < 4 || c[0] * c[3] === c[1] * c[2]); return c; };
// Árbol de dos etapas. r: [[rótulo, prob], [rótulo, prob]]; h: hijos por rama; fin: texto de cada final
function arbol(r, h, fin, rot) {
  const tx = (x0, y0, t) => Array.isArray(t) ? frs(x0, y0 - 7, ...t) : T(x0, y0 + 4, t, 'f'); let s = '';
  r.forEach(([t, q], i) => { const y = 48 + i * 96; s += L(24, 96, 104, y) + tx(56, i ? 142 : 50, q) + C(122, y, 17, 'g') + T(122, y + 4, t, 'f'); h[i].forEach(([u, w], j) => { const y2 = y - 24 + j * 48; s += L(139, y, 206, y2) + tx(170, j ? y2 + 5 : y2 - 5, w) + C(222, y2, 16, 'g') + T(222, y2 + 4, u, 'f') + tx(290, y2, fin[2 * i + j]); }); });
  return svg(340, 194, s, rot);
}
return {
  num: 14, titulo: 'Probabilidad condicional e independencia', corto: 'probabilidad condicional',
  mapa: [['tabla'], ['condicional'], ['independencia', 'arboles'], ['test', 'almenos']],
  fuera: 'La prueba de la regla del producto (sección 3, página 188) no está en esta ruta: si entra, estudiala del libro. El juego de las tres puertas (sección 4.1, página 189) está solo en el video del tema de árboles.',
  previo: 'Este capítulo usa la probabilidad con casos igualmente probables (Matemática 2). El libro la recuerda en la sección 1. Las fracciones se pueden dejar sin simplificar.',
  pregunta: 'un filtro de correo casi siempre acierta. Si marca un mensaje como no deseado, ¿es seguro que lo es?',

  temas: [
    {
      id: 'tabla', t: 'Tablas de doble entrada', sec: 'Sección 1', pag: '185 y 186', antes: [],
      meta: 'Leer "y", "o" y "no" en una tabla.',
      esencial: [
        ['"A y B" es una celda.', 'Los casos que cumplen las dos cosas.'],
        ['"No A" es lo que falta para el total.', 'Las probabilidades de A y de "no A" suman 1.'],
        ['"A o B": sumás los dos totales y restás la celda que comparten.', 'Si no, esos casos se cuentan dos veces.'],
        ['Incompatibles: no pueden pasar a la vez.', 'La celda que comparten vale 0.'],
        ['Complementarios: incompatibles, y uno de los dos pasa siempre.', 'Como "nada" y "no nada".']
      ],
      ejemplo: {
        t: 'Se elige un socio del club al azar. ¿Qué probabilidad hay de que sea menor o nade?',
        fig: socios,
        pasos: [
          ['120 menores', 'El total de la fila.'],
          ['100 que nadan', 'El total de la columna.'],
          ['120 + 100 − 70 = 150', 'Los 70 estaban en los dos totales.'],
          [`${fr(150, 240)} = 0,625`, 'Sobre todos los socios.']
        ]
      },
      cuidado: 'En matemática, "A o B" incluye a los que cumplen las dos cosas.',
      videos: [['contado-dos-veces', 'Contado dos veces']],
      ej: [
        {
          tipo: 'num', ini: [0, 35, 15, 20, 30, 0], rnd: () => [azar(0, 2), ...celdas(), azar(0, 2)],
          make: (i, a, b, c, d, w) => { const [t, f, k, u, A_, B_] = TEMAS_[i], N_ = a + b + c + d, v = [a, a + b + c, b + d][w]; return {
            q: `Se elige ${u} al azar. ¿Qué probabilidad hay de que ${[`sea de "${f[0]}" y de "${k[0]}"`, `sea de "${f[0]}" o de "${k[0]}"`, `no sea de "${k[0]}"`][w]}?` + doble(t, f, k, [[a, b], [c, d]]), r: F(v, N_),
            pistas: ['¿Cuántos casos cumplen lo pedido?', [`Es una sola celda: ${a}.`, `${a + b} + ${a + c}, y se resta lo que está dos veces.`, `Es el total de "${k[1]}": ${b + d}.`][w]],
            err: [[[a / (a + b), (2 * a + b + c) / N_, (a + c) / N_][w], ['El total es el de toda la tabla.', `Los ${a} se contaron dos veces.`, 'Ese es el suceso contrario.'][w]], [[a / (a + c), a / N_, b / N_][w], ['El total es el de toda la tabla.', 'Eso es "y", las dos cosas a la vez.', 'Falta la otra fila.'][w]]].filter((e, q, z) => Math.abs(e[0] - v / N_) > 1e-9 && !z.slice(0, q).some(o => o[0] === e[0])),
            por: m(`${fr(v, N_)}${mcd(v, N_) > 1 ? ' = ' + simple(v, N_) : ''}`) }; }
        },
        {
          tipo: 'num', ini: [90, 50, 40, 25], rnd: () => { const a = azar(5, 25), b = azar(5, 25), c = azar(5, 25), d = azar(5, 25); return [a + b + c + d, a + b, a + c, a]; },
          make: (N_, f, c, a) => ({
            q: `De ${N_} personas, ${f} tienen perro, ${c} tienen gato y ${a}, los dos. ¿Cuántas no tienen ni perro ni gato?`, r: N_ - f - c + a,
            pistas: ['¿Cuántas tienen perro o gato?', m(`${f} + ${c} − ${a} = ${f + c - a}`)],
            err: [[f + c - a, 'Esas son las que tienen perro o gato.'], [N_ - f - c, `Las ${a} que tienen los dos se restaron dos veces.`]].filter(e => e[0] !== N_ - f - c + a),
            por: m(`${N_} − ${f + c - a} = ${N_ - f - c + a}`)
          })
        },
        {
          tipo: 'num', ini: [0.35], rnd: () => [azar(3, 97) / 100],
          make: v => ({
            q: `La probabilidad de que un tren llegue tarde es ${n(v)}. ¿Cuál es la de que no llegue tarde?`, r: redondear(1 - v, 4),
            pistas: ['"Llega tarde" y "no llega tarde" son complementarios.', 'Las dos probabilidades suman 1.'],
            err: [[redondear(100 - v, 4), 'Las probabilidades suman 1, no 100.'], [v, 'Serían iguales solo si fueran 0,5.']].filter(e => e[0] !== redondear(1 - v, 4)),
            por: m(`1 − ${n(v)} = ${n(redondear(1 - v, 4))}`)
          })
        },
        {
          tipo: 'op', ini: [1], rnd: () => [azar(0, 4)],
          make: w => { const l = [['"sale 2" y "sale impar"', 1, 'No pueden pasar a la vez, pero puede salir un 4.'], ['"sale par" y "sale impar"', 0, 'No pueden pasar a la vez y siempre pasa uno.'], ['"sale par" y "sale mayor que 3"', 2, 'El 4 y el 6 cumplen las dos cosas.'], ['"sale menor que 3" y "sale 3 o más"', 0, 'No pueden pasar a la vez y siempre pasa uno.'], ['"sale 1" y "sale 6"', 1, 'No pueden pasar a la vez, pero puede salir otro número.']][w]; return {
            q: `Se tira un dado. ¿Cómo son ${l[0]}?`, ok: l[1], ops: ['Complementarios', 'Incompatibles, pero no complementarios', 'Compatibles'],
            pistas: ['¿Pueden pasar las dos cosas en la misma tirada?', '¿Siempre pasa una de las dos?'],
            err: [0, 1, 2].filter(i => i !== l[1]).map(i => [i, l[2]]), por: l[2] }; }
        },
        {
          tipo: 'txt', q: 'En un curso de 30, 18 juegan al fútbol y 15, al vóley. ¿Cómo puede ser, si 18 + 15 es más que 30?',
          modelo: 'Hay chicos que juegan a los dos y se contaron dos veces. Como 18 + 15 = 33, por lo menos 3 juegan a los dos.',
          mirar: ['Dice que algunos se contaron dos veces.', 'Da un número posible: 3 o más.']
        }
      ]
    },
    {
      id: 'condicional', t: 'Probabilidad condicional', sec: 'Sección 2', pag: '186 y 187', antes: ['tabla'],
      meta: 'Calcular una probabilidad cuando ya sabés algo.',
      esencial: [
        ['Si ya sabés que pasó B, la tabla se achica.', 'Solo importan los casos de B.'],
        [`${cond('A', 'B')} son los casos de A entre los de B.`, 'El total nuevo es el de B.'],
        ['No es lo mismo al revés.', `${cond('A', 'B')} y ${cond('B', 'A')} tienen la misma celda arriba, pero distinto total abajo.`],
        ['También se calcula con probabilidades.', `P(A y B) dividida por P(B), si P(B) no es 0.`]
      ],
      ejemplo: {
        t: 'En el club: ¿qué probabilidad hay de que un menor nade? ¿Y de que alguien que nada sea menor?',
        fig: socios,
        pasos: [
          ['Sé que es menor', 'Miro solo la fila de los menores: 120.'],
          [`${fr(70, 120)} ≈ 0,58`, `${cond('nada', 'menor')}.`],
          ['Sé que nada', 'Miro solo la columna de los que nadan: 100.'],
          [`${fr(70, 100)} = 0,7`, `${cond('menor', 'nada')}. Los mismos 70, sobre otro total.`]
        ]
      },
      cuidado: 'Lo que va después de "dado" es lo que ya se sabe: decide el total.',
      videos: [['sobre-que-total', '¿Sobre qué total?']],
      ej: [
        {
          tipo: 'num', ini: [1, 30, 45, 10, 65, 0], rnd: () => [azar(0, 2), ...celdas(), azar(0, 1)],
          make: (i, a, b, c, d, w) => { const [t, f, k] = TEMAS_[i], q = w ? a + c : a + b, o = w ? a + b : a + c; return {
            q: `Calculá ${cond(...(w ? [`"${f[0]}"`, `"${k[0]}"`] : [`"${k[0]}"`, `"${f[0]}"`]))}.` + doble(t, f, k, [[a, b], [c, d]]), r: F(a, q),
            pistas: ['¿Qué es lo que ya se sabe?', `El total es el de "${w ? k[0] : f[0]}": ${q}.`],
            err: [[a / o, 'Está al revés: el total es el de lo que va después de "dado".'], [a / (a + b + c + d), 'Ya sabés algo: el total no es el de toda la tabla.']].filter(e => Math.abs(e[0] - a / q) > 1e-9),
            por: m(`${fr(a, q)}${mcd(a, q) > 1 ? ' = ' + simple(a, q) : ''}`) }; }
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 3)],
          make: w => { const l = [['De los que viajan en tren, el 40 % lee', 'P(lee dado tren)', 'P(tren dado lee)', 'P(tren y lee)', 0], ['El 12 % de los empleados trabaja de noche y tiene auto', 'P(noche dado auto)', 'P(noche y auto)', 'P(auto dado noche)', 1], ['Entre los que tienen gripe, el 90 % tiene fiebre', 'P(gripe dado fiebre)', 'P(gripe y fiebre)', 'P(fiebre dado gripe)', 2], ['El 25 % de quienes compran pan compra también leche', 'P(pan dado leche)', 'P(leche dado pan)', 'P(pan y leche)', 1]][w]; return {
            q: `"${l[0]}". ¿Qué probabilidad es?`, ok: l[4], ops: l.slice(1, 4),
            pistas: ['¿Sobre quiénes se calcula el porcentaje?', '¿Sobre todos o sobre un grupo?'],
            err: [0, 1, 2].filter(i => i !== l[4]).map(i => [i, 'Fijate sobre qué grupo se calcula el porcentaje: ese va después de "dado".']),
            por: l[4] === 1 && w === 1 ? 'Se calcula sobre todos: no es condicional.' : 'El grupo del que se habla va después de "dado".' }; }
        },
        {
          tipo: 'num', ini: [0.12, 0.4], rnd: () => { const b = elegir(.2, .25, .4, .5, .6, .8), r = elegir(.1, .2, .3, .4, .5, .6, .7, .9); return b === .5 && r === .4 ? [.3, .5] : [redondear(b * r, 4), b]; },
          make: (ab, b) => { const r = redondear(ab / b, 4); return {
            q: `P(A y B) = ${n(ab)} y P(B) = ${n(b)}. ¿Cuánto vale ${cond('A', 'B')}?`, r,
            pistas: ['¿Qué parte de B cumple también A?', m(`${n(ab)} ÷ ${n(b)}`)],
            err: [[redondear(ab * b, 4), 'Se divide por P(B), porque es el total nuevo.'], [redondear(b / ab, 4), 'Está al revés: ninguna probabilidad es mayor que 1.']].filter(e => e[0] !== r),
            por: m(`${n(ab)} ÷ ${n(b)} = ${n(r)}`) }; }
        },
        {
          tipo: 'num', ini: [40, 25, 10], rnd: () => { let a, b, c; do { a = 5 * azar(4, 16); b = 5 * azar(2, 12); c = azar(2, 9); } while (c >= Math.min(a, b) || a === b); return [a, b, c]; },
          make: (a, b, c) => ({
            q: `En una escuela, ${a} estudiantes van a teatro y ${b}, a música. Hay ${c} que van a los dos. Se elige uno de música. ¿Qué probabilidad hay de que vaya también a teatro?`, r: F(c, b),
            pistas: ['¿Cuál es el total, si ya se sabe que es de música?', `Los de música son ${b}.`],
            err: [[c / a, 'Ese total es el de teatro. Se eligió uno de música.'], [c / (a + b), 'Ya se sabe que es de música: el total es más chico.']],
            por: m(`${fr(c, b)}${mcd(c, b) > 1 ? ' = ' + simple(c, b) : ''}`)
          })
        },
        {
          tipo: 'txt', q: '"Casi todos los jugadores profesionales entrenaron de chicos. Entonces, si entrenás de chico, casi seguro vas a ser profesional". ¿Qué está mal?',
          modelo: 'Confunde dos condicionales. La primera mira a los profesionales y cuántos entrenaron. La segunda mira a los que entrenaron, que son muchísimos, y de ellos muy pocos llegan a ser profesionales.',
          mirar: ['Dice que se dio vuelta la condición.', 'Dice que los totales son distintos.']
        }
      ]
    },
    {
      id: 'independencia', t: 'Independencia', sec: 'Sección 3', pag: '187 y 188', antes: ['condicional'],
      meta: 'Decidir si saber una cosa cambia la probabilidad de otra.',
      esencial: [
        ['Son independientes si saber una no cambia la otra.', `${cond('A', 'B')} = P(A).`],
        ['Si son independientes, se multiplica.', 'P(A y B) = P(A) · P(B).'],
        ['Si no lo son, se usa la condicional.', `P(A y B) = P(B) · ${cond('A', 'B')}. Esta vale siempre.`],
        ['Para decidir hay que calcular.', 'No alcanza con que parezca que no tienen relación.']
      ],
      ejemplo: {
        t: 'En el club, ¿"menor" y "nada" son independientes?',
        fig: socios,
        pasos: [
          [`P(nada) = ${fr(100, 240)} ≈ 0,42`, 'Entre todos.'],
          [`${cond('nada', 'menor')} = ${fr(70, 120)} ≈ 0,58`, 'Entre los menores.'],
          ['0,42 y 0,58', 'Son distintas: saber que es menor cambia la probabilidad.'],
          ['No son independientes', 'Entre los menores es más común nadar.']
        ]
      },
      cuidado: 'Independientes no es lo mismo que incompatibles. Si dos sucesos posibles son incompatibles, saber que pasó uno hace imposible al otro.',
      videos: [['saberlo-cambia-algo', '¿Saberlo cambia algo?']],
      ej: [
        {
          tipo: 'op', ini: [20, 30, 40, 60, 0], rnd: () => { const w = azar(0, 1); if (w) { let a, b, k; do { a = azar(2, 8); b = azar(2, 8); k = elegir(2, 3, 4); } while (a === b); return [5 * a, 5 * b, 5 * a * k, 5 * b * k, 0]; } return [...celdas(), 1]; },
          make: (a, b, c, d, w) => { const u = [(a + c), a + b + c + d]; return {
            q: '¿"Turno 1" y "falla" son independientes?' + doble('Piezas', ['Turno 1', 'Turno 2'], ['Falla', 'No falla'], [[a, b], [c, d]]), ok: w, ops: ['Sí', 'No', 'No se puede saber'],
            pistas: ['Compará P(falla) con P(falla dado turno 1).', `${m(fr(...u))} y ${m(fr(a, a + b))}. ¿Son iguales?`],
            err: [[1 - w, w ? 'Las dos probabilidades son distintas.' : 'Las dos probabilidades son iguales.'], [2, 'Con la tabla alcanza.']],
            por: `${m(`${fr(...u)} ${redondear(u[0] / u[1], 9) === redondear(u[0] / u[1], 2) ? '=' : '≈'} ${n(redondear(u[0] / u[1], 2))}`)} y ${m(`${fr(a, a + b)} ${redondear(a / (a + b), 9) === redondear(a / (a + b), 2) ? '=' : '≈'} ${n(redondear(a / (a + b), 2))}`)}.` }; }
        },
        {
          tipo: 'num', ini: [0.7, 0.6], rnd: () => { let a, b; do { a = azar(1, 9) / 10; b = azar(1, 9) / 10; } while (a === b || a + b === .7); return [a, b]; },
          make: (a, b) => { const r = redondear(a * b, 4); return {
            q: `A y B son independientes, con P(A) = ${n(a)} y P(B) = ${n(b)}. ¿Cuánto vale P(A y B)?`, r,
            pistas: ['¿Qué cuenta se puede usar porque son independientes?', m(`${n(a)} · ${n(b)}`)],
            err: [[redondear(a + b, 4), 'Para "y" se multiplica.'], [redondear(a + b - a * b, 4), 'Esa es la de "A o B".']].filter(e => e[0] !== r),
            por: m(`${n(a)} · ${n(b)} = ${n(r)}`) }; }
        },
        {
          tipo: 'num', ini: [50, 20, 100], rnd: () => { const N_ = elegir(100, 200, 500), a = elegir(20, 40, 50, 60, 80), b = elegir(10, 30, 70, 90); return [N_ * a / 100, N_ * b / 100, N_]; },
          make: (a, b, N_) => ({
            q: `En una encuesta a ${N_} personas, ${a} usan anteojos y ${b} son zurdas. ¿Cuántas tendrían que cumplir las dos cosas para que sean independientes?`, r: a * b / N_,
            pistas: ['¿Qué parte de todas usa anteojos?', `Entre las ${b} zurdas tiene que haber la misma parte: ${m(simple(a, N_))}.`],
            err: [[Math.min(a, b) / 2, 'Tiene que ser la misma parte que en el total.'], [0, 'Eso sería incompatibles.']].filter(e => e[0] !== a * b / N_),
            por: m(`${b} · ${simple(a, N_)} = ${a * b / N_}`)
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 3)],
          make: w => { const l = [['Se tira una moneda y después un dado', 0, 'La moneda no cambia al dado.'], ['Se sacan dos cartas, sin devolver la primera', 1, 'Sin la primera carta, lo que queda en el mazo cambia.'], ['Se saca una ficha, se la devuelve y se saca otra', 0, 'Al devolverla, todo queda como al principio.'], ['Se eligen dos personas distintas de un grupo de 5', 1, 'Ya no se puede elegir a la primera: quedan 4.']][w]; return {
            q: `${l[0]}. ¿Son independientes los dos resultados?`, ok: l[1], ops: ['Sí', 'No', 'Depende del primer resultado'],
            pistas: ['¿El primer resultado cambia las probabilidades del segundo?', l[2]],
            err: [[1 - l[1], l[2]], [2, 'La pregunta es si uno cambia las probabilidades del otro.']], por: l[2] }; }
        },
        {
          tipo: 'txt', q: 'En una moneda salieron 5 caras seguidas. Alguien dice: "ahora es más probable que salga ceca". ¿Qué le contestás?',
          modelo: 'Las tiradas son independientes: lo que salió antes no cambia la próxima. Sigue siendo 0,5 para cada una.',
          mirar: ['Usa la palabra independientes, o dice que no se influyen.', 'Dice que sigue siendo 0,5.']
        }
      ]
    },
    {
      id: 'arboles', t: 'Árboles', sec: 'Sección 4', pag: '188 a 191', antes: ['condicional'],
      meta: 'Calcular probabilidades en dos pasos.',
      esencial: [
        ['Cada rama lleva su probabilidad.', 'Las que salen de un mismo punto suman 1.'],
        ['Las de la segunda etapa son condicionales.', 'Dependen de lo que pasó antes.'],
        ['En un camino se multiplica.', 'Es una fracción de una fracción.'],
        ['Si sirven varios finales, se suman.', 'Son casos distintos que no pueden pasar a la vez.']
      ],
      fig: () => arbol([['R', ['5', '7']], ['A', ['2', '7']]], [[['R', ['4', '6']], ['A', ['2', '6']]], [['R', ['5', '6']], ['A', ['1', '6']]]], [['20', '42'], ['10', '42'], ['10', '42'], ['2', '42']], 'Árbol de dos extracciones sin devolver, de una bolsa con 5 bolitas rojas y 2 azules. Finales: 20/42, 10/42, 10/42 y 2/42'),
      ejemplo: {
        t: 'Una bolsa tiene 5 bolitas rojas y 2 azules. Se sacan dos sin devolver. ¿Qué probabilidad hay de que sean de distinto color?',
        pasos: [
          [`${fr(5, 7)} y ${fr(2, 7)}`, 'La primera: roja o azul.'],
          ['Quedan 6 bolitas', 'La segunda depende de cuál salió.'],
          [`${fr(5, 7)} · ${fr(2, 6)} = ${fr(10, 42)}`, 'Roja y después azul.'],
          [`${fr(2, 7)} · ${fr(5, 6)} = ${fr(10, 42)}`, 'Azul y después roja.'],
          [`${fr(10, 42)} + ${fr(10, 42)} = ${fr(10, 21)}`, 'Sirven los dos finales: se suman.']
        ]
      },
      cuidado: 'Sin devolver, en la segunda extracción cambia el total y también puede cambiar la cantidad del color.',
      videos: [['sacar-sin-devolver', 'Sacar sin devolver'], ['tres-puertas', '¿Conviene cambiar?']],
      ej: [
        {
          tipo: 'num', ini: [6, 4, 0], rnd: () => { let a, b; do { a = azar(3, 8); b = azar(2, 7); } while (a === 3 && b === 2 || a === 4 && b === 3); return [a, b, azar(0, 1)]; },
          make: (a, b, w) => { const N_ = a + b, M_ = w ? N_ : N_ - 1, a2 = w ? a : a - 1; return {
            q: `Una caja tiene ${a} fichas blancas y ${b} negras. Se sacan dos, ${w ? 'devolviendo' : 'sin devolver'} la primera. ¿Qué probabilidad hay de que las dos sean blancas?`, r: F(a * a2, N_ * M_),
            pistas: ['¿Qué hay en la caja cuando se saca la segunda?', m(`${fr(a, N_)} · ${fr(a2, M_)}`)],
            err: [[w ? a * (a - 1) / (N_ * (N_ - 1)) : a * a / (N_ * N_), w ? 'La primera se devuelve: la caja queda igual.' : 'La primera no se devuelve: quedan menos fichas.'], [a / N_ + a2 / M_, 'En un camino se multiplica.'], [a / N_, 'Esa es la probabilidad de la primera sola.']].filter(e => Math.abs(e[0] - a * a2 / (N_ * M_)) > 1e-9),
            por: m(`${fr(a * a2, N_ * M_)}${mcd(a * a2, N_ * M_) > 1 ? ' = ' + simple(a * a2, N_ * M_) : ''}`) }; }
        },
        {
          tipo: 'num', ini: [0.3, 0.6, 0.2], rnd: () => { let a, b, c; do { a = azar(1, 9) / 10; b = azar(1, 9) / 10; c = azar(1, 9) / 10; } while (b === c || a === .4 && b === .5); return [a, b, c]; },
          make: (a, b, c) => { const u = redondear(a * b, 4), v = redondear((1 - a) * c, 4), r = redondear(u + v, 4); return {
            q: `La probabilidad de que haya paro de trenes es ${n(a)}. Si hay paro, Bruno falta con probabilidad ${n(b)}; si no, con ${n(c)}. ¿Qué probabilidad hay de que falte?`, r,
            pistas: ['Dibujá el árbol. ¿Qué finales sirven?', `Con paro: ${m(`${n(a)} · ${n(b)} = ${n(u)}`)}. Falta el otro final.`],
            err: [[u, 'También puede faltar sin paro.'], [redondear(b + c, 4), 'Falta multiplicar por la probabilidad de cada rama.'], [redondear((b + c) / 2, 4), 'Los dos casos no son igualmente probables.']].filter((e, i, z) => e[0] !== r && !z.slice(0, i).some(q => q[0] === e[0])),
            por: m(`${n(u)} + ${n(redondear(1 - a, 4))} · ${n(c)} = ${n(r)}`) }; }
        },
        {
          tipo: 'num', ini: [0.8], rnd: () => [elegir(.2, .3, .4, .6, .7, .8, .9)],
          make: v => { const f = redondear(1 - v, 4), r = redondear(1 - f * f, 4); return {
            q: `Una jugadora mete cada tiro con probabilidad ${n(v)}, y los tiros son independientes. Tira dos veces. ¿Qué probabilidad hay de que meta al menos uno?`, r,
            pistas: ['¿Qué es lo contrario de "al menos uno"?', `No meter ninguno: ${m(`${n(f)} · ${n(f)}`)}.`],
            err: [[redondear(v * v, 4), 'Esa es la de meter los dos.'], [redondear(2 * v, 4), 'Así se cuenta dos veces el caso de meter los dos.'], [redondear(f * f, 4), 'Esa es la de no meter ninguno.'], [redondear(2 * v * f, 4), 'Esa es la de meter uno solo.']].filter((e, i, z) => e[0] !== r && !z.slice(0, i).some(q => q[0] === e[0])),
            por: m(`1 − ${n(redondear(f * f, 4))} = ${n(r)}`) }; }
        },
        {
          tipo: 'op', ini: [0.7], rnd: () => [azar(1, 9) / 10],
          make: v => ({
            q: `En un árbol, de un punto salen dos ramas. Una lleva ${n(v)}. ¿Qué lleva la otra?`, ok: v === .5 ? 0 : 1, ops: v === .5 ? ['0,5', '1', '0,25'] : [n(v), n(redondear(1 - v, 2)), '1'],
            pistas: ['Una de las dos ramas pasa siempre.', 'Suman 1.'],
            err: v === .5 ? [[1, 'Juntas suman 1.'], [2, 'Juntas suman 1.']] : [[0, 'Juntas suman 1.'], [2, 'Las dos juntas suman 1.']],
            por: m(`1 − ${n(v)} = ${n(redondear(1 - v, 2))}`)
          })
        },
        {
          tipo: 'txt', q: 'En un árbol, ¿por qué se multiplica a lo largo de un camino y se suma entre finales?',
          modelo: 'A lo largo del camino se toma una parte de una parte: primero los que cumplen lo primero y, de esos, los que cumplen lo segundo. Los finales son casos distintos que no pasan a la vez, así que se juntan sumando.',
          mirar: ['Explica el producto como parte de una parte.', 'Dice que los finales no se superponen.']
        }
      ]
    },
    {
      id: 'test', t: 'Probabilidad condicional en un test médico', sec: 'Sección 5', pag: '191 y 192', antes: ['independencia', 'arboles'],
      meta: 'Saber cuánto creerle a un aviso.',
      esencial: [
        ['Imaginá 1.000 casos y armá la tabla.', 'Los porcentajes pasan a ser cantidades.'],
        ['Hay dos clases de positivos.', 'Los verdaderos y los falsos, que son un error del test.'],
        ['La pregunta es sobre los positivos.', 'Verdaderos sobre todos los positivos.'],
        ['Si lo que se busca es raro, puede haber muchos falsos.', 'Un porcentaje chico de un grupo enorme es mucha gente.']
      ],
      ejemplo: {
        t: 'El 10 % de los correos son no deseados. Un filtro marca el 90 % de esos y, por error, el 5 % de los buenos. Si marcó uno, ¿qué probabilidad hay de que sea no deseado?',
        pasos: [
          ['100 y 900', 'De 1.000 correos: no deseados y buenos.'],
          ['90 marcados', 'El 90 % de 100.'],
          ['45 marcados por error', 'El 5 % de 900.'],
          ['90 + 45 = 135', 'Todos los marcados.'],
          [`${fr(90, 135)} ≈ 0,67`, 'No es 0,9: uno de cada tres marcados es bueno.']
        ]
      },
      cuidado: 'Que el filtro marque el 90 % de los no deseados no quiere decir que el 90 % de los marcados sea no deseado.',
      videos: [['dio-positivo', 'Dio positivo. ¿Está enfermo?']],
      ej: [
        {
          tipo: 'num', ini: [5, 80, 20], rnd: () => { let a, b, c; do { a = elegir(5, 10, 20, 30, 40); b = elegir(80, 90, 60, 70); c = elegir(5, 10, 20, 30); } while ((1000 - 10 * a) * c % 100 || a * b % 10); return [a, b, c]; },
          make: (a, b, c) => { const e = 10 * a, s = 1000 - e, v = e * b / 100, f = s * c / 100; return {
            q: `De 1.000 frutas, el ${a} % está golpeada. Una máquina aparta el ${b} % de las golpeadas y, por error, el ${c} % de las sanas. ¿Cuántas golpeadas aparta? ¿Y cuántas sanas?`, r: [v, f], rot: ['golpeadas', 'sanas'],
            pistas: ['¿Cuántas golpeadas hay? ¿Y sanas?', `Hay ${e} golpeadas y ${s} sanas.`],
            err: [[[10 * b, 10 * c], 'Cada porcentaje se calcula sobre su grupo, no sobre las 1.000.'], [[e, s], 'Esas son todas. Falta calcular cuántas aparta.']].filter(z => String(z[0]) !== String([v, f])),
            por: `El ${b} % de ${e} es ${v}, y el ${c} % de ${s} es ${f}.` }; }
        },
        {
          tipo: 'num', ini: [40, 60], rnd: () => { let a, b; do { a = 5 * azar(2, 30); b = 5 * azar(2, 40); } while (a === b); return [a, b]; },
          make: (a, b) => ({
            q: `Un detector sonó ${a} veces por personas que llevaban metal y ${b} veces por error. Si suena, ¿qué probabilidad hay de que la persona lleve metal?`, r: F(a, a + b),
            pistas: ['¿Cuántas veces sonó en total?', `Sonó ${a + b} veces.`],
            err: [[a / b, 'Se divide por todas las veces que sonó.'], [b / (a + b), 'Esa es la de que sea un error.']],
            por: m(`${fr(a, a + b)} = ${simple(a, a + b)}`)
          })
        },
        {
          tipo: 'num', ini: [4, 100, 25], rnd: () => { let a, b, c; do { a = elegir(4, 5, 10, 20); b = elegir(100, 80, 90, 50); c = elegir(5, 10, 20, 25, 50); } while (a === 5 && b === 80 || (1000 - 10 * a) * c % 100 || a === 20 && b === 90 && c === 10); return [a, b, c]; },
          make: (a, b, c) => { const e = 10 * a, s = 1000 - e, v = e * b / 100, f = s * c / 100; return {
            q: `El ${a} % de unas piezas tiene una falla. Un control avisa en el ${b} % de las que fallan y, por error, en el ${c} % de las buenas. Si avisa, ¿qué probabilidad hay de que la pieza falle?`, r: F(v, v + f),
            pistas: ['Imaginá 1.000 piezas. ¿Cuántos avisos hay de cada clase?', `Avisos en piezas con falla: ${v}. En buenas: ${f}.`],
            err: [[b / 100, 'Esa es la de que avise si falla. La pregunta es al revés.'], [v / 1000, 'El total son los avisos, no todas las piezas.'], [v / f, 'Se divide por todos los avisos.']].filter((z, i, q) => Math.abs(z[0] - v / (v + f)) > 1e-9 && !q.slice(0, i).some(o => o[0] === z[0])),
            por: m(`${fr(v, v + f)} = ${simple(v, v + f)}`) }; }
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 2)],
          make: w => { const l = [['aumenta la parte de la gente que tiene la enfermedad', 0, 'Hay más positivos verdaderos y menos falsos.'], ['el test se equivoca más con los sanos', 1, 'Hay más falsos positivos.'], ['el test se equivoca menos con los sanos', 0, 'Hay menos falsos positivos.']][w]; return {
            q: `¿Qué pasa con la probabilidad de estar enfermo, si dio positivo, cuando ${l[0]}?`, ok: l[1], ops: ['Aumenta', 'Disminuye', 'Queda igual'],
            pistas: ['¿Qué clase de positivos cambia?', 'Compará los verdaderos con todos los positivos.'],
            err: [[1 - l[1], l[2]], [2, l[2]]], por: l[2] }; }
        },
        {
          tipo: 'txt', q: 'La alarma de un auto suena siempre que alguien lo quiere robar. Suena la alarma. ¿Es casi seguro que lo están robando?',
          modelo: 'No. Falta saber cuántas veces suena por error, por un golpe o un trueno. Los robos son raros. Si suena seguido sin motivo, la mayoría de las veces que suena no hay un robo.',
          mirar: ['Dice que faltan las falsas alarmas.', 'Dice que los robos son raros, o compara las dos cantidades.']
        }
      ]
    },
    conMat({
      id: 'almenos', t: 'Sorteos y "al menos uno"', sec: 'Sección 4.2', pag: '190 y 191', antes: ['arboles'],
      meta: 'Calcular sorteos sin devolver y usar lo contrario cuando hay muchos casos.',
      esencial: [
        ['Lo contrario de "al menos uno" es "ninguno".', 'Queda un solo camino para calcular.'],
        ['P(al menos uno) = 1 − P(ninguno).', 'Las dos probabilidades suman 1.'],
        ['Sin devolver, cada fracción tiene uno menos.', 'Baja el total y baja la cantidad de los que salieron.'],
        ['También se puede contar grupos con combinaciones.', 'Da lo mismo que multiplicar en el árbol.']
      ],
      ejemplo: {
        t: 'Una bolsa tiene 5 fichas blancas y 3 negras. Se sacan dos sin devolver. ¿Qué probabilidad hay de que salga al menos una negra?',
        pasos: [
          ['Ninguna negra', 'Es lo contrario: las dos son blancas.'],
          ['{[5/8] · [4/7] = [20/56] = [5/14]}', 'Una sola rama del árbol.'],
          ['{1 − [5/14] = [9/14]}', 'Al menos una negra.'],
          ['{[C(5; 2)/C(8; 2)] = [10/28] = [5/14]}', 'Controlamos con combinaciones: pares de blancas sobre pares posibles.']
        ]
      },
      cuidado: 'Lo contrario de "al menos una negra" no es "al menos una blanca". Puede salir una de cada color.',
      videos: [['por-el-lado-de-ninguna', 'Un camino en vez de siete']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 3)],
          make: w => { const [q, a, b, c] = [['Se tira una moneda cuatro veces. ¿Qué es lo contrario de "sale al menos una cara"?', 'Sale al menos una ceca', 'Sale una sola cara', 'No sale ninguna cara'], ['Se revisan 10 lámparas. ¿Qué es lo contrario de "ninguna falla"?', 'Fallan todas', 'Falla una sola', 'Falla al menos una'], ['Se sacan 3 cartas. ¿Qué es lo contrario de "las tres son rojas"?', 'Las tres son negras', 'Ninguna es roja', 'Al menos una no es roja'], ['Se eligen 5 personas. ¿Qué es lo contrario de "al menos una usa anteojos"?', 'Las cinco usan anteojos', 'Una sola usa anteojos', 'Ninguna usa anteojos']][w]; return {
            q, ok: 2, ops: [a, b, c], pistas: ['Lo contrario junta todos los casos que faltan.', 'Tiene que pasar una de las dos cosas, y nunca las dos a la vez.'],
            err: [[0, 'Quedan casos que no están en ninguna de las dos.'], [1, 'Quedan casos que no están en ninguna de las dos, o están en las dos.']], por: 'Entre las dos cubren todos los casos, sin repetir.' }; }
        },
        {
          tipo: 'num', ini: [4, 6], rnd: () => { let a, b; do { a = azar(3, 8); b = azar(2, 6); } while (a === 3 && b === 2 || a === 4 && b === 3 || a === 5 && b === 4 || a === 6 && b === 4 || a === 5 && b === 3); return [a, b]; },
          make: (a, b) => { const t = a + b, N_ = t * (t - 1), k = N_ - a * (a - 1); return {
            q: `Una caja tiene ${a} lápices con punta y ${b} sin punta. Se sacan dos sin mirar y sin devolver. ¿Qué probabilidad hay de que al menos uno esté sin punta?`, r: F(k, N_),
            pistas: ['¿Qué es lo contrario?', `Los dos con punta: {[${a}/${t}] · [${a - 1}/${t - 1}]}.`],
            err: [[a * (a - 1) / N_, 'Esa es la de que los dos tengan punta. Falta restarla de 1.'], [b / t, 'Esa es la de sacar uno sin punta en un solo intento.'], [b * (b - 1) / N_, 'Esa es la de que los dos estén sin punta.'], [1 - a * a / (t * t), 'El primero no se devuelve: quedan menos.']].filter((e, i, z) => Math.abs(e[0] - k / N_) > 1e-9 && z.findIndex(q => Math.abs(q[0] - e[0]) < 1e-9) === i),
            por: `{1 − [${a * (a - 1)}/${N_}] = [${k}/${N_}]}` }; }
        },
        {
          tipo: 'num', ini: [0.2], rnd: () => [elegir(.1, .2, .4, .5, .6, .8, .9)],
          make: v => { const f = redondear(1 - v, 4), r = redondear(1 - f ** 3, 4); return {
            q: `Un pájaro encuentra alimento en cada vuelo con probabilidad ${n(v)}, y los vuelos son independientes. Hace tres. ¿Qué probabilidad hay de que encuentre en al menos uno?`, r,
            pistas: ['Calculá lo contrario.', `En ninguno: {${n(f)} · ${n(f)} · ${n(f)}}.`],
            err: errs(r, [redondear(f ** 3, 4), 'Esa es la de no encontrar nunca. Falta restarla de 1.'], [redondear(v ** 3, 4), 'Esa es la de encontrar en los tres.'], [redondear(3 * v, 4), 'Sumando se cuentan varias veces los casos en que encuentra en más de uno.']),
            por: `{1 − ${n(redondear(f ** 3, 4))} = ${n(r)}}` }; }
        },
        {
          tipo: 'num', ini: [7, 5], rnd: () => { let a, b; do { a = azar(3, 7); b = azar(2, 6); } while (a === 5 && b === 4 || a === 6 && b === 4 || a === 4 && b === 6); return [a, b]; },
          make: (a, b) => { const t = a + b, k = a * (a - 1) * (a - 2), N_ = t * (t - 1) * (t - 2); return {
            q: `De ${a} canciones y ${b} cuentos, un programa elige 3 al azar, sin repetir. ¿Qué probabilidad hay de que las 3 sean canciones?`, r: F(k, N_),
            pistas: ['¿Cuántas canciones y cuántas opciones quedan después de cada elección?', `{[${a}/${t}] · [${a - 1}/${t - 1}] · [${a - 2}/${t - 2}]}`],
            err: [[(a / t) ** 3, 'Eso sería si se pudieran repetir.'], [a / t, 'Esa es la de la primera sola.'], [1 - k / N_, 'Esa es la de que haya al menos un cuento.']].filter(e => Math.abs(e[0] - k / N_) > 1e-9),
            por: `{[${k}/${N_}] = ${mcd(k, N_) === N_ ? 1 : `[${k / mcd(k, N_)}/${N_ / mcd(k, N_)}]`}}` }; }
        },
        {
          tipo: 'txt', q: 'La probabilidad de que llueva es 0,6 el sábado y 0,6 el domingo. Alguien suma y dice que la de que llueva algún día es 1,2. ¿Qué pasó? Suponé que un día no influye en el otro.',
          modelo: 'Una probabilidad no puede pasar de 1. Al sumar, contó dos veces el caso en que llueve los dos días. Conviene lo contrario: que no llueva ninguno es 0,4 · 0,4 = 0,16, y que llueva al menos uno es 1 − 0,16 = 0,84.',
          mirar: ['Dice que no puede ser mayor que 1.', 'Usa que no llueva ningún día.']
        }
      ]
    })
  ],

  diag: [
    { t: 'tabla', q: 'De 50 personas, 20 toman té, 30 toman café y 10, los dos. ¿Cuántas toman té o café?', ok: 1, ops: ['50', '40', '10'], err: { 0: 'Las 10 que toman los dos se contaron dos veces.', 2: 'Esas toman las dos cosas.' } },
    { t: 'tabla', q: 'P(llueve) = 0,3. ¿Cuánto vale P(no llueve)?', ok: 2, ops: ['0,3', '−0,3', '0,7'], err: { 0: 'Las dos suman 1.', 1: 'Una probabilidad nunca es negativa.' } },
    { t: 'condicional', q: 'De 40 chicas, 10 usan lentes. De 60 chicos, 15 usan lentes. ¿Cuánto vale P(lentes dado chica)?', ok: 0, ops: [m(fr(10, 40)), m(fr(10, 25)), m(fr(10, 100))], err: { 1: 'Esa es P(chica dado lentes).', 2: 'Ya se sabe que es chica: el total es 40.' } },
    { t: 'condicional', q: '¿P(A dado B) y P(B dado A) son siempre iguales?', ok: 1, ops: ['Sí', 'No, el total puede ser distinto', 'Solo si son incompatibles'], err: { 0: 'Una divide por B y la otra por A.', 2: 'Son iguales, por ejemplo, si A y B tienen la misma cantidad de casos.' } },
    { t: 'independencia', q: 'P(A) = 0,4 y P(A dado B) = 0,4. ¿Qué quiere decir?', ok: 2, ops: ['Son incompatibles', 'B pasa el 40 % de las veces', 'Son independientes'], err: { 0: 'Si fueran incompatibles, P(A dado B) sería 0.', 1: 'De B no se sabe nada.' } },
    { t: 'independencia', q: 'A y B son independientes, con P(A) = 0,5 y P(B) = 0,2. ¿Cuánto vale P(A y B)?', ok: 0, ops: ['0,1', '0,7', '0,3'], err: { 1: 'Se multiplica, no se suma.', 2: 'Se multiplica, no se resta.' } },
    { t: 'arboles', q: 'Una caja tiene 3 lápices rojos y 5 negros. Sale un rojo y no se devuelve. ¿Qué probabilidad hay de que el segundo sea rojo?', ok: 1, ops: [m(fr(3, 8)), m(fr(2, 7)), m(fr(3, 7))], err: { 0: 'Ese lápiz ya no está.', 2: 'También hay un rojo menos.' } },
    { t: 'arboles', q: 'Un suceso junta dos finales de un árbol. ¿Qué se hace con sus probabilidades?', ok: 2, ops: ['Se multiplican', 'Se toma la mayor', 'Se suman'], err: { 0: 'Se multiplica a lo largo de un camino.', 1: 'Sirven los dos finales.' } },
    { t: 'test', q: 'Un test dio 30 positivos en enfermos y 70 en sanos. Si da positivo, ¿qué probabilidad hay de estar enfermo?', ok: 0, ops: ['0,3', '0,7', 'Cerca de 0,43'], err: { 1: 'Esa es la de estar sano.', 2: 'Se divide por todos los positivos, no solo por los falsos.' } },
    { t: 'test', q: '¿Qué es un falso positivo?', ok: 1, ops: ['Un enfermo que da negativo', 'Un sano que da positivo', 'Un test vencido'], err: { 0: 'Ese es un falso negativo.', 2: 'Es un resultado equivocado: positivo en alguien sano.' } },
    ...conMat([
    { t: 'almenos', q: 'La probabilidad de que no salga ningún premio es 0,35. ¿Cuál es la de que salga al menos uno?', ok: 0, ops: ['0,65', '0,35', 'No se puede saber'], err: { 1: 'Esa es la de que no salga ninguno.', 2: 'Son contrarias: juntas suman 1.' } },
    { t: 'almenos', q: 'De 6 fichas verdes y 2 blancas se sacan dos sin devolver. ¿Qué cuenta da la probabilidad de que las dos sean verdes?', ok: 2, ops: ['{[6/8] · [6/8]}', '{[6/8] + [5/7]}', '{[6/8] · [5/7]}'], err: { 0: 'La primera no se devuelve: quedan 7 fichas, y 5 verdes.', 1: 'En un camino se multiplica.' } }
    ])
  ],

  examen: [
    { temas: ['tabla'], q: ['En un barrio de 400 casas, 240 tienen patio y 100 tienen perro. Hay 80 con patio y perro.', ['Armá la tabla de doble entrada.', '¿Qué probabilidad hay de que una casa tenga patio o perro?', '¿Y de que no tenga ninguno de los dos?']],
      res: [`<b>a)</b> ${doble('Casas', ['Patio', 'Sin patio'], ['Perro', 'Sin perro'], [[80, 160], [20, 140]])}`, `<b>b)</b> ${m(`${fr('240 + 100 − 80', 400)} = ${fr(260, 400)} = 0,65`)}.`, `<b>c)</b> ${m(`${fr(140, 400)} = 0,35`)}. Con la anterior suma 1.`],
      si: 'Resta los que se contaron dos veces.', no: 'Contestar 340 sobre 400.' },
    { temas: ['condicional', 'independencia'], q: ['Con los datos del barrio: 400 casas, 240 con patio, 100 con perro y 80 con las dos cosas.', ['Calculá P(perro dado patio).', 'Calculá P(patio dado perro).', '¿"Patio" y "perro" son independientes?']],
      res: [`<b>a)</b> ${m(`${fr(80, 240)} = ${fr(1, 3)}`)}.`, `<b>b)</b> ${m(`${fr(80, 100)} = 0,8`)}.`, `<b>c)</b> No: P(perro) es ${m(`${fr(100, 400)} = 0,25`)}, distinta de ${m(fr(1, 3))}.`],
      si: 'Cambia el total según lo que se sabe.', no: 'Usar 400 en las dos.' },
    { temas: ['independencia'], q: ['Una alarma tiene dos sensores independientes. Cada uno falla con probabilidad 0,1.', ['¿Qué probabilidad hay de que fallen los dos?', '¿Y de que funcione al menos uno?']],
      res: [`<b>a)</b> ${m('0,1 · 0,1 = 0,01')}.`, `<b>b)</b> ${m('1 − 0,01 = 0,99')}.`],
      si: 'Dice que multiplica porque son independientes.', no: 'Sumar 0,1 + 0,1.' },
    { temas: ['arboles'], q: ['En un cajón hay 7 medias negras y 3 blancas. Se sacan dos a oscuras, sin devolver.', ['Dibujá el árbol.', '¿Qué probabilidad hay de que sean del mismo color?']],
      res: [`<b>a)</b> ${arbol([['N', ['7', '10']], ['B', ['3', '10']]], [[['N', ['6', '9']], ['B', ['3', '9']]], [['N', ['7', '9']], ['B', ['2', '9']]]], [['42', '90'], ['21', '90'], ['21', '90'], ['6', '90']], 'Árbol de dos extracciones con 7 medias negras y 3 blancas')}`, `<b>b)</b> ${m(`${fr(42, 90)} + ${fr(6, 90)} = ${fr(48, 90)} = ${fr(8, 15)}`)}.`],
      si: 'En la segunda etapa usa 9 medias.', no: 'Usar 10 en las dos etapas.' },
    { temas: ['arboles', 'condicional'], q: ['El 60 % de los pedidos de una pizzería son para llevar. De esos, el 5 % sale con un error. De los que se comen ahí, el 2 %.', ['¿Qué probabilidad hay de que un pedido tenga un error?', 'Si un pedido tiene un error, ¿qué probabilidad hay de que sea para llevar?']],
      res: [`<b>a)</b> ${m('0,6 · 0,05 + 0,4 · 0,02 = 0,03 + 0,008 = 0,038')}.`, `<b>b)</b> ${m(`${fr('0,03', '0,038')} ≈ 0,79`)}.`],
      si: 'Suma los dos finales con error.', no: 'Sumar 5 % y 2 %.' },
    { temas: ['test'], q: ['El 4 % de los billetes de una caja son falsos. Una máquina avisa en todos los falsos y, por error, en el 10 % de los verdaderos.', ['Imaginá 1.000 billetes y armá la tabla.', 'Si la máquina avisa, ¿qué probabilidad hay de que el billete sea falso?', 'Explicá por qué da tan poco.']],
      res: [`<b>a)</b> ${doble('Billetes', ['Falsos', 'Buenos'], ['Avisa', 'No avisa'], [[40, 0], [96, 864]])}`, `<b>b)</b> ${m(`${fr(40, 136)} ≈ 0,29`)}.`, '<b>c)</b> Los buenos son muchos más. El 10 % de 960 son 96, más del doble que los 40 falsos.'],
      si: 'Divide por todos los avisos.', no: 'Contestar 100 % porque avisa en todos los falsos.' }
  ]
};
})();

CAPS[14].resumen = {
  tabla: [
    ['Una cosa y la otra', 'Es la celda donde se cruzan la fila y la columna.', 'De 240 socios, 70 son menores y nadan: {[70/240]}.', 'P(A y B) = casos que cumplen las dos ÷ todos los casos', ''],
    ['Una cosa o la otra', 'Sumás los dos totales y restás los que contaste dos veces.', '120 menores y 100 que nadan, con 70 en los dos grupos: {120 + 100 − 70 = 150}.', 'P(A o B) = P(A) + P(B) − P(A y B)', 'Si no pueden pasar a la vez, no hay nada que restar. Se llaman incompatibles.'],
    ['Lo contrario', 'Lo que falta para completar todos los casos.', 'Si llega tarde con 0,35, no llega tarde con {1 − 0,35 = 0,65}.', 'P(no A) = 1 − P(A)', '']
  ],
  condicional: [
    ['Cuando ya sabés algo, cambia el total', 'Te quedás solo con los casos de lo que ya sabés y contás ahí adentro.', 'De 120 menores, 70 nadan: P(nada dado menor) es {[70/120] ≈ 0,58}.', 'P(A dado B) = casos de A y B ÷ casos de B', 'Con probabilidades, P(A y B) ÷ P(B). Al revés no da lo mismo: de los 100 que nadan, 70 son menores, 0,7.']
  ],
  independencia: [
    ['Saberlo no cambia nada', 'Dos cosas son independientes si conocer una deja igual la probabilidad de la otra.', 'Una moneda y un dado: que salga cara no cambia el dado.', 'P(A dado B) = P(A)', 'Hay que comprobarlo con la cuenta.'],
    ['Multiplicar', 'La probabilidad de que pasen las dos es una parte de una parte.', 'Independientes, con 0,7 y 0,6: {0,7 · 0,6 = 0,42}.', 'Siempre: P(A y B) = P(B) · P(A dado B).<br>Si son independientes: P(A y B) = P(A) · P(B).', '']
  ],
  arboles: [
    ['Multiplicar en el camino, sumar los finales', 'Cada rama lleva su probabilidad. A lo largo de un camino se multiplica. Si sirven varios finales, se suman.', 'En el dibujo, dos colores distintos: {[10/42] + [10/42] = [10/21]}.', 'P(camino) = primera rama · segunda rama', 'Las ramas que salen de un punto suman 1. Sin devolver, la segunda etapa tiene un elemento menos.']
  ],
  test: [
    ['Un aviso puede ser falso', 'Imaginás 1.000 casos y contás los avisos verdaderos y los falsos. La pregunta es qué parte de todos los avisos es verdadera.', '90 correos bien marcados y 45 marcados por error: {[90/135] ≈ 0,67}.', 'avisos verdaderos ÷ (avisos verdaderos + avisos falsos)', 'Si lo que se busca es raro, los falsos pueden ser más que los verdaderos.']
  ],
  almenos: [
    ['Al menos uno', 'Lo contrario es "ninguno". Calculás ese solo camino y lo restás de 1.', '5 blancas y 3 negras, dos sin devolver: {1 − [5/8] · [4/7] = [9/14]}.', 'P(al menos uno) = 1 − P(ninguno)', 'Lo contrario de "al menos una negra" no es "al menos una blanca".']
  ]
};
CAPS[14].figs = { arboles: 0 };
