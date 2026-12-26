// Capítulo 9
CAPS[9] = (() => {
const g = v => `${n(v)}°`;
// Inscripto en P y central en O sobre el arco AB, con el arco abajo; a: medida del inscripto
const fInsc = (a, { ri, rc, p0 = 90, central = 1, rot }) => circ({ oArriba: 1, pts: { A: 270 - a, B: 270 + a, P: p0 }, seg: ['PA', 'PB', ...(central ? [['OA', 'eje'], ['OB', 'eje']] : [])], arc: [['P', 'A', 'B', ri, 22, 14], ...(central ? [['O', 'A', 'B', rc, 16, 16, a > 90 ? 1 : 0]] : [])], rot });
// Tangentes desde un punto exterior: O a la izquierda, P a la derecha y la circunferencia de diámetro OP
const fTan = (paso = 3) => { const O = [104, 104], r = 60, P_ = [264, 104], d = 160, M_ = [184, 104], u = r * r / d, h = Math.sqrt(r * r - u * u), T_ = [O[0] + u, O[1] - h], S = [O[0] + u, O[1] + h];
  const l = (a, b, c) => L(a[0], a[1], b[0], b[1], c), q = (a, t, dx, dy) => C(a[0], a[1], 3.6, 'n') + T(a[0] + dx, a[1] + dy, t, 'f'); const w = 9, e = (a, s) => { const v = [(O[0] - a[0]) / r, (O[1] - a[1]) / r], b = [-v[1] * s, v[0] * s]; return `<path class="nada" d="M${a[0] + v[0] * w} ${a[1] + v[1] * w}l${b[0] * w} ${b[1] * w}l${-v[0] * w} ${-v[1] * w}"/>`; };
  return svg(340, 208, C(...O, r, 'nada') + `<circle cx="${M_[0]}" cy="${M_[1]}" r="${d / 2}" class="nada" stroke-dasharray="4 4"/>` + l(O, P_, 'eje') + l(O, T_, '') + l(O, S, '') + l(T_, P_, 'gr') + l(S, P_, 'gr') + e(T_, 1) + e(S, -1) + q(O, 'O', -13, 5) + q(P_, 'P', 14, 5) + q(M_, 'M', 0, 18) + q(T_, 'T', 0, -10) + q(S, 'S', 0, 20), 'Desde P salen dos tangentes a la circunferencia de centro O, en T y en S. Una circunferencia punteada con diámetro OP pasa por T y por S. Los ángulos en T y en S son rectos'); };
return {
  num: 9, titulo: 'Circunferencia: ángulos, puntos notables y tangentes', corto: 'circunferencia',
  mapa: [['inscripto', 'tangente'], ['mismo', 'cuadri'], ['notables', 'trazar']],
  fuera: 'La prueba de que el inscripto es la mitad del central, en sus tres casos (sección 1, páginas 119 y 120), la de que las alturas se cortan en un punto (sección 4.1, página 126) y la del recíproco para cuadriláteros (sección 3, página 123) no están en esta ruta. Si entran, estudialas del libro.',
  previo: 'Este capítulo usa los ángulos de un triángulo y la bisectriz (Matemática 1), y la mediatriz y el teorema de Pitágoras (Matemática 2). El libro recuerda varios de esos temas.',
  pregunta: 'si movés el vértice de un ángulo por el borde de un círculo, sin mover los otros dos puntos, ¿cambia el ángulo?',

  temas: [
    {
      id: 'inscripto', t: 'Ángulo inscripto y central', sec: 'Sección 1', pag: '119 y 120', antes: [],
      meta: 'Calcular uno sabiendo el otro.',
      esencial: [
        ['El central tiene el vértice en el centro.', 'Sus lados son dos radios.'],
        ['El inscripto tiene el vértice en la circunferencia.', 'Sus lados la cortan en otros dos puntos.'],
        ['Los dos abarcan un arco.', 'Es el que queda entre sus lados.'],
        ['Si abarcan el mismo arco, el inscripto mide la mitad.', 'Y el central, el doble.']
      ],
      fig: () => fInsc(55, { ri: '55°', rc: '110°', p0: 105, rot: 'Un ángulo inscripto de 55° y el central de 110° que abarca el mismo arco' }),
      ejemplo: {
        t: 'Un arco es un quinto de la circunferencia. ¿Cuánto mide un inscripto que lo abarca?',
        pasos: [
          ['360° ÷ 5 = 72°', 'El ángulo central de ese arco.'],
          ['72° ÷ 2', 'El inscripto mide la mitad.'],
          ['36°', 'Sirve para cualquier vértice que esté en el resto de la circunferencia.']
        ]
      },
      cuidado: 'Antes de usar la mitad o el doble, mirá que los dos ángulos abarquen el mismo arco.',
      videos: [['mitad-del-central', 'El ángulo del borde y el del centro']],
      ej: [
        {
          tipo: 'num', ini: [65, 0], rnd: () => [azar(20, 85), azar(0, 1)],
          make: (a, w) => ({
            q: (w ? `El inscripto en P mide ${g(a)}. ¿Cuántos grados mide el central AOB?` : `El central AOB mide ${g(2 * a)}. ¿Cuántos grados mide el inscripto en P?`) + fInsc(a, { ri: w ? g(a) : '?', rc: w ? '?' : g(2 * a), p0: 80, rot: 'Un ángulo inscripto y el central del mismo arco' }), r: w ? 2 * a : a,
            pistas: ['¿Abarcan el mismo arco?', w ? 'El central mide el doble.' : 'El inscripto mide la mitad.'],
            err: [w ? [a / 2, 'El más grande es el central.'] : [4 * a, 'El más grande es el central.'], [w ? a : 2 * a, 'No son iguales: tienen el vértice en lugares distintos.']],
            por: w ? m(`2 · ${g(a)} = ${g(2 * a)}`) : m(`${g(2 * a)} ÷ 2 = ${g(a)}`)
          })
        },
        {
          tipo: 'num', ini: [9], rnd: () => [elegir(4, 5, 6, 8, 9, 10, 12, 15, 18, 20)],
          make: k => ({
            q: `${k} puntos parten una circunferencia en arcos iguales. ¿Cuántos grados mide un inscripto que abarca uno de esos arcos?`, r: 180 / k,
            pistas: ['¿Cuánto mide el central de un arco?', m(`360° ÷ ${k} = ${g(360 / k)}`)],
            err: [[360 / k, 'Ese es el central.'], [720 / k, 'El inscripto es la mitad, no el doble.']],
            por: m(`${g(360 / k)} ÷ 2 = ${g(180 / k)}`)
          })
        },
        {
          tipo: 'num', ini: [28], rnd: () => [azar(15, 60)],
          make: a => ({
            q: `OP y OB son radios, y P, O y A están alineados. El ángulo en P mide ${g(a)}. ¿Cuántos grados mide el ángulo POB?` + circ({ pts: { A: 270, P: 90, B: 270 + 2 * a }, seg: ['PA', 'PB', 'OB'], arc: [['P', 'A', 'B', g(a), 26, 14], ['O', 'P', 'B', '?', 14, 12]], rot: 'El lado PA pasa por el centro O. El triángulo OPB tiene dos lados que son radios' }), r: 180 - 2 * a,
            pistas: ['¿Qué clase de triángulo es OPB?', `El ángulo en B también mide ${g(a)}.`],
            err: [[2 * a, 'Ese es el ángulo AOB, el central.'], [180 - a, 'Falta restar el ángulo en B.']],
            por: m(`180° − ${g(a)} − ${g(a)} = ${g(180 - 2 * a)}`)
          })
        },
        {
          tipo: 'num', ini: [110], rnd: () => [azar(95, 160)],
          make: a => ({
            q: `El inscripto en P mide ${g(a)} y abarca el arco grande. ¿Cuántos grados mide el ángulo AOB del lado de P, el menor?` + circ({ pts: { A: 90 + (180 - a), B: 90 - (180 - a), P: 80 }, seg: ['PA', 'PB', ['OA', 'eje'], ['OB', 'eje']], arc: [['O', 'A', 'B', '?', 18, 12]], rot: 'Un inscripto obtuso: su arco es mayor que media circunferencia' }), r: 360 - 2 * a,
            pistas: ['¿Cuánto mide el central del arco grande?', `Mide ${g(2 * a)}. Con el menor completan una vuelta.`],
            err: [[2 * a, 'Ese es el del arco grande. El menor completa la vuelta.'], [180 - a, 'Falta duplicar.'], [a / 2, 'El central es el doble, no la mitad.']],
            por: m(`360° − ${g(2 * a)} = ${g(360 - 2 * a)}`)
          })
        },
        {
          tipo: 'txt', q: 'El vértice de un ángulo está adentro del círculo, pero no es el centro. ¿Sirve la regla de la mitad?',
          modelo: 'No. La regla vale si el vértice está sobre la circunferencia. Si está adentro, el ángulo es más abierto que un inscripto del mismo arco, así que mide más que la mitad del central.',
          mirar: ['Dice que no sirve.', 'Dice que el vértice tiene que estar en la circunferencia.']
        }
      ]
    },
    {
      id: 'tangente', t: 'Recta tangente', sec: 'Sección 5', pag: '127 a 131', antes: [],
      meta: 'Reconocer una tangente y usar el ángulo recto que forma con el radio.',
      esencial: [
        ['Una tangente toca la circunferencia en un solo punto.', ''],
        ['Es perpendicular al radio en ese punto.', 'Por cada punto de la circunferencia pasa una sola.'],
        ['La distancia del centro a la tangente es el radio.', 'Si la recta pasa más cerca, corta en dos puntos. Si pasa más lejos, no la toca.'],
        ['El ángulo recto permite usar Pitágoras.', 'El radio y el segmento de tangente son los catetos.']
      ],
      fig: () => circ({ pts: { T: 90, P: [1.55, 1] }, seg: ['OT', 'OP', 'TP'], r: 68, arriba: 30, abajo: 12, extra: (q, cx, cy, r) => L(60, cy - r, 320, cy - r) + recto(cx, cy - r, 9, 1, 1), rot: 'La recta tangente en T es perpendicular al radio OT. El triángulo OTP es rectángulo en T' }),
      ejemplo: {
        t: 'Un punto P está a 17 cm del centro de una circunferencia de 8 cm de radio. ¿Cuánto mide el segmento de tangente PT?',
        pasos: [
          ['OT = 8 cm, OP = 17 cm', 'El radio y la distancia al centro.'],
          ['Ángulo recto en T', 'La tangente es perpendicular al radio.'],
          ['PT<sup>2</sup> = 17<sup>2</sup> − 8<sup>2</sup>', 'Pitágoras: OP es la hipotenusa.'],
          ['289 − 64 = 225', 'Cuentas.'],
          ['PT = 15 cm', 'La raíz de 225.']
        ]
      },
      cuidado: 'La hipotenusa es OP, no el segmento de tangente. El ángulo recto está en T.',
      videos: [['de-dos-cortes-a-uno', 'De dos cortes a uno']],
      ej: [
        {
          tipo: 'op', ini: [6, 9], rnd: () => { const r = azar(3, 15); return [r, r + elegir(-2, 0, 2)]; },
          make: (r, d) => ({
            q: `Una circunferencia tiene ${r} cm de radio. Una recta pasa a ${d} cm del centro. ¿En cuántos puntos la corta?`, ok: d < r ? 0 : d === r ? 1 : 2, ops: ['En dos', 'En uno', 'En ninguno'],
            pistas: ['Compará la distancia con el radio.', '¿El punto de la recta más cercano al centro está adentro, afuera o en el borde?'],
            err: [[0, d === r ? 'El punto más cercano está justo en el borde.' : 'El punto más cercano ya está afuera.'], [1, 'Eso pasa solo si la distancia es igual al radio.'], [2, d === r ? 'El punto más cercano está justo en el borde: ahí la toca.' : 'El punto más cercano está adentro.']].filter(e => e[0] !== (d < r ? 0 : d === r ? 1 : 2)),
            por: d < r ? `${d} es menor que ${r}: la recta entra.` : d === r ? 'La distancia es igual al radio: es tangente.' : `${d} es mayor que ${r}: la recta queda afuera.`
          })
        },
        {
          tipo: 'num', ini: [20, 25], rnd: () => { const [a, , c] = elegir([3, 4, 5], [4, 3, 5], [8, 15, 17], [15, 8, 17], [20, 21, 29], [7, 24, 25], [24, 7, 25]), k = elegir(2, 3); return [a * k, c * k]; },
          make: (r, d) => { const t = Math.sqrt(d * d - r * r); return {
            q: `Desde un punto a ${d} cm del centro se traza una tangente a una circunferencia de ${r} cm de radio. ¿Cuántos cm hay hasta el punto de tangencia?`, r: t,
            pistas: ['Dibujá el radio hasta el punto de tangencia. ¿Qué ángulo forma?', m(`${d}<sup>2</sup> − ${r}<sup>2</sup> = ${n(d * d - r * r)}`)],
            err: [[d - r, 'Eso es lo que hay hasta la circunferencia yendo hacia el centro.'], [t * t, 'Falta la raíz cuadrada.']].filter(e => e[0] !== t),
            por: `${m(`${raiz(n(d * d - r * r))} = ${n(t)}`)}.` }; }
        },
        {
          tipo: 'num', ini: [38], rnd: () => [azar(15, 75)],
          make: a => ({
            q: `PT es tangente en T. El ángulo en P mide ${g(a)}. ¿Cuántos grados mide el ángulo TOP?`, r: 90 - a,
            pistas: ['¿Cuánto mide el ángulo en T?', `En un triángulo los ángulos suman 180°: ${m(`180° − 90° − ${g(a)}`)}.`],
            err: [[180 - a, 'Falta restar el ángulo recto en T.'], [2 * a, 'Acá no hay un inscripto: usá el triángulo OTP.']].filter(e => e[0] !== 90 - a),
            por: m(`180° − 90° − ${g(a)} = ${g(90 - a)}`)
          })
        },
        {
          tipo: 'op', ini: [2, 7], rnd: () => { let a, b; do { a = azar(1, 9); b = azar(1, 9); } while (a === b || mcd(a, b) > 1); return [a, b]; },
          make: (a, b) => ({
            q: `Una circunferencia tiene centro en el origen y pasa por ${m(par(a, b))}. ¿Qué pendiente tiene la tangente en ese punto?`, ok: 1, ops: [m(simple(b, a)), m('−' + simple(a, b)), m('−' + simple(b, a))],
            pistas: ['¿Qué pendiente tiene el radio?', `El radio tiene pendiente ${m(simple(b, a))}. ¿Cuál es la de una perpendicular?`],
            err: [[0, 'Esa es la del radio.'], [2, 'Además de cambiar el signo hay que invertir la fracción.']],
            por: `El producto de las dos pendientes tiene que ser −1.`
          })
        },
        {
          tipo: 'txt', q: 'Alguien dibuja una recta que "parece" tangente. ¿Cómo comprobás si lo es, sin confiar en el dibujo?',
          modelo: 'Mido la distancia del centro a la recta, por la perpendicular, y la comparo con el radio. Es tangente solo si son iguales. También sirve ver si el ángulo con el radio en el punto de contacto es exactamente recto.',
          mirar: ['Compara la distancia con el radio, o usa el ángulo recto.', 'Dice que mirar no alcanza.']
        }
      ]
    },
    {
      id: 'mismo', t: 'Mismo arco, mismo ángulo', sec: 'Sección 2', pag: '121 y 122', antes: ['inscripto'],
      meta: 'Comparar ángulos sin calcular el central y reconocer ángulos rectos.',
      esencial: [
        ['Los inscriptos que abarcan el mismo arco son iguales.', 'Todos son la mitad del mismo central.'],
        ['El que abarca un diámetro es recto.', 'El central mide 180° y la mitad es 90°.'],
        ['También vale al revés.', 'Si un inscripto es recto, sus lados llegan a los extremos de un diámetro.'],
        ['Mirando desde adentro, el ángulo es más abierto.', 'Y desde afuera, del mismo lado, más cerrado.']
      ],
      fig: () => circ({ pts: { A: 200, B: 0 + 20 - 40, P: 60, Q: 125 }, seg: ['PA', 'PB', ['QA', 'gr'], ['QB', 'gr']], sinO: 1, arc: [['P', 'A', 'B', '70°', 20, 15], ['Q', 'A', 'B', '70°', 20, 15]], rot: 'Dos ángulos inscriptos, en P y en Q, que abarcan el mismo arco AB y miden lo mismo' }),
      ejemplo: {
        t: 'AB es un diámetro de 26 cm y P está en la circunferencia, con AP = 10 cm. ¿Cuánto mide PB?',
        pasos: [
          ['El ángulo en P es recto', 'Abarca un diámetro.'],
          ['AB es la hipotenusa', 'Está enfrente del ángulo recto.'],
          ['26<sup>2</sup> − 10<sup>2</sup> = 576', 'Pitágoras: 676 − 100.'],
          ['PB = 24 cm', 'La raíz de 576.']
        ]
      },
      cuidado: 'Dos inscriptos con los mismos extremos pueden abarcar arcos distintos. Si los vértices están a distintos lados de la cuerda, no son iguales: suman 180°.',
      videos: [['desde-la-tribuna', 'Desde qué lugar se ve igual'], ['esquina-de-una-hoja', 'Una hoja que dibuja un círculo']],
      ej: [
        {
          tipo: 'num', ini: [47], rnd: () => [azar(25, 80)],
          make: a => ({
            q: `El ángulo en P mide ${g(a)}. ¿Cuántos grados mide el de Q?` + circ({ pts: { A: 270 - a, B: 270 + a, P: 65, Q: 115 }, seg: ['PA', 'PB', 'QA', 'QB'], sinO: 1, arc: [['P', 'A', 'B', g(a), 24, 15], ['Q', 'A', 'B', '?', 20, 12]], rot: 'P y Q están en la circunferencia, del mismo lado de A y B' }), r: a,
            pistas: ['¿Qué arco abarca cada uno?', 'Los dos son la mitad del mismo central.'],
            err: [[2 * a, 'Ese sería el central.'], [180 - a, 'Eso vale si están a distintos lados de la cuerda.']],
            por: 'Abarcan el mismo arco.'
          })
        },
        {
          tipo: 'num', ini: [26], rnd: () => [azar(12, 78)],
          make: a => ({
            q: `AB es un diámetro. El ángulo en A mide ${g(a)}. ¿Cuántos grados mide el de B?` + circ({ pts: { A: 180, B: 0, P: 2 * a }, seg: ['AB', 'PA', 'PB'], arc: [['A', 'B', 'P', g(a), 30, 16]], rot: 'Un triángulo inscripto con un lado que es diámetro' }), r: 90 - a,
            pistas: ['¿Cuánto mide el ángulo en P?', `Es recto. Los otros dos suman 90°.`],
            err: [[180 - a, 'Falta restar el ángulo recto en P.'], [a, 'Serían iguales solo si P estuviera a la misma distancia de A y de B.']].filter(e => e[0] !== 90 - a),
            por: m(`90° − ${g(a)} = ${g(90 - a)}`)
          })
        },
        {
          tipo: 'num', ini: [12, 35], rnd: () => { const [a, b] = elegir([3, 4], [4, 3], [5, 12], [12, 5], [7, 24], [8, 15], [15, 8], [20, 21]), k = elegir(1, 2, 4); return [a * k, b * k]; },
          make: (a, b) => ({
            q: `Un triángulo inscripto tiene un ángulo recto, y los lados que lo forman miden ${a} cm y ${b} cm. ¿Cuántos cm mide el radio?`, r: Math.hypot(a, b) / 2,
            pistas: ['Si el inscripto es recto, ¿qué es el lado de enfrente?', `Es un diámetro. Mide ${m(`${raiz(n(a * a + b * b))} = ${Math.hypot(a, b)}`)}.`],
            err: [[Math.hypot(a, b), 'Ese es el diámetro.'], [(a + b) / 2, 'Hay que usar Pitágoras para la hipotenusa.']],
            por: m(`${Math.hypot(a, b)} ÷ 2 = ${n(Math.hypot(a, b) / 2)}`)
          })
        },
        {
          tipo: 'op', ini: [52, 1], rnd: () => [azar(30, 80), azar(0, 2)],
          make: (a, w) => ({
            q: `Desde la circunferencia, el segmento AB se ve con ${g(a)}. ¿Con qué ángulo se ve desde un punto ${['de adentro', 'más alejado, afuera', 'en otro lugar de la circunferencia'][w]}, del mismo lado de AB?`, ok: [2, 1, 0][w], ops: [`Con ${g(a)}`, `Con menos de ${g(a)}`, `Con más de ${g(a)}`],
            pistas: ['Imaginá que te acercás a AB. ¿El ángulo se abre o se cierra?', '¿El punto está en la circunferencia, más cerca o más lejos?'],
            err: [[0, 'Es igual solo desde la circunferencia.'], [1, w === 0 ? 'Más cerca se ve más abierto.' : 'En la circunferencia el arco abarcado es el mismo.'], [2, w === 1 ? 'Desde más lejos se ve más cerrado.' : 'En la circunferencia el arco abarcado es el mismo.']].filter(e => e[0] !== [2, 1, 0][w]),
            por: ['Desde adentro el ángulo es más abierto.', 'Desde afuera es más cerrado.', 'Abarca el mismo arco.'][w]
          })
        },
        {
          tipo: 'txt', q: 'Un carpintero quiere encontrar el centro de una tapa redonda y solo tiene una hoja de papel rectangular y un lápiz. ¿Qué puede hacer?',
          modelo: 'Apoya una esquina de la hoja en el borde. Donde los lados cortan el borde están los extremos de un diámetro, y los une. Repite con la esquina en otro lugar. Los dos diámetros se cortan en el centro.',
          mirar: ['Usa que el ángulo recto abarca un diámetro.', 'Hace falta repetirlo: dos diámetros.']
        }
      ]
    },
    {
      id: 'cuadri', t: 'Cuadriláteros inscriptos', sec: 'Sección 3', pag: '123 y 124', antes: ['inscripto'],
      meta: 'Usar que los ángulos opuestos suman 180°.',
      esencial: [
        ['Está inscripto si sus cuatro vértices están en una circunferencia.', 'No todo cuadrilátero se puede inscribir.'],
        ['Los ángulos opuestos suman 180°.', 'Abarcan los dos arcos que completan la vuelta, y miden la mitad: 360° ÷ 2.'],
        ['También sirve para decidir.', 'Si los opuestos suman 180°, se puede inscribir. El libro lo admite.']
      ],
      fig: () => circ({ pts: { A: 160, B: 250, C: 340, D: 60 }, seg: ['AB', 'BC', 'CD', 'DA'], sinO: 1, arc: [['A', 'B', 'D', '85°', 18, 14], ['C', 'D', 'B', '95°', 18, 14]], rot: 'Un cuadrilátero inscripto con dos ángulos opuestos de 85° y 95°' }),
      ejemplo: {
        t: 'En un cuadrilátero inscripto ABCD, el ángulo A mide 62° y el B, 104°. ¿Cuánto miden los otros?',
        pasos: [
          ['A y C son opuestos', 'Están enfrentados. B y D, también.'],
          ['C = 180° − 62° = 118°', 'Los opuestos suman 180°.'],
          ['D = 180° − 104° = 76°', 'Lo mismo con B y D.'],
          ['62 + 104 + 118 + 76 = 360', 'Control: los cuatro suman 360°.']
        ]
      },
      cuidado: 'Suman 180° los que están enfrente, no los que están al lado.',
      videos: [['los-enfrentados', 'Los que están enfrentados']],
      ej: [
        {
          tipo: 'num', ini: [83, 112], rnd: () => { let a, b; do { a = azar(50, 130); b = azar(50, 130); } while (a + b === 180 || a === b || a === 90 || b === 90); return [a, b]; },
          make: (a, b) => ({
            q: `ABCD está inscripto en una circunferencia. A mide ${g(a)} y B, ${g(b)}. ¿Cuántos grados miden C y D?`, r: [180 - a, 180 - b], rot: ['C', 'D'],
            pistas: ['¿Cuál es el opuesto de A?', 'A y C suman 180°. B y D, también.'],
            err: [[[180 - b, 180 - a], 'Están cambiados: A es opuesto a C.'], [[a, b], 'Los opuestos suman 180°, no son iguales.']],
            por: `${m(`180° − ${g(a)} = ${g(180 - a)}`)} y ${m(`180° − ${g(b)} = ${g(180 - b)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [1], rnd: () => [azar(0, 3)],
          make: w => { const l = [['70°, 95°, 110° y 85°', 0, '70 + 110 y 95 + 85 dan 180.'], ['80°, 100°, 60° y 120°', 1, '80 + 60 no da 180.'], ['130°, 50°, 130° y 50°', 1, '130 + 130 no da 180.'], ['115°, 115°, 65° y 65°', 0, '115 + 65 da 180, en los dos pares.']][w]; return {
            q: `Los ángulos de un cuadrilátero, en orden, son ${l[0]}. ¿Se puede inscribir en una circunferencia?`, ok: l[1], ops: ['Sí', 'No', 'Depende de los lados'],
            pistas: ['¿Cuáles son los opuestos?', 'El primero con el tercero y el segundo con el cuarto.'],
            err: [l[1] ? [0, 'Los opuestos no suman 180°.'] : [1, 'Los opuestos suman 180°.'], [2, 'Con los ángulos alcanza para decidir.']], por: l[2] }; }
        },
        {
          tipo: 'num', ini: [4], rnd: () => [elegir(2, 4, 5, 8, 9)],
          make: k => ({
            q: `En un cuadrilátero inscripto, un ángulo es ${{ 2: 'el doble', 4: 'el cuádruple', 5: 'el quíntuple' }[k] || k + ' veces'} ${k > 5 ? '' : 'de '}su opuesto. ¿Cuántos grados mide el menor de los dos?`.replace(/(\d) veces +su/, '$1 veces su'), r: 180 / (k + 1),
            pistas: ['¿Cuánto suman?', `Si el menor es ${x}, ${m(`${x} + ${k}${x} = 180°`)}.`],
            err: [[180 / k, `Entre los dos son ${k + 1} veces el menor.`], [180 - 180 / (k + 1), 'Ese es el mayor.'], [360 / (k + 1), 'Los opuestos suman 180°, no 360°.']],
            por: m(`180° ÷ ${k + 1} = ${g(180 / (k + 1))}`)
          })
        },
        {
          tipo: 'num', ini: [34, 41], rnd: () => { const a = azar(20, 60); return [a, azar(20, 110 - a)]; },
          make: (a, b) => ({
            q: `ABCD está inscripto. La diagonal AC parte al ángulo A en dos: ${g(a)} y ${g(b)}. ¿Cuántos grados mide el ángulo C?`, r: 180 - a - b,
            pistas: ['¿Cuánto mide el ángulo A entero?', `Mide ${g(a + b)}.`],
            err: [[a + b, 'Ese es el ángulo A. El opuesto completa 180°.'], [360 - a - b, 'Los opuestos suman 180°.']].filter(e => e[0] !== 180 - a - b),
            por: m(`180° − ${g(a + b)} = ${g(180 - a - b)}`)
          })
        },
        {
          tipo: 'txt', q: '¿Por qué todo rectángulo se puede inscribir en una circunferencia? ¿Dónde está el centro?',
          modelo: 'Sus ángulos son rectos, así que los opuestos suman 180°. El centro está donde se cortan las diagonales, que miden lo mismo y se cortan en su punto medio. Cada diagonal es un diámetro.',
          mirar: ['Usa que 90° + 90° = 180°.', 'Dice que el centro es el cruce de las diagonales.']
        }
      ]
    },
    {
      id: 'notables', t: 'Puntos notables del triángulo', sec: 'Sección 4', pag: '124 a 126', antes: ['mismo'],
      meta: 'Saber qué punto sirve para cada cosa.',
      esencial: [
        ['Las tres mediatrices se cortan en el circuncentro.', 'Está a la misma distancia de los tres vértices. Es el centro de la circunferencia que pasa por ellos.'],
        ['Las tres bisectrices se cortan en el incentro.', 'Está a la misma distancia de los tres lados. Es el centro de la circunferencia que los toca.'],
        ['Las tres alturas se cortan en el ortocentro.', 'A veces hay que prolongarlas.'],
        ['El incentro siempre está adentro.', 'Los otros dos quedan afuera si el triángulo es obtusángulo.']
      ],
      fig: () => { const A_ = [30, 128], B_ = [150, 128], C_ = [66, 26], K = 180, dib = (s, t, dx) => { const tr = [A_, B_, C_].map(([a, b]) => [a + dx, b]); return P(tr, 'cl') + s + T(dx + 90, 172, t, 'f'); }; const d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), a = d(B_, C_), b = d(A_, C_), c = d(A_, B_), s = a + b + c, I = [(a * A_[0] + b * B_[0] + c * C_[0]) / s, (a * A_[1] + b * B_[1] + c * C_[1]) / s], ri = 128 - I[1]; const D = 2 * (A_[0] * (B_[1] - C_[1]) + B_[0] * (C_[1] - A_[1]) + C_[0] * (A_[1] - B_[1])), q2 = v => v[0] ** 2 + v[1] ** 2, U = [(q2(A_) * (B_[1] - C_[1]) + q2(B_) * (C_[1] - A_[1]) + q2(C_) * (A_[1] - B_[1])) / D, (q2(A_) * (C_[0] - B_[0]) + q2(B_) * (A_[0] - C_[0]) + q2(C_) * (B_[0] - A_[0])) / D], R0 = d(U, A_); return svg(340, 180, dib(C(...U, R0, 'nada gr') + [A_, B_, C_].map(v => L(...U, ...v, 'eje')).join('') + C(...U, 4, 'n'), 'circuncentro', 0) + dib(C(I[0] + 170, I[1], ri, 'nada gr') + [A_, B_, C_].map(v => L(I[0] + 170, I[1], v[0] + 170, v[1], 'eje')).join('') + C(I[0] + 170, I[1], 4, 'n'), 'incentro', 170), 'El mismo triángulo dos veces: con la circunferencia que pasa por sus vértices y con la que toca sus lados') + mover('circuncentro', 'Mover el triángulo'); },
      ejemplo: {
        t: 'Tres amigos viven en los vértices de un triángulo y quieren juntarse a la misma distancia de las tres casas. ¿Dónde?',
        pasos: [
          ['Misma distancia a tres puntos', 'Son los vértices, no los lados.'],
          ['Mediatrices', 'Reúnen los puntos a igual distancia de dos vértices.'],
          ['Alcanza con trazar dos', 'La tercera pasa por el mismo punto.'],
          ['El circuncentro', 'Si el triángulo es obtusángulo, queda afuera.']
        ]
      },
      cuidado: 'Mediatriz y bisectriz no son lo mismo. La mediatriz corta un lado por la mitad; la bisectriz, un ángulo.',
      videos: [['tres-alturas', '¿Por qué se cortan las tres?']],
      ej: [
        {
          tipo: 'op', ini: [1], rnd: () => [azar(0, 3)],
          make: w => { const l = [['una fuente a la misma distancia de tres faroles', 0, 'Los faroles son los vértices.'], ['un farol a la misma distancia de los tres bordes de una plaza triangular', 1, 'Los bordes son los lados.'], ['el centro del círculo más grande que se puede recortar de una chapa triangular', 1, 'Ese círculo toca los tres lados.'], ['el centro de una rueda que pasa por tres marcas', 0, 'Las marcas son los vértices.']][w]; return {
            q: `Hay que ubicar ${l[0]}. ¿Qué punto sirve?`, ok: l[1], ops: ['El circuncentro', 'El incentro', 'El ortocentro'],
            pistas: ['¿Se piden distancias a los vértices o a los lados?', l[2]],
            err: [l[1] ? [0, 'Ese está a la misma distancia de los vértices.'] : [1, 'Ese está a la misma distancia de los lados.'], [2, 'Ahí se cortan las alturas: no da distancias iguales.']], por: l[2] }; }
        },
        {
          tipo: 'num', ini: [56, 72], rnd: () => { const a = 2 * azar(15, 45), b = 2 * azar(15, 45); return [a, b]; },
          make: (a, b) => ({
            q: `I es el incentro de ABC. El ángulo A mide ${g(a)} y el B, ${g(b)}. ¿Cuántos grados mide el ángulo AIB?`, r: 180 - (a + b) / 2,
            pistas: ['IA e IB parten los ángulos por la mitad.', `En el triángulo AIB hay ángulos de ${g(a / 2)} y ${g(b / 2)}.`],
            err: [[180 - a - b, 'Ese es el ángulo C.'], [(a + b) / 2, 'Falta restarlo de 180°.']].filter(e => e[0] !== 180 - (a + b) / 2),
            por: m(`180° − ${g(a / 2)} − ${g(b / 2)} = ${g(180 - (a + b) / 2)}`)
          })
        },
        {
          tipo: 'op', ini: [25, 40], rnd: () => { const w = azar(0, 1); return w ? [azar(20, 40), azar(20, 45)] : [azar(50, 80), azar(45, 85)]; },
          make: (a, b) => { const o = a + b < 90; return {
            q: `Dos ángulos de un triángulo miden ${g(a)} y ${g(b)}. ¿Dónde está el ortocentro?`, ok: o ? 1 : 0, ops: ['Adentro', 'Afuera', 'En un vértice'],
            pistas: ['¿Cuánto mide el tercer ángulo?', `Mide ${g(180 - a - b)}: el triángulo es ${o ? 'obtusángulo' : 'acutángulo'}.`],
            err: [o ? [0, `El tercer ángulo es obtuso, de ${g(180 - a - b)}.`] : [1, `Los tres ángulos son agudos.`], [2, 'Eso pasa en los triángulos rectángulos.']],
            por: o ? 'En un obtusángulo queda afuera.' : 'En un acutángulo queda adentro.' }; }
        },
        {
          tipo: 'num', ini: [16, 30], rnd: () => { const [a, b] = elegir([3, 4], [5, 12], [8, 15], [7, 24], [20, 21]), k = elegir(2, 4); return [a * k, b * k]; },
          make: (a, b) => ({
            q: `Los catetos de un triángulo rectángulo miden ${a} cm y ${b} cm. ¿A cuántos cm de cada vértice está el circuncentro?`, r: Math.hypot(a, b) / 2,
            pistas: ['El triángulo está inscripto y tiene un ángulo recto. ¿Qué es la hipotenusa?', `La hipotenusa mide ${Math.hypot(a, b)} y es un diámetro.`],
            err: [[Math.hypot(a, b), 'Esa es la hipotenusa: el circuncentro está en su punto medio.']],
            por: `Está en el medio de la hipotenusa: ${m(`${Math.hypot(a, b)} ÷ 2 = ${n(Math.hypot(a, b) / 2)}`)}.`
          })
        },
        {
          tipo: 'txt', q: '¿Por qué alcanza con trazar dos mediatrices para encontrar el circuncentro?',
          modelo: 'El punto donde se cortan las de AB y BC está a la misma distancia de A y de B, y también de B y de C. Entonces está a la misma distancia de A y de C, y por eso la tercera mediatriz pasa por ahí.',
          mirar: ['Usa que las distancias a A, B y C son iguales.', 'Concluye que la tercera pasa por ese punto.']
        }
      ]
    },
    conMat({
      id: 'trazar', t: 'Trazar tangentes con regla y compás', sec: 'Sección 5.2', pag: '130', antes: ['mismo'],
      meta: 'Dibujar la tangente por un punto y las dos tangentes desde afuera.',
      esencial: [
        ['La tangente es perpendicular al radio en el punto donde toca.', 'Por un punto T de la circunferencia, se traza la perpendicular a OT.'],
        ['Desde un punto exterior P salen dos tangentes.', 'Tocan en T y en S.'],
        ['T y S están en la circunferencia de diámetro OP.', 'Desde ahí, el diámetro se ve con un ángulo recto.'],
        ['Los dos tramos miden lo mismo: PT = PS.', 'Se calculan con Pitágoras: {PT^2 = OP^2 − OT^2}.']
      ],
      fig: () => fTan(),
      ejemplo: {
        t: 'Una circunferencia tiene radio 6 cm y P está a 10 cm del centro. Trazar las tangentes y medir PT',
        pasos: [
          ['M, punto medio de OP', 'Se encuentra con la mediatriz de OP.'],
          ['Centro M, radio MO', 'La circunferencia pasa por O y por P. Corta a la otra en T y en S.'],
          ['Rectas PT y PS', 'Son las tangentes: los ángulos en T y en S son rectos.'],
          ['{PT^2 = 10^2 − 6^2 = 64}', 'OP es la hipotenusa del triángulo OTP.'],
          ['{PT = 8} cm', 'Y PS mide lo mismo.']
        ]
      },
      cuidado: 'Apoyar la regla hasta que "parezca que toca" no alcanza. El ángulo recto con el radio asegura que toca en un solo punto.',
      videos: [['justo-donde-toca', 'Justo donde toca']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 2)],
          make: w => ({
            q: ['Para trazar la tangente en un punto T de la circunferencia, ¿qué recta hay que dibujar?', 'Para trazar las tangentes desde un punto exterior P, ¿qué se busca primero?', 'La circunferencia auxiliar pasa por O y por P. ¿Dónde está su centro?'][w], ok: [1, 0, 2][w],
            ops: [['La que pasa por T y por O', 'La perpendicular a OT que pasa por T', 'La mediatriz de OT'], ['El punto medio de OP', 'El punto de la circunferencia más cercano a P', 'La perpendicular a OP por O'], ['En P', 'En T', 'En el punto medio de OP']][w],
            pistas: [['¿Qué ángulo forma la tangente con el radio?', 'En T tiene que haber un ángulo recto.'], ['Hace falta una circunferencia de diámetro OP.', '¿Dónde está el centro de esa circunferencia?'], ['OP es un diámetro.', 'El centro está a la misma distancia de los dos extremos.']][w],
            err: [[[0, 'Esa contiene al radio: corta la circunferencia en dos puntos.'], [2, 'Esa pasa por la mitad del radio, no por T.']], [[1, 'Desde ese punto no se ve un ángulo recto con el radio y P.'], [2, 'Con esa recta no se encuentran los puntos donde toca.']], [[0, 'Entonces no pasaría por P.'], [1, 'T es uno de los puntos que se buscan.']]][w],
            por: ['La tangente es perpendicular al radio.', 'Con el punto medio se traza la circunferencia de diámetro OP.', 'El centro es el punto medio de un diámetro.'][w]
          })
        },
        {
          tipo: 'num', ini: [8, 17], rnd: () => elegir([8, 17], [7, 25], [9, 15], [12, 20], [9, 41], [12, 13], [20, 29], [15, 25]),
          make: (r_, d) => { const t = Math.sqrt(d * d - r_ * r_); return {
            q: `Una circunferencia tiene radio ${r_} cm y P está a ${d} cm del centro. ¿Cuánto mide el tramo de tangente PT?`, r: t, u: 'cm',
            pistas: ['¿Dónde está el ángulo recto del triángulo OTP?', `La hipotenusa es OP: {PT^2 = ${d}^2 − ${r_}^2}.`],
            err: errs(t, [d - r_, 'Esa es la distancia de P a la circunferencia, sobre la recta OP.'], [d * d - r_ * r_, 'Falta la raíz.'], [redondear(Math.sqrt(d * d + r_ * r_), 2), 'OP es la hipotenusa: se resta.']),
            por: `{${d * d} − ${r_ * r_} = ${t * t}}, y su raíz es ${t}.` }; }
        },
        {
          tipo: 'num', ini: [35], rnd: () => [azar(15, 75)],
          make: a => ({
            q: `PT es tangente a la circunferencia de centro O. El ángulo OPT mide ${a}°. ¿Cuánto mide el ángulo TOP?`, r: 90 - a, u: '°',
            pistas: ['¿Cuánto mide el ángulo en T?', `{180 − 90 − ${a}}`],
            err: errs(90 - a, [180 - a, 'Falta restar el ángulo recto en T.'], [a, 'El triángulo OTP tiene un ángulo recto en T: los otros dos suman 90°.'], [2 * a, 'No es un inscripto y su central.']),
            por: `En T hay 90°: {90 − ${a} = ${90 - a}}`
          })
        },
        {
          tipo: 'num', ini: [50], rnd: () => [2 * azar(12, 60)],
          make: a => ({
            q: `Las dos tangentes desde P forman un ángulo TPS de ${a}°. ¿Cuánto mide el ángulo central TOS?`, r: 180 - a, u: '°',
            pistas: ['OTPS es un cuadrilátero. ¿Cuánto suman sus ángulos?', 'En T y en S hay ángulos rectos.'],
            err: errs(180 - a, [2 * a, 'TPS no está inscripto: P está afuera.'], [360 - a, 'Faltan restar los dos ángulos rectos.'], [90 - a / 2, 'Esa es la mitad: el ángulo TOP.']),
            por: `{360 − 90 − 90 − ${a} = ${180 - a}}`
          })
        },
        {
          tipo: 'txt', q: '¿Por qué los puntos donde la circunferencia de diámetro OP corta a la otra dan rectas tangentes, y no solo parecidas?',
          modelo: 'Porque desde cualquier punto de esa circunferencia, el diámetro OP se ve con un ángulo de 90°. Entonces el ángulo OTP es recto y la recta PT es perpendicular al radio OT en T. Una recta perpendicular al radio en ese punto toca la circunferencia solo ahí.',
          mirar: ['Usa que OP es un diámetro.', 'Dice que la recta es perpendicular al radio.']
        }
      ]
    })
  ],

  diag: [
    { t: 'inscripto', q: 'Un ángulo central mide 96°. ¿Cuánto mide un inscripto que abarca el mismo arco?', ok: 1, ops: ['96°', '48°', '192°'], err: { 0: 'El vértice está en otro lugar: no son iguales.', 2: 'El mayor es el central.' } },
    { t: 'inscripto', q: '¿Dónde está el vértice de un ángulo inscripto?', ok: 2, ops: ['En el centro', 'En cualquier punto de adentro', 'Sobre la circunferencia'], err: { 0: 'Ese es el central.', 1: 'Tiene que estar justo en el borde.' } },
    { t: 'tangente', q: '¿Qué ángulo forma una tangente con el radio en el punto de contacto?', ok: 0, ops: ['90°', '45°', 'Depende del punto'], err: { 1: 'Es siempre recto.', 2: 'En todos los puntos es el mismo.' } },
    { t: 'tangente', q: 'El radio es 7 cm y una recta pasa a 5 cm del centro. ¿Es tangente?', ok: 1, ops: ['Sí', 'No, corta en dos puntos', 'No, no la toca'], err: { 0: 'La distancia tendría que ser 7 cm.', 2: '5 es menor que 7: la recta entra en el círculo.' } },
    { t: 'mismo', q: 'AB es un diámetro y P está en la circunferencia. ¿Cuánto mide el ángulo APB?', ok: 2, ops: ['180°', 'Depende de P', '90°'], err: { 0: 'Ese es el central.', 1: 'Abarca siempre media circunferencia.' } },
    { t: 'mismo', q: 'Dos inscriptos abarcan el mismo arco. Uno mide 39°. ¿Y el otro?', ok: 0, ops: ['39°', '78°', '141°'], err: { 1: 'Ese es el central.', 2: 'Eso pasa si abarcan arcos distintos, uno de cada lado.' } },
    { t: 'cuadri', q: 'En un cuadrilátero inscripto, un ángulo mide 77°. ¿Cuánto mide el opuesto?', ok: 1, ops: ['77°', '103°', '283°'], err: { 0: 'Los opuestos suman 180°.', 2: 'Suman 180°, no 360°.' } },
    { t: 'cuadri', q: '¿Cuál se puede inscribir siempre en una circunferencia?', ok: 2, ops: ['Un rombo', 'Un paralelogramo', 'Un rectángulo'], err: { 0: 'Solo si es un cuadrado.', 1: 'Solo si tiene ángulos rectos.' } },
    { t: 'notables', q: '¿Qué punto está a la misma distancia de los tres lados de un triángulo?', ok: 0, ops: ['El incentro', 'El circuncentro', 'El ortocentro'], err: { 1: 'Ese está a la misma distancia de los vértices.', 2: 'Ahí se cortan las alturas.' } },
    { t: 'notables', q: '¿Qué rectas se cortan en el circuncentro?', ok: 1, ops: ['Las bisectrices', 'Las mediatrices', 'Las alturas'], err: { 0: 'Se cortan en el incentro.', 2: 'Se cortan en el ortocentro.' } },
    ...conMat([
    { t: 'trazar', q: '¿Cuántas tangentes a una circunferencia se pueden trazar desde un punto que está afuera?', ok: 1, ops: ['Una', 'Dos', 'Infinitas'], err: { 0: 'Del otro lado hay otra igual.', 2: 'Las demás rectas cortan en dos puntos o no tocan.' } },
    { t: 'trazar', q: 'PT es tangente en T a una circunferencia de centro O. ¿Dónde está el ángulo recto del triángulo OTP?', ok: 0, ops: ['En T', 'En O', 'En P'], err: { 1: 'El radio y la tangente se juntan en T.', 2: 'P es el punto de afuera. La tangente es perpendicular al radio en T.' } }
    ])
  ],

  examen: [
    { temas: ['inscripto', 'mismo'], q: ['A, B, P y Q están en una circunferencia de centro O. P y Q están del mismo lado de AB, sobre el arco mayor. El ángulo APB mide 58°.', ['¿Cuánto mide AOB?', '¿Cuánto mide AQB?', '¿Cuánto miden los otros dos ángulos del triángulo AOB?']],
      res: ['<b>a)</b> 116°: el central es el doble.', '<b>b)</b> 58°: abarca el mismo arco.', `<b>c)</b> OA y OB son radios, así que es isósceles: ${m('(180° − 116°) ÷ 2 = 32°')} cada uno.`],
      si: 'Dice qué arco abarca cada ángulo.', no: 'En b, contestar 116°.' },
    { temas: ['mismo'], q: ['AB es un diámetro de 41 cm. P está en la circunferencia y AP mide 9 cm.', ['¿Cuánto mide el ángulo APB? ¿Por qué?', '¿Cuánto mide PB?']],
      res: ['<b>a)</b> 90°: abarca media circunferencia.', `<b>b)</b> ${m('1.681 − 81 = 1.600')}. PB mide 40 cm.`],
      si: 'Dice que AB es la hipotenusa.', no: 'Sumar los cuadrados en lugar de restarlos.' },
    { temas: ['cuadri'], q: ['ABCD está inscripto en una circunferencia.', ['Si A mide 71° y B, 98°, ¿cuánto miden C y D?', 'En otro, A mide 30° más que C. ¿Cuánto mide cada uno?']],
      res: ['<b>a)</b> C, 109°. D, 82°.', `<b>b)</b> ${m(`${x} + ${x} + 30° = 180°`)}: C mide 75° y A, 105°.`],
      si: 'Reconoce cuáles son los opuestos.', no: 'Sumar ángulos consecutivos para llegar a 180°.' },
    { temas: ['tangente'], q: ['Desde P se trazan las dos tangentes a una circunferencia de 9 cm de radio. P está a 15 cm del centro.', ['¿Qué ángulo forma cada tangente con el radio?', '¿Cuánto mide cada segmento de tangente?', '¿Cuánto mide el contorno del cuadrilátero que forman P, los dos puntos de contacto y el centro?']],
      res: ['<b>a)</b> 90°.', `<b>b)</b> ${m('225 − 81 = 144')}: 12 cm cada uno.`, '<b>c)</b> 12 + 12 + 9 + 9 = 42 cm.'],
      si: 'Dibuja los dos radios y marca los ángulos rectos.', no: 'Usar 15 como cateto.' },
    { temas: ['notables'], q: ['Contestá y explicá.', ['¿Qué rectas trazás para dibujar la circunferencia que pasa por los tres vértices de un triángulo?', '¿Y para dibujar la que toca los tres lados?', '¿En qué triángulo está el circuncentro sobre un lado? ¿En qué lugar?']],
      res: ['<b>a)</b> Dos mediatrices. Se cortan en el circuncentro.', '<b>b)</b> Dos bisectrices. Se cortan en el incentro.', '<b>c)</b> En el rectángulo: en el medio de la hipotenusa, que es un diámetro.'],
      si: 'Relaciona vértices con mediatrices y lados con bisectrices.', no: 'Intercambiar las dos.' },
    { temas: ['inscripto', 'tangente'], q: ['TA es tangente en T a una circunferencia de centro O. TB es una cuerda, y el ángulo OTB mide 25°.', ['¿Cuánto mide el ángulo TOB?', '¿Cuánto mide un inscripto que abarca el arco menor TB?', '¿Cuánto mide el ángulo ATB, si es agudo?']],
      res: [`<b>a)</b> OTB es isósceles: ${m('180° − 25° − 25° = 130°')}.`, '<b>b)</b> La mitad: 65°.', `<b>c)</b> ${m('90° − 25° = 65°')}. Es igual al inscripto.`],
      si: 'Usa los dos radios y el ángulo recto.', no: 'Suponer que TB es un diámetro.' }
  ]
};
})();

CAPS[9].resumen = {
  inscripto: [
    ['El ángulo del borde es la mitad', 'Si dos ángulos abarcan el mismo arco, el que tiene el vértice en el borde mide la mitad del que lo tiene en el centro.', 'En el dibujo, 55° en el borde y 110° en el centro.', 'inscripto = central ÷ 2', 'El del borde se llama inscripto. El del centro, central.']
  ],
  tangente: [
    ['Tocar en un solo punto', 'La recta apoya en el borde sin entrar. Ahí forma un ángulo recto con el radio.', 'En el dibujo, el ángulo en T es recto: OT es el radio y la recta TP, la tangente.', 'La tangente en T es perpendicular a OT.', 'Por eso el triángulo OTP es rectángulo y sirve Pitágoras. La hipotenusa es OP.'],
    ['Cuántas veces corta una recta', 'Comparás la distancia del centro a la recta con el radio.', 'Con radio 7 cm: a 5 cm corta en dos puntos, a 7 cm toca en uno, a 9 cm no llega.', 'Menor que el radio: dos.<br>Igual: uno.<br>Mayor: ninguno.', '']
  ],
  mismo: [
    ['El mismo arco se ve igual', 'Si movés el vértice por el borde, sin pasar al otro lado de la cuerda, el ángulo no cambia.', 'En el dibujo, desde P y desde Q se ve AB con 70°.', 'Inscriptos que abarcan el mismo arco son iguales.', ''],
    ['Media circunferencia da un ángulo recto', 'Si los lados del ángulo llegan a los extremos de un diámetro, el ángulo es de 90°.', 'El central es de 180°, y la mitad es 90°.', 'Si AB es un diámetro y P está en la circunferencia, el ángulo APB es recto.', 'También vale al revés: un inscripto recto marca un diámetro.']
  ],
  cuadri: [
    ['Cuatro puntos en un círculo', 'En un cuadrilátero con los cuatro vértices en una circunferencia, los ángulos enfrentados completan 180°.', 'En el dibujo, {85 + 95 = 180}.', 'A + C = 180° y B + D = 180°', 'Si los ángulos opuestos no suman 180°, no se puede inscribir.']
  ],
  notables: [
    ['Igual de lejos de las tres puntas', 'Trazás las mediatrices de los lados. Se cortan en un punto que está a la misma distancia de los tres vértices.', 'Sirve para una fuente a la misma distancia de tres faroles.', '', 'Se llama circuncentro. Es el centro de la circunferencia que pasa por los vértices.'],
    ['Igual de lejos de los tres lados', 'Trazás las bisectrices de los ángulos. Se cortan en un punto que está a la misma distancia de los tres lados.', 'Sirve para el círculo más grande que entra en una chapa triangular.', '', 'Se llama incentro. Siempre está adentro del triángulo.'],
    ['Donde se cortan las alturas', 'Las tres alturas, o sus prolongaciones, también pasan por un mismo punto.', 'En un triángulo rectángulo es el vértice del ángulo recto.', '', 'Se llama ortocentro. En un triángulo obtusángulo queda afuera.']
  ],
  trazar: [
    ['Tangentes desde afuera', 'Con diámetro OP se traza otra circunferencia. Donde corta a la primera están los puntos T y S.', 'En el dibujo, PT y PS son tangentes. Con radio 6 y OP = 10, miden 8.', '{PT^{2} = OP^{2} − OT^{2}}, y PT = PS.', 'Los ángulos en T y en S son rectos porque abarcan media circunferencia.']
  ]
};
CAPS[9].figs = { inscripto: 0, tangente: 0, mismo: 0, cuadri: 0, notables: 0, trazar: 0 };
