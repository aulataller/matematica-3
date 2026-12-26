// Capítulo 11
CAPS[11] = (() => {
const al = 'α', sen = t => `sen ${t}`, cos = t => `cos ${t}`, tg = t => `tg ${t}`;
const G = a => a * Math.PI / 180, r3 = v => redondear(v, 3), r1 = v => redondear(v, 1);
const SE = a => r3(Math.sin(G(a))), CO = a => r3(Math.cos(G(a))), TG = a => r3(Math.tan(G(a)));
// Elige datos para los que redondear da lo mismo con el valor de tres decimales que con el de la calculadora
const firme = (arma, f, g) => { let v; do v = arma(); while (r1(f(...v)) !== r1(g(...v)) || Math.abs(f(...v) * 10 % 1 - .5) < .08); return v; };
const terna = () => elegir([3, 4, 5], [4, 3, 5], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29], [12, 35, 37], [9, 40, 41]);
const RE = v => [0, 1, 0, -1][(v / 90) % 4], RC = v => [1, 0, -1, 0][(v / 90) % 4];         // seno y coseno de un múltiplo de 90°
return {
  num: 11, titulo: 'Trigonometría: seno, coseno y tangente', corto: 'trigonometría',
  mapa: [['razones'], ['lados', 'relaciones'], ['angulos', 'exactos'], ['coseno', 'ondas'], ['area']],
  previo: 'Este capítulo usa los <a href="#10/semejanza">triángulos semejantes</a> (capítulo 10), el teorema de Pitágoras y las <a href="#2/props">raíces</a> (capítulo 2). Vas a necesitar una calculadora científica en grados.',
  pregunta: '¿cómo se mide la altura de un árbol sin subirse?',

  temas: [
    {
      id: 'razones', t: 'Seno, coseno y tangente', sec: 'Secciones 1 y 2', pag: '147 a 149', antes: [],
      meta: 'Reconocer los lados y escribir las tres razones.',
      esencial: [
        ['La hipotenusa está enfrente del ángulo recto.', 'Es el lado más largo.'],
        [`El cateto opuesto a ${al} es el que no toca a ${al}.`, `El adyacente es el que forma ${al} junto con la hipotenusa.`],
        ['Seno: opuesto sobre hipotenusa.', m(`${sen(al)} = ${fr('opuesto', 'hipotenusa')}`)],
        ['Coseno: adyacente sobre hipotenusa.', m(`${cos(al)} = ${fr('adyacente', 'hipotenusa')}`)],
        ['Tangente: opuesto sobre adyacente.', m(`${tg(al)} = ${fr('opuesto', 'adyacente')}`)],
        ['Dependen solo del ángulo, no del tamaño.', 'Dos triángulos rectángulos con el mismo ángulo agudo son semejantes: al dividir dos lados da lo mismo.']
      ],
      fig: () => trir({ b: 21, h: 20, t: { a: al, b: 'adyacente: 21', h: 'opuesto: 20', c: 'hipotenusa: 29' }, alto: 120, rot: 'Un triángulo rectángulo con el ángulo α marcado y los nombres de sus tres lados' }),
      ejemplo: {
        t: `Las tres razones de ${al} en el triángulo de lados 20, 21 y 29`,
        pasos: [
          [`Opuesto 20, adyacente 21, hipotenusa 29`, `Miramos desde ${al}.`],
          [`${sen(al)} = ${fr(20, 29)} ≈ 0,690`, 'Opuesto sobre hipotenusa.'],
          [`${cos(al)} = ${fr(21, 29)} ≈ 0,724`, 'Adyacente sobre hipotenusa.'],
          [`${tg(al)} = ${fr(20, 21)} ≈ 0,952`, 'Opuesto sobre adyacente.']
        ]
      },
      cuidado: 'El opuesto y el adyacente dependen del ángulo que mirás. Si cambiás de ángulo agudo, cambian de lugar.',
      videos: [['un-cociente-fijo', 'Un cociente que no cambia']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 2)],
          make: w => { const N3 = ['El opuesto', 'El adyacente', 'La hipotenusa']; return {
            q: `¿Qué lado es el que lleva el signo "?", mirando desde ${al}?` + trir({ b: 5, h: 3, t: { a: al, [['h', 'b', 'c'][w]]: '?' }, alto: 90, rot: 'Un triángulo rectángulo con el ángulo α a la izquierda y un lado marcado' }), ok: w, ops: N3,
            pistas: [`¿Ese lado toca a ${al}?`, '¿Está enfrente del ángulo recto?'],
            err: [[0, `El opuesto no toca a ${al}.`], [1, `El adyacente forma ${al}, pero no está enfrente del ángulo recto.`], [2, 'La hipotenusa está enfrente del ángulo recto.']].filter(e => e[0] !== w),
            por: [`No toca a ${al}.`, `Forma ${al} junto con la hipotenusa.`, 'Está enfrente del ángulo recto.'][w] }; }
        },
        {
          tipo: 'num', ini: [7, 24, 25, 0], rnd: () => [...terna(), azar(0, 2)],
          make: (a, b, c, w) => { const [s, d] = [[a, c], [b, c], [a, b]][w]; return {
            q: `¿Cuánto vale ${m([sen, cos, tg][w](al))}? Escribilo como fracción.` + trir({ b: 4, h: 3, t: { a: al, b, h: a, c }, alto: 90, rot: `Un triángulo rectángulo de lados ${a}, ${b} y ${c}` }), r: F(s, d),
            pistas: ['¿Qué dos lados intervienen?', ['Opuesto sobre hipotenusa.', 'Adyacente sobre hipotenusa.', 'Opuesto sobre adyacente.'][w]],
            err: [[d / s, 'Está al revés: mirá qué lado va arriba.'], [[b, a, b][w] / [c, c, a][w], ['Ese es el coseno.', 'Ese es el seno.', 'Está al revés.'][w]]].filter((e, i, z) => Math.abs(e[0] - s / d) > 1e-9 && (i === 0 || Math.abs(e[0] - z[0][0]) > 1e-9)),
            por: m(`${[sen, cos, tg][w](al)} = ${fr(s, d)}`) }; }
        },
        {
          tipo: 'num', ini: [0.391, 50], rnd: () => [elegir(.259, .309, .391, .454, .616, .707, .829), 10 * azar(2, 12)],
          make: (s, h) => ({
            q: `En un triángulo rectángulo, el opuesto a ${al} dividido la hipotenusa da ${n(s)}. En otro, con el mismo ${al}, la hipotenusa mide ${h} cm. ¿Cuántos cm mide el opuesto a ${al}?`, r: redondear(s * h, 4),
            pistas: ['¿Cambia el cociente si cambia el tamaño?', `El opuesto dividido ${h} también da ${n(s)}.`],
            err: [[redondear(h / s, 4), 'El cateto no puede ser más largo que la hipotenusa: hay que multiplicar.'], [s, 'Ese es el cociente, no el lado.']],
            por: m(`${h} · ${n(s)} = ${n(redondear(s * h, 4))}`)
          })
        },
        {
          tipo: 'op', ini: [1.3, 0], rnd: () => [elegir(1.1, 1.3, 1.6, 2.4, 5), azar(0, 2)],
          make: (v, w) => ({
            q: `¿Puede ser ${m(`${[sen, cos, tg][w](al)} = ${n(v)}`)} para un ángulo agudo?`, ok: w < 2 ? 1 : 0, ops: ['Sí', 'No', 'Solo en triángulos grandes'],
            pistas: ['¿Qué lados divide esa razón?', '¿Puede ser el de arriba más largo que el de abajo?'],
            err: [w < 2 ? [0, 'La hipotenusa es el lado más largo: el cociente es menor que 1.'] : [1, 'Un cateto puede ser más largo que el otro.'], [2, 'El tamaño no cambia las razones.']],
            por: w < 2 ? 'Un cateto dividido la hipotenusa da menos que 1.' : 'Se dividen dos catetos, y el opuesto puede ser el más largo.'
          })
        },
        {
          tipo: 'txt', q: 'Dos personas dibujan un triángulo rectángulo con un ángulo de 25°, de distinto tamaño. ¿Por qué les da el mismo seno?',
          modelo: 'Los dos triángulos tienen un ángulo de 25° y uno de 90°, así que son semejantes. Todos los lados se multiplican por el mismo número y, al dividir dos lados, ese número se simplifica.',
          mirar: ['Dice que son semejantes, y por qué.', 'Dice que el cociente no cambia.']
        }
      ]
    },
    {
      id: 'lados', t: 'Calcular un lado', sec: 'Sección 4', pag: '151 a 153', antes: ['razones'],
      meta: 'Encontrar un lado con un ángulo y otro lado.',
      esencial: [
        ['Dibujá el triángulo y marcá el ángulo recto.', 'Escribí el lado que conocés y el que buscás.'],
        ['Elegí la razón que usa esos dos lados.', 'Con la hipotenusa, seno o coseno. Con los dos catetos, tangente.'],
        ['Escribí la igualdad y despejá.', 'Si lo que buscás está arriba, multiplicás. Si está abajo, dividís.'],
        ['Controlá la calculadora.', 'El seno de 30° tiene que dar 0,5. La calculadora escribe sin y tan.']
      ],
      fig: () => trir({ b: 8.49, h: 5.3, t: { a: '32°', h: x, c: '10 m' }, alto: 100, rot: 'Un triángulo rectángulo con un ángulo de 32° y la hipotenusa de 10 m' }),
      ejemplo: {
        t: 'Una soga tirante de 10 m va del piso a la punta de un poste y forma 32° con el piso. ¿Qué altura tiene el poste?',
        pasos: [
          ['Tengo la hipotenusa, 10 m', 'La soga.'],
          ['Busco el opuesto a 32°', 'El poste no toca el ángulo.'],
          [`${sen('32°')} = ${fr(x, 10)}`, 'Opuesto e hipotenusa: seno.'],
          [`${x} = 10 · ${sen('32°')}`, 'Multiplicamos por 10 los dos miembros.'],
          [`${x} ≈ 10 · 0,530 = 5,3`, 'Unos 5,3 m. Es menor que la soga: tiene sentido.']
        ]
      },
      cuidado: 'Redondeá recién al final. Y mirá si el resultado puede ser: un cateto nunca es más largo que la hipotenusa.',
      videos: [['elegir-la-razon', '¿Seno, coseno o tangente?']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 2)],
          make: w => ({
            q: `Conocés el ángulo y ${['la hipotenusa, y buscás el cateto opuesto', 'la hipotenusa, y buscás el cateto adyacente', 'el cateto adyacente, y buscás el opuesto'][w]}. ¿Qué razón usás?`, ok: w, ops: ['Seno', 'Coseno', 'Tangente'],
            pistas: ['¿Qué dos lados intervienen?', '¿Aparece la hipotenusa?'],
            err: [[0, 'El seno usa el opuesto y la hipotenusa.'], [1, 'El coseno usa el adyacente y la hipotenusa.'], [2, 'La tangente usa los dos catetos.']].filter(e => e[0] !== w),
            por: ['Opuesto e hipotenusa.', 'Adyacente e hipotenusa.', 'Los dos catetos.'][w]
          })
        },
        {
          tipo: 'num', ini: [27, 14, 0], rnd: () => { const w = azar(0, 1); return [...firme(() => [azar(15, 75), azar(6, 30)], (a, h) => h * [SE, CO][w](a), (a, h) => h * [Math.sin, Math.cos][w](G(a))), w]; },
          make: (a, h, w) => { const s = [SE, CO][w](a), o = [CO, SE][w](a), v = r1(h * s); return {
            q: `¿Cuánto mide ${x}? Usá ${m(`${sen(a + '°')} ≈ ${n(SE(a))}`)} o ${m(`${cos(a + '°')} ≈ ${n(CO(a))}`)}. Redondeá a un decimal.` + trir({ b: 5, h: 3, t: { a: a + '°', [w ? 'b' : 'h']: x, c: h }, alto: 90, rot: `Un triángulo rectángulo con un ángulo de ${a}° y la hipotenusa de ${h}. El dibujo no está a escala` }), r: v,
            pistas: [`¿${x} es el opuesto o el adyacente?`, m(`${x} = ${h} · ${[sen, cos][w](a + '°')}`)],
            err: [[r1(h * o), w ? `Usaste el seno, pero ${x} es el adyacente.` : `Usaste el coseno, pero ${x} es el opuesto.`], [redondear(h * s, 4), 'La cuenta está bien. Falta redondear a un decimal.'], [r1(h / s), 'Da más que la hipotenusa: hay que multiplicar.']].filter(e => e[0] !== v),
            por: m(`${h} · ${n(s)} ≈ ${n(v)}`) }; }
        },
        {
          tipo: 'num', ini: [34, 12], rnd: () => firme(() => [azar(15, 70), azar(5, 40)], (a, d) => d * TG(a), (a, d) => d * Math.tan(G(a))),
          make: (a, d) => { const v = r1(d * TG(a)); return {
            q: `A ${d} m de un árbol, desde el piso, se ve la punta con un ángulo de ${a}°. ¿Cuántos metros mide el árbol? Usá ${m(`${tg(a + '°')} ≈ ${n(TG(a))}`)} y redondeá a un decimal.`, r: v,
            pistas: [`Los ${d} m, ¿son el cateto opuesto o el adyacente?`, m(`${tg(a + '°')} = ${fr('altura', d)}`)],
            err: [[r1(d / TG(a)), 'La altura es el opuesto y va arriba: se multiplica.'], [redondear(d * TG(a), 4), 'La cuenta está bien. Falta redondear a un decimal.']].filter(e => e[0] !== v),
            por: m(`${d} · ${n(TG(a))} ≈ ${n(v)}`) }; }
        },
        {
          tipo: 'num', ini: [24, 3], rnd: () => firme(() => [azar(15, 65), azar(2, 12)], (a, h) => h / SE(a), (a, h) => h / Math.sin(G(a))),
          make: (a, h) => { const v = r1(h / SE(a)); return {
            q: `Un tobogán baja desde ${h} m de alto y forma ${a}° con el piso. ¿Cuántos metros mide? Usá ${m(`${sen(a + '°')} ≈ ${n(SE(a))}`)} y redondeá a un decimal.`, r: v,
            pistas: ['¿Qué lado es el tobogán?', `Es la hipotenusa: ${m(`${sen(a + '°')} = ${fr(h, x)}`)}.`],
            err: [[r1(h * SE(a)), 'Da menos que la altura, y la hipotenusa es el lado más largo. Hay que dividir.'], [redondear(h / SE(a), 4), 'La cuenta está bien. Falta redondear a un decimal.'], [redondear(h / SE(a), 2), 'Falta redondear a un decimal.']].filter((e, i, z) => e[0] !== v && !z.slice(0, i).some(q => q[0] === e[0])),
            por: m(`${x} = ${fr(h, sen(a + '°'))} ≈ ${n(v)}`) }; }
        },
        {
          tipo: 'txt', q: `Alguien calcula la altura de una escalera de 5 m apoyada en una pared y le da 6,2 m. ¿Cómo sabés que hay un error sin rehacer la cuenta? ¿Qué pudo pasar?`,
          modelo: 'La escalera es la hipotenusa, y ningún cateto puede ser más largo. Pudo dividir en lugar de multiplicar, elegir la tangente o tener la calculadora en otra unidad.',
          mirar: ['Compara con la hipotenusa.', 'Nombra un error posible.']
        }
      ]
    },
    {
      id: 'relaciones', t: 'Relaciones entre las razones', sec: 'Sección 2', pag: '148 y 149', antes: ['razones'],
      meta: 'Pasar de una razón a las otras sin conocer el ángulo.',
      esencial: [
        ['El cuadrado del seno más el cuadrado del coseno da 1.', m(`sen<sup>2</sup> ${al} + cos<sup>2</sup> ${al} = 1`)],
        ['Sale de Pitágoras.', 'Se dividen los tres cuadrados por el de la hipotenusa.'],
        ['El seno dividido el coseno da la tangente.', m(`${tg(al)} = ${fr(sen(al), cos(al))}`)],
        ['El seno de un ángulo es el coseno del que le falta para 90°.', 'El opuesto de un ángulo agudo es el adyacente del otro.']
      ],
      ejemplo: {
        t: `Si ${m(`${sen(al)} = ${fr(8, 17)}`)}, ¿cuánto valen el coseno y la tangente?`,
        pasos: [
          [`cos<sup>2</sup> ${al} = 1 − ${fr(64, 289)}`, 'Despejamos de la relación con los cuadrados.'],
          [`cos<sup>2</sup> ${al} = ${fr(225, 289)}`, `Escribimos 1 como ${m(fr(289, 289))}.`],
          [`${cos(al)} = ${fr(15, 17)}`, 'La raíz. Es positiva porque es una razón entre lados.'],
          [`${tg(al)} = ${fr(8, 17)} ÷ ${fr(15, 17)} = ${fr(8, 15)}`, 'Seno dividido coseno.']
        ]
      },
      cuidado: 'La suma que da 1 es la de los cuadrados. El seno más el coseno, sin cuadrados, da más que 1.',
      videos: [['seno-y-coseno', 'Un radio que dibuja dos curvas']],
      ej: [
        {
          tipo: 'num', ini: [7, 24, 25, 0], rnd: () => [...terna(), azar(0, 1)],
          make: (a, b, c, w) => ({
            q: `Si ${m(`${[sen, cos][w](al)} = ${fr(a, c)}`)}, ¿cuánto vale ${m([cos, sen][w](al))}? Escribilo como fracción.`, r: F(b, c),
            pistas: ['Los cuadrados del seno y del coseno suman 1.', m(`1 − ${fr(a * a, c * c)} = ${fr(b * b, c * c)}`)],
            err: [[(c - a) / c, 'Suman 1 los cuadrados, no las razones.'], [b * b / (c * c), 'Falta la raíz cuadrada.']],
            por: m(`${raiz(fr(b * b, c * c))} = ${fr(b, c)}`)
          })
        },
        {
          tipo: 'num', ini: [20, 21, 29], rnd: () => terna(),
          make: (a, b, c) => ({
            q: `Si ${m(`${sen(al)} = ${fr(a, c)}`)} y ${m(`${cos(al)} = ${fr(b, c)}`)}, ¿cuánto vale ${m(tg(al))}? Escribila como fracción.`, r: F(a, b),
            pistas: ['¿Cómo sale la tangente del seno y del coseno?', m(`${fr(a, c)} ÷ ${fr(b, c)}`)],
            err: [[b / a, 'Está al revés: seno dividido coseno.'], [a * b / (c * c), 'Se dividen, no se multiplican.']],
            por: m(`${fr(a, c)} · ${fr(c, b)} = ${fr(a, b)}`)
          })
        },
        {
          tipo: 'num', ini: [18], rnd: () => [azar(5, 85)],
          make: a => ({
            q: `¿De qué ángulo agudo es el seno que vale lo mismo que ${m(cos(a + '°'))}? Escribí los grados.`, r: 90 - a,
            pistas: ['En un triángulo rectángulo, ¿cuánto suman los dos ángulos agudos?', `Suman 90°.`],
            err: [[a, a === 45 ? '' : 'Seno y coseno del mismo ángulo son iguales solo en 45°.'], [180 - a, 'Los agudos suman 90°, no 180°.']].filter(e => e[0] !== 90 - a),
            por: m(`90° − ${a}° = ${90 - a}°`)
          })
        },
        {
          tipo: 'op', ini: [0.6, 0.7], rnd: () => { const w = azar(0, 1); return w ? elegir([.6, .8], [.8, .6], [.28, .96], [.96, .28]) : elegir([.6, .7], [.5, .5], [.3, .7], [.9, .1], [.8, .5]); },
          make: (s, c) => { const v = redondear(s * s + c * c, 4), si = v === 1; return {
            q: `¿Existe un ángulo agudo con seno ${n(s)} y coseno ${n(c)}?`, ok: si ? 0 : 1, ops: ['Sí', 'No', 'Hace falta la calculadora para saberlo'],
            pistas: ['¿Qué tienen que cumplir los cuadrados?', m(`${n(redondear(s * s, 4))} + ${n(redondear(c * c, 4))} = ${n(v)}`)],
            err: [si ? [1, 'Los cuadrados suman 1.'] : [0, `Los cuadrados suman ${n(v)}, no 1.`], [2, 'Alcanza con sumar los cuadrados.']],
            por: `Los cuadrados suman ${n(v)}.` }; }
        },
        {
          tipo: 'txt', q: `¿Por qué ${m(`${sen(al)} + ${cos(al)}`)} no da 1, si los cuadrados sí?`,
          modelo: 'El seno más el coseno es la suma de los catetos dividida la hipotenusa. Dos lados de un triángulo suman más que el tercero, así que da más que 1. Los cuadrados dan 1 por Pitágoras.',
          mirar: ['Usa los catetos y la hipotenusa.', 'Nombra Pitágoras para los cuadrados, o da un ejemplo.']
        }
      ]
    },
    {
      id: 'angulos', t: 'Calcular un ángulo', sec: 'Sección 4', pag: '151, 152 y 154', antes: ['lados'],
      meta: 'Encontrar el ángulo con dos lados, y usar elevación y depresión.',
      esencial: [
        ['Con dos lados se calcula una razón.', 'Elegís la que usa los dos que conocés.'],
        [`La calculadora va de la razón al ángulo.`, `Con las teclas ${m('sin<sup>−1</sup>')}, ${m('cos<sup>−1</sup>')} y ${m('tan<sup>−1</sup>')}. Ese −1 no es un exponente.`],
        ['Elevación: el ángulo con la horizontal al mirar hacia arriba.', 'Depresión: al mirar hacia abajo.'],
        ['La depresión con que ves algo es igual a la elevación con que te ven desde ahí.', 'Son ángulos alternos entre paralelas.']
      ],
      fig: () => svg(340, 170, L(60, 30, 300, 30, 'eje') + L(60, 30, 280, 140, 'gr') + L(60, 30, 60, 140) + L(40, 140, 300, 140) + recto(60, 140, 9, 1, -1) + ang(60, 30, 333.4, 360, 56, '', 0) + T(136, 50, '26°', 'f') + ang(280, 140, 153.4, 180, 56, '', 0) + T(204, 130, '26°', 'f') + T(48, 28, 'A', 'f der') + T(290, 158, 'B', 'f') + T(236, 24, 'horizontal', 'f'), 'Desde A, arriba, se ve B con una depresión de 26°. Desde B se ve A con una elevación de 26°'),
      ejemplo: {
        t: 'Una rampa sube 0,9 m a lo largo de 7,5 m de piso. ¿Qué ángulo forma?',
        pasos: [
          ['Opuesto 0,9 m, adyacente 7,5 m', 'La subida y el piso.'],
          [`${tg(al)} = ${fr('0,9', '7,5')} = 0,12`, 'Con los dos catetos, tangente.'],
          [`tan<sup>−1</sup>(0,12)`, 'La tecla que va de la razón al ángulo.'],
          [`${al} ≈ 6,8°`, 'Un ángulo chico: la rampa es suave.']
        ]
      },
      cuidado: 'Al doble de distancia no se ve con la mitad del ángulo. Lo que se reduce a la mitad es la tangente.',
      videos: [['al-doble-de-distancia', 'Al doble de distancia']],
      ej: [
        {
          tipo: 'op', ini: [1], rnd: () => [azar(0, 2)],
          make: w => ({
            q: `Un triángulo rectángulo tiene ${['el opuesto de 4 y la hipotenusa de 9', 'el adyacente de 6 y la hipotenusa de 11', 'el opuesto de 5 y el adyacente de 8'][w]}. ¿Qué cuenta da el ángulo?`, ok: w, ops: [m(`sin<sup>−1</sup>(${[fr(4, 9), fr(6, 11), fr(5, 8)][w]})`), m(`cos<sup>−1</sup>(${[fr(4, 9), fr(6, 11), fr(5, 8)][w]})`), m(`tan<sup>−1</sup>(${[fr(4, 9), fr(6, 11), fr(5, 8)][w]})`)],
            pistas: ['¿Qué razón usa esos dos lados?', '¿Aparece la hipotenusa?'],
            err: [[0, 'El seno usa el opuesto y la hipotenusa.'], [1, 'El coseno usa el adyacente y la hipotenusa.'], [2, 'La tangente usa los dos catetos.']].filter(e => e[0] !== w),
            por: ['Opuesto e hipotenusa: seno.', 'Adyacente e hipotenusa: coseno.', 'Los dos catetos: tangente.'][w]
          })
        },
        {
          tipo: 'num', ini: [3, 5], rnd: () => { let a, b; do { a = azar(2, 15); b = azar(2, 15); } while (a === b || Math.abs(Math.atan2(a, b) / Math.PI * 180 % 1 - .5) < .05); return [a, b]; },
          make: (a, b) => { const v = Math.round(Math.atan2(a, b) * 180 / Math.PI), t = redondear(a / b, 3); return {
            q: `Los catetos miden ${a} y ${b}. ¿Cuántos grados mide el ángulo opuesto al de ${a}? Usá la calculadora y redondeá a grados enteros.`, r: v,
            pistas: ['¿Qué razón usa los dos catetos?', `${m(`${fr(a, b)} ${redondear(a / b, 9) === t ? '=' : '≈'} ${n(t)}`)}. Falta la tecla ${m('tan<sup>−1</sup>')}.`],
            err: [[90 - v, `Ese es el ángulo opuesto al de ${b}.`], [r1(Math.atan2(a, b) * 180 / Math.PI), 'Bien. Falta redondear a grados enteros.']].filter(e => e[0] !== v),
            por: m(`tan<sup>−1</sup>(${fr(a, b)}) ≈ ${v}°`) }; }
        },
        {
          tipo: 'num', ini: [41], rnd: () => [azar(12, 75)],
          make: a => ({
            q: `Desde un balcón se ve una bicicleta con una depresión de ${a}°. ¿Con cuántos grados de elevación se ve el balcón desde la bicicleta?`, r: a,
            pistas: ['Dibujá las dos horizontales. ¿Cómo son entre sí?', 'Son paralelas, y los dos ángulos son alternos.'],
            err: [[90 - a, 'Ese es el ángulo con la vertical.'], [180 - a, 'Los dos ángulos son agudos.']].filter(e => e[0] !== a),
            por: 'Son ángulos alternos entre paralelas.'
          })
        },
        {
          tipo: 'num', ini: [22, 45], rnd: () => firme(() => [azar(10, 40), azar(10, 60)], (a, h) => h / TG(a), (a, h) => h / Math.tan(G(a))),
          make: (a, h) => { const v = r1(h / TG(a)); return {
            q: `Desde un mirador a ${h} m de altura se ve un kayak con una depresión de ${a}°. ¿A cuántos metros está del pie del mirador? Usá ${m(`${tg(a + '°')} ≈ ${n(TG(a))}`)} y redondeá a un decimal.`, r: v,
            pistas: [`Desde el kayak, el mirador se ve con ${a}° de elevación.`, m(`${tg(a + '°')} = ${fr(h, x)}`)],
            err: [[r1(h * TG(a)), 'La distancia es el adyacente y está abajo: hay que dividir.'], [redondear(h / TG(a), 4), 'La cuenta está bien. Falta redondear a un decimal.'], [redondear(h / TG(a), 2), 'Falta redondear a un decimal.']].filter((e, i, z) => e[0] !== v && !z.slice(0, i).some(q => q[0] === e[0])),
            por: m(`${fr(h, n(TG(a)))} ≈ ${n(v)}`) }; }
        },
        {
          tipo: 'txt', q: 'Para medir la altura de un edificio, alguien mira la terraza desde sus ojos, a 1,5 m del piso, y calcula con la tangente. ¿Qué le falta al final?',
          modelo: 'Sumar 1,5 m. La cuenta da lo que la terraza sobresale por encima de los ojos, no desde el piso.',
          mirar: ['Dice que hay que sumar la altura de los ojos.', 'Explica qué mide el cateto opuesto.']
        }
      ]
    },
    {
      id: 'exactos', t: 'Valores exactos de ángulos notables', sec: 'Sección 3', pag: '150', antes: ['relaciones'],
      meta: 'Usar 30°, 45° y 60° sin calculadora.',
      esencial: [
        ['Medio cuadrado tiene ángulos de 45°.', `Con lado 1, la hipotenusa mide ${m(raiz(2))}.`],
        ['Medio triángulo equilátero tiene ángulos de 30° y 60°.', `Con hipotenusa 2, los catetos miden 1 y ${m(raiz(3))}.`],
        ['De esos dos dibujos salen todos los valores.', 'Si te olvidás uno, dibujá el triángulo.'],
        ['El valor con raíz es exacto.', `${m(`${fr(raiz(3), 2)} ≈ 0,866`)}: el decimal es una aproximación.`]
      ],
      fig: () => { const t = 1.732 * 50; return svg(340, 150, P([[30, 120], [116, 120], [116, 34]], 'cl') + recto(116, 120, 9, -1, -1) + ang(30, 120, 0, 45, 24, '', 0) + T(66, 112, '45°', 'f') + T(73, 138, '1', 'f') + T(124, 82, '1', 'f izq') + T(66, 70, '√2', 'f der') + P([[190, 120], [240, 120], [240, 120 - t]].map(([a, b]) => [a + 10, b]), 'cl') + recto(250, 120, 9, -1, -1) + ang(200, 120, 0, 60, 18, '', 0) + T(226, 108, '60°', 'f') + T(225, 138, '1', 'f') + T(258, 82, '√3', 'f izq') + T(216, 74, '2', 'f der') + T(258, 40, '30°', 'f izq'), 'A la izquierda, medio cuadrado con catetos 1 y 1 e hipotenusa raíz de 2. A la derecha, medio triángulo equilátero con catetos 1 y raíz de 3 e hipotenusa 2'); },
      ejemplo: {
        t: 'Altura exacta de un triángulo equilátero de 14 cm de lado',
        pasos: [
          ['Medio equilátero', 'La altura lo parte en dos triángulos rectángulos con un ángulo de 60°.'],
          [`${sen('60°')} = ${fr('altura', 14)}`, 'La altura es el opuesto a 60°; el lado, la hipotenusa.'],
          [`14 · ${fr(raiz(3), 2)}`, 'Despejamos y usamos el valor exacto.'],
          [`7${raiz(3)} cm`, 'Es el valor exacto: unos 12,1 cm.']
        ]
      },
      cuidado: `El seno de 60° no es el doble del seno de 30°. Las razones no crecen al mismo ritmo que el ángulo.`,
      videos: [['cortar-por-la-mitad', 'Cortar por la mitad']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 5)],
          make: w => { const v2 = m(fr(raiz(2), 2)), v3 = m(fr(raiz(3), 2)), h = m(fr(1, 2)); const [q, ok, o] = [[sen('60°'), 1, [h, v3, v2]], [cos('60°'), 0, [h, v3, v2]], [cos('45°'), 2, [h, v3, v2]], [cos('30°'), 1, [h, v3, v2]], [sen('30°'), 0, [h, v3, v2]], [tg('60°'), 1, ['1', m(raiz(3)), m(fr(raiz(3), 3))]]][w]; return {
            q: `¿Cuánto vale ${m(q)}?`, ok, ops: o,
            pistas: ['Dibujá medio cuadrado o medio equilátero.', w === 2 ? `Catetos 1 y 1, hipotenusa ${m(raiz(2))}.` : `Catetos 1 y ${m(raiz(3))}, hipotenusa 2. El de 1 está enfrente de 30°.`],
            err: [0, 1, 2].filter(i => i !== ok).map(i => [i, w === 5 ? 'Volvé al dibujo: opuesto sobre adyacente.' : 'Volvé al dibujo y mirá qué lado está enfrente del ángulo.']),
            por: 'Se lee en el dibujo.' }; }
        },
        {
          tipo: 'num', ini: [26, 0], rnd: () => [2 * azar(3, 30), azar(0, 1)],
          make: (h, w) => ({
            q: `La hipotenusa mide ${h} cm y ${w ? 'un ángulo mide 60°. ¿Cuántos cm mide el cateto adyacente a ese ángulo?' : 'un ángulo mide 30°. ¿Cuántos cm mide el cateto opuesto a ese ángulo?'} Sin calculadora.`, r: h / 2,
            pistas: [`¿Cuánto vale ${m(w ? cos('60°') : sen('30°'))}?`, m(`${h} · ${fr(1, 2)}`)],
            err: [[2 * h, 'El cateto es más corto que la hipotenusa.']],
            por: m(`${h} · ${fr(1, 2)} = ${h / 2}`)
          })
        },
        {
          tipo: 'op', ini: [18], rnd: () => [2 * azar(3, 20)],
          make: l => ({
            q: `¿Cuánto mide exactamente la altura de un triángulo equilátero de ${l} cm de lado?`, ok: 2, ops: [m(`${l / 2}`) + ' cm', m(`${l}${raiz(3)}`) + ' cm', m(`${l / 2}${raiz(3)}`) + ' cm'],
            pistas: ['La altura es el cateto opuesto a 60°.', m(`${l} · ${fr(raiz(3), 2)}`)],
            err: [[0, 'Esa es la mitad del lado.'], [1, 'Falta dividir por 2: da más que el lado.']],
            por: m(`${l} · ${fr(raiz(3), 2)} = ${l / 2}${raiz(3)}`)
          })
        },
        {
          tipo: 'num', ini: [9], rnd: () => [azar(3, 40)],
          make: d => ({
            q: `A ${d} m de una antena se ve la punta, desde el piso, con 45°. ¿Cuántos metros mide? Sin calculadora.`, r: d,
            pistas: [`¿Cuánto vale ${m(tg('45°'))}?`, 'Con 45°, los dos catetos son iguales.'],
            err: [[d / 2, `${tg('45°')} vale 1, no la mitad.`], [2 * d, 'Con 45° los catetos son iguales.']],
            por: m(`${d} · 1 = ${d}`)
          })
        },
        {
          tipo: 'txt', q: `Te olvidaste cuánto vale ${m(tg('30°'))}. ¿Cómo lo encontrás sin calculadora?`,
          modelo: 'Dibujo un equilátero de lado 2 partido por una altura. El cateto de 1 está enfrente de 30° y el otro mide √3. La tangente es 1 sobre √3, que es lo mismo que √3 sobre 3.',
          mirar: ['Parte de medio equilátero.', 'Ubica el cateto de 1 enfrente de 30°.']
        }
      ]
    },
    {
      id: 'coseno', t: 'Teorema del coseno', sec: 'Sección 5', pag: '154 a 156', antes: ['exactos'],
      meta: 'Calcular el tercer lado cuando no hay ángulo recto.',
      esencial: [
        ['Sirve con dos lados y el ángulo agudo entre ellos.', `Los lados son ${m('<i>a</i>')} y ${m('<i>b</i>')}; el ángulo, ${m('C')}.`],
        ['Es Pitágoras con una corrección.', m(`<i>c</i><sup>2</sup> = <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> − 2<i>ab</i> cos C`)],
        ['Al ser agudo, los lados están más cerrados.', 'Por eso el tercero es más corto que con un ángulo recto.'],
        ['También sirve para encontrar el ángulo.', 'Si conocés los tres lados, despejás el coseno.']
      ],
      fig: () => svg(340, 160, P([[60, 130], [260, 130], [110, 43.4]], 'cl') + ang(60, 130, 0, 60, 26, '', 0) + T(100, 118, '60°', 'f') + T(160, 150, '8', 'f') + T(76, 84, '4', 'f der') + T(196, 80, '?', 'f') + T(48, 136, 'C', 'f der') + T(268, 136, 'B', 'f izq') + T(110, 34, 'A', 'f'), 'Un triángulo con lados de 8 y 4 que forman un ángulo de 60° en C'),
      ejemplo: {
        t: 'Dos lados miden 8 cm y 4 cm y forman 60°. ¿Cuánto mide el tercero?',
        pasos: [
          [`8<sup>2</sup> + 4<sup>2</sup> − 2 · 8 · 4 · 0,5`, 'El teorema, con los datos. El coseno de 60° es 0,5.'],
          [`<i>c</i><sup>2</sup> = 64 + 16 − 32`, 'Primero las potencias y los productos.'],
          [`<i>c</i><sup>2</sup> = 48`, 'Después la suma y la resta.'],
          [`<i>c</i> = ${raiz(48)} ≈ 6,9`, 'Unos 6,9 cm.']
        ]
      },
      cuidado: `El producto se resta entero. No restes ${m('2<i>ab</i>')} para después multiplicar por el coseno.`,
      videos: [['pitagoras-con-correccion', 'Pitágoras con corrección']],
      ej: [
        {
          tipo: 'num', ini: [5, 9], rnd: () => { let a, b; do { a = azar(2, 12); b = azar(2, 12); } while (a === b || a + b === 13 || a * b === 28 || a * b === 32); return [a, b]; },
          make: (a, b) => ({
            q: `Dos lados miden ${a} y ${b} y forman 60°. ¿Cuánto vale el cuadrado del tercer lado? Usá ${m(`${cos('60°')} = 0,5`)}.`, r: a * a + b * b - a * b,
            pistas: ['Empezá como en Pitágoras y corregí.', m(`${a * a} + ${b * b} − 2 · ${a} · ${b} · 0,5`)],
            err: [[a * a + b * b, 'Eso es Pitágoras: vale con un ángulo recto. Falta la corrección.'], [(a * a + b * b - 2 * a * b) * .5, 'Primero se multiplica todo el producto por el coseno y después se resta.'], [a * a + b * b - 2 * a * b, 'Falta multiplicar por el coseno.'], [a * a + b * b + a * b, 'La corrección se resta.']].filter(e => e[0] !== a * a + b * b - a * b),
            por: m(`${a * a} + ${b * b} − ${a * b} = ${a * a + b * b - a * b}`)
          })
        },
        {
          tipo: 'num', ini: [16, 6, 14], rnd: () => { const [a, b, c] = elegir([16, 6, 14], [15, 7, 13], [15, 8, 13], [21, 5, 19], [21, 16, 19], [16, 10, 14]), k = elegir(1, 1, 2); return [a * k, b * k, c * k]; },
          make: (a, b, c) => ({
            q: `Dos lados de un terreno triangular miden ${a} m y ${b} m y forman 60°. ¿Cuántos metros mide el tercero? Usá ${m(`${cos('60°')} = 0,5`)}.`, r: c,
            pistas: ['Escribí el teorema con los datos.', m(`${n(a * a)} + ${b * b} − ${n(a * b)} = ${n(c * c)}`)],
            err: [[c * c, 'Falta la raíz cuadrada.'], [a - b, 'Un lado no es la resta de los otros dos.']],
            por: m(`${raiz(n(c * c))} = ${c}`)
          })
        },
        {
          tipo: 'num', ini: [5, 6, 7], rnd: () => { const [a, b, c] = elegir([5, 6, 7], [4, 5, 6], [5, 5, 6], [10, 8, 9], [10, 5, 10], [8, 5, 8], [6, 5, 6], [10, 10, 12], [4, 5, 5], [10, 4, 9]); return [a, b, c]; },
          make: (a, b, c) => { const s = a * a + b * b - c * c, d = 2 * a * b; return {
            q: `Un triángulo tiene lados ${a}, ${b} y ${c}. ¿Cuánto vale el coseno del ángulo que forman los lados de ${a} y ${b}? Podés escribir una fracción.`, r: F(s, d),
            pistas: [`¿Qué lado está enfrente de ese ángulo?`, m(`${c * c} = ${a * a} + ${b * b} − ${d} · cos C`)],
            err: [[-s / d, 'Revisá los signos al despejar.'], [(c * c) / d, `Falta tener en cuenta ${m(`${a * a} + ${b * b}`)}.`]].filter(e => Math.abs(e[0] - s / d) > 1e-9),
            por: m(`cos C = ${fr(`${a * a} + ${b * b} − ${c * c}`, d)} = ${simple(s, d)}`) }; }
        },
        {
          tipo: 'op', ini: [6, 11], rnd: () => { let a, b; do { a = azar(4, 12); b = azar(4, 12); } while (a === b); return [a, b]; },
          make: (a, b) => ({
            q: `Dos lados miden ${a} y ${b} y forman 50°. Sin calcular, ¿cómo es el tercero comparado con ${m(raiz(a * a + b * b))}?`, ok: 1, ops: ['Igual', 'Más corto', 'Más largo'],
            pistas: [`¿Con qué ángulo daría ${m(raiz(a * a + b * b))}?`, 'Con 90°. ¿Qué pasa si los lados se cierran?'],
            err: [[0, 'Eso es Pitágoras: vale con 90°.'], [2, 'Al cerrar el ángulo, los extremos se acercan.']],
            por: 'El ángulo es agudo: la corrección se resta.'
          })
        },
        {
          tipo: 'txt', q: '¿Qué pasa con la fórmula del teorema del coseno si el ángulo se acerca a 90°?',
          modelo: 'El coseno se acerca a 0, así que la corrección es cada vez más chica y la fórmula se acerca a la de Pitágoras.',
          mirar: ['Dice que la corrección se achica.', 'Nombra Pitágoras.']
        }
      ]
    },
    conMat({
      id: 'ondas', t: 'Gráficos del seno, el coseno y la tangente', sec: 'Secciones 6 y 6.1', pag: '156 y 157', antes: ['exactos'],
      meta: 'Leer las tres curvas: cortes, máximos, mínimos, período y asíntotas.',
      esencial: [
        ['Entre 0° y 90°, el seno crece y el coseno decrece.', 'Se cortan en 45°, donde los dos catetos son iguales.'],
        ['El seno y el coseno van de −1 a 1.', 'El seno llega a 1 en 90°. El coseno, en 0° y en 360°.'],
        ['Los dos vuelven a empezar cada 360°.', 'Son funciones periódicas, y 360° es su período.'],
        ['La tangente es el seno dividido el coseno.', 'Donde el coseno vale 0 no existe: ahí tiene una asíntota.'],
        ['Qué significan más allá de 90° se estudia más adelante.', 'Por ahora se leen los gráficos.']
      ],
      fig: () => ejes({ ex: [0, 360, 90], ey: [-1, 1, 1], alto: 130, nx: 'ángulo', curvas: [[t => Math.sin(G(t))], [t => Math.cos(G(t)), 0, 360, 'eje']], puntos: [[45, Math.SQRT1_2, '', 0, 0], [90, 1, 'seno', 10, 2], [360, 1, 'coseno', -10, 0]], rot: 'El seno, con línea llena, sale de 0, sube a 1 en 90°, corta en 180°, baja a −1 en 270° y vuelve a 0 en 360°. El coseno, punteado, sale de 1, corta en 90°, baja a −1 en 180°, corta en 270° y vuelve a 1' }) + mover('ondas', 'Mover las curvas'),
      ejemplo: {
        t: '¿Dónde no existe la tangente, entre 0° y 360°?',
        pasos: [
          [`${tg('x')} = ${fr(sen('x'), cos('x'))}`, 'Es una división: el coseno no puede ser 0.'],
          ['90° y 270°', 'El gráfico del coseno corta el eje en esos ángulos.'],
          ['Dos asíntotas', 'Son las rectas verticales en 90° y en 270°. El gráfico se corta.'],
          ['0°, 180° y 360°', 'Ahí el seno vale 0, y la tangente también.']
        ]
      },
      cuidado: 'Los gráficos llevan el ángulo en el eje horizontal. La altura no es un ángulo: es un número.',
      videos: [['tres-graficos-del-angulo', 'Donde la tangente se corta']],
      ej: [
        {
          tipo: 'op', ini: [270, 0], rnd: () => [90 * azar(1, 8), azar(0, 1)],
          make: (a, w) => { const v = w ? RC(a) : RE(a); return {
            q: `Mirá el gráfico del ${w ? 'coseno' : 'seno'}. ¿Cuánto vale en ${a}°?`, ok: v + 1, ops: ['−1', '0', '1'],
            pistas: [a > 360 ? 'Cada 360° se repite. Restale una vuelta.' : `¿Dónde empieza la curva del ${w ? 'coseno' : 'seno'}, en 0°?`, `De 0° a 360° pasa por ${w ? '1; 0; −1; 0 y 1' : '0; 1; 0; −1 y 0'}, cada 90°.`],
            err: [-1, 0, 1].filter(q => q !== v).map(q => [q + 1, (w ? RE(a) : RC(a)) === q ? `Ese es el ${w ? 'seno' : 'coseno'}.` : 'Seguí la curva de a 90°.']),
            por: `En ${a}° la curva ${v ? `está en su ${v > 0 ? 'máximo' : 'mínimo'}` : 'corta el eje'}.` }; }
        },
        {
          tipo: 'num', ini: [25, 0], rnd: () => { let a; do a = azar(10, 85); while (a === 30); return [a, azar(0, 1)]; },
          make: (a, w) => ({
            q: `¿Cuál es el primer ángulo mayor que 360° que tiene el mismo ${w ? 'coseno' : 'seno'} que ${a}°, una vuelta después?`, r: a + 360, u: '°',
            pistas: ['¿Cuánto mide el período?', `{${a} + 360}`],
            err: errs(a + 360, [a + 180, 'Media vuelta después, el signo es el contrario.'], [360 - a, 'Ese es menor que 360°.'], [a + 90, 'El período no es 90°.']),
            por: `El período es 360°: {${a} + 360 = ${a + 360}}.`
          })
        },
        {
          tipo: 'op', ini: [450], rnd: () => [90 * azar(1, 8)],
          make: a => { const e = RC(a) !== 0; return {
            q: `¿Qué pasa con la tangente en ${a}°?`, ok: e ? 0 : 2, ops: ['Vale 0', 'Vale 1', 'No existe'],
            pistas: ['Es el seno dividido el coseno.', `En ${a}°, el coseno vale ${n(RC(a))} y el seno, ${n(RE(a))}.`],
            err: [[e ? 2 : 0, e ? `El coseno vale ${n(RC(a))}: se puede dividir.` : 'El que vale 0 es el coseno, y no se puede dividir por 0.'], [1, 'Vale 1 cuando el seno y el coseno son iguales.']],
            por: e ? `{[0/${n(RC(a))}] = 0}` : 'El coseno vale 0: hay una asíntota.' }; }
        },
        {
          tipo: 'num', ini: [3, 0], rnd: () => [elegir(1, 3, 4, 5, 10), azar(0, 1)],
          make: (k, w) => ({
            q: `Desde 0° hasta ${n(360 * k)}°, con los extremos incluidos, ¿cuántas veces corta el eje el ${w ? 'coseno' : 'seno'}?`, r: w ? 2 * k : 2 * k + 1,
            pistas: ['¿Cada cuántos grados corta?', w ? 'El primer corte está en 90° y sigue cada 180°.' : 'El primer corte está en 0° y sigue cada 180°.'],
            err: errs(w ? 2 * k : 2 * k + 1, [w ? 2 * k + 1 : 2 * k, w ? 'En 0° el coseno vale 1: no corta.' : 'En 0° también corta: contalo.'], [k, 'En cada vuelta corta más de una vez.']),
            por: w ? `Dos por vuelta: {2 · ${k} = ${2 * k}}` : `Dos por vuelta, más el último: {2 · ${k} + 1 = ${2 * k + 1}}`
          })
        },
        {
          tipo: 'txt', q: 'Alguien dice: "el coseno de 60° es la mitad del coseno de 0°, entonces en 30° tiene que valer 0,75". Mirá el gráfico. ¿Es así?',
          modelo: 'No. En 30° el coseno vale 0,87. La curva no es una recta: entre 0° y 60° baja despacio al principio y más rápido después. Por eso en la mitad del camino todavía está más arriba que el promedio.',
          mirar: ['Dice que la curva no es una recta.', 'Compara 0,87 con 0,75.']
        }
      ]
    }),
    conMat({
      id: 'area', t: 'El área de un triángulo con el seno', sec: 'Sección 4.1', pag: '153', antes: ['coseno'],
      meta: 'Calcular el área con dos lados y el ángulo que forman.',
      esencial: [
        ['El área es base por altura, dividido 2.', 'Si no se conoce la altura, se calcula.'],
        ['La altura forma un triángulo rectángulo.', 'Es el cateto opuesto al ángulo C, y el lado {b} es la hipotenusa: mide {b · sen C}.'],
        ['Entonces, el área es {[1/2] · a · b · sen C}.', 'C es el ángulo agudo que forman los lados {a} y {b}.'],
        ['El ángulo tiene que ser el que está entre los dos lados.', 'Con otro ángulo, la altura es otra.']
      ],
      fig: () => { const k = 17, a = 10, b = 7, x0 = 85, y0 = 118, X = x0 + b * k * Math.cos(G(50)), Y = y0 - b * k * Math.sin(G(50)); return svg(340, 148, P([[x0, y0], [x0 + a * k, y0], [X, Y]], 'cl') + L(X, Y, X, y0, 'eje') + recto(X, y0, 9, 1, -1) + ang(x0, y0, 0, 50, 24, '50°', 17) + T(x0 + a * k / 2 + 14, y0 + 20, '10 cm', 'f') + T((x0 + X) / 2 - 10, (y0 + Y) / 2 - 4, '7 cm', 'f der') + T(X + 8, (y0 + Y) / 2 + 6, 'altura', 'izq'), 'Triángulo de base 10 cm con un lado de 7 cm que forma 50° con la base. La altura cae punteada sobre la base'); },
      ejemplo: {
        t: 'Dos lados miden 10 cm y 7 cm, y forman 50°. ¿Cuál es el área?',
        pasos: [
          [`altura = 7 · ${sen('50°')}`, 'Es el cateto opuesto a 50°. La hipotenusa es el lado de 7 cm.'],
          ['7 · 0,766 = 5,362', 'La altura mide unos 5,4 cm.'],
          ['{[10 · 5,362/2] = 26,81}', 'Base por altura, dividido 2.'],
          ['26,8 cm²', 'Redondeado a un decimal.']
        ]
      },
      cuidado: `${fr('10 · 7', 2)} = 35 sería el área si los lados formaran 90°. Con otro ángulo, la altura es menor que 7.`,
      videos: [['una-altura-escondida', 'La altura que falta']],
      ej: [
        {
          tipo: 'num', ini: [10, 6], rnd: () => { let a, b; do { a = azar(4, 16); b = 2 * azar(2, 9); } while (a === 12 && b === 8 || a === 8 && b === 12 || a === b); return [a, b]; },
          make: (a, b) => ({
            q: `Dos lados de un triángulo miden ${a} cm y ${b} cm, y forman 30°. ¿Cuál es el área?`, r: a * b / 4, u: 'cm²',
            pistas: [`¿Cuánto mide la altura sobre el lado de ${a} cm? El seno de 30° es 0,5.`, `La altura es ${n(b / 2)} cm. Falta base por altura, dividido 2.`],
            err: errs(a * b / 4, [a * b / 2, 'Falta un paso: por el seno y dividido 2.'], [a * b, 'Falta el seno y dividir por 2.']),
            por: `{[${a} · ${n(b / 2)}/2] = ${n(a * b / 4)}}`
          })
        },
        {
          tipo: 'num', ini: [9, 14, 65], rnd: () => firme(() => [azar(5, 20), azar(5, 20), elegir(20, 25, 35, 40, 50, 55, 65, 70, 80)], (a, b, g) => a * b * SE(g) / 2, (a, b, g) => a * b * Math.sin(G(g)) / 2),
          make: (a, b, g) => { const v = r1(a * b * SE(g) / 2); return {
            q: `Dos lados de un triángulo miden ${a} m y ${b} m, y forman ${g}°. Calculá el área y redondeá a un decimal.`, r: v, u: 'm²',
            pistas: ['¿Qué altura necesitás?', `{[1/2] · ${a} · ${b} · sen ${g}°}, con {sen ${g}° ≈ ${n(SE(g))}}`],
            err: errs(v, [r1(a * b * SE(g)), 'Falta dividir por 2.'], [r1(a * b * CO(g) / 2), 'La altura es el cateto opuesto: va el seno.'], [a * b / 2, 'Eso valdría con un ángulo de 90°.']),
            por: `{${n(a * b / 2)} · ${n(SE(g))} ≈ ${n(v)}}` }; }
        },
        {
          tipo: 'num', ini: [10, 20], rnd: () => { const a = azar(4, 15); return [a, a * azar(1, 5)]; },
          make: (a, S_) => ({
            q: `Un triángulo tiene ${S_} cm² de área. Un lado mide ${a} cm y forma 30° con otro lado. ¿Cuánto mide ese otro lado?`, r: 4 * S_ / a, u: 'cm',
            pistas: ['Escribí el área con el lado que falta.', `{[1/2] · ${a} · b · 0,5 = ${S_}}`],
            err: errs(4 * S_ / a, [2 * S_ / a, 'Esa es la altura. El lado es la hipotenusa.'], [S_ / a, 'Faltan el ½ de la fórmula y el seno.']),
            por: `La altura es {[2 · ${S_}/${a}] = ${n(2 * S_ / a)}}, y el lado mide el doble.`
          })
        },
        {
          tipo: 'op', ini: [40, 75], rnd: () => { let a, b; do { a = 5 * azar(2, 16); b = 5 * azar(2, 17); } while (Math.abs(a - b) < 10); return [a, b]; },
          make: (a, b) => ({
            q: `Dos triángulos tienen un lado de 8 cm y otro de 11 cm. En el primero forman ${a}° y en el segundo, ${b}°. ¿Cuál tiene más área?`, ok: a > b ? 0 : 1, ops: ['El primero', 'El segundo', 'Tienen la misma'],
            pistas: ['La base es la misma. ¿Qué pasa con la altura?', 'Entre 0° y 90°, el seno crece con el ángulo.'],
            err: [[a > b ? 1 : 0, 'Con un ángulo menor, la altura es menor.'], [2, 'Los lados son iguales, pero la altura cambia con el ángulo.']],
            por: 'Con el ángulo mayor, el seno es mayor y la altura también.'
          })
        },
        {
          tipo: 'txt', q: 'Un triángulo tiene un lado {a = 9} cm, otro {b = 5} cm, y el ángulo opuesto a {b} mide 28°. ¿Se puede calcular el área con {[1/2] · 9 · 5 · sen 28°}?',
          modelo: 'No. La fórmula pide el ángulo que está entre los dos lados, y el de 28° está enfrente del lado de 5 cm. La altura que se calcularía no es la que corresponde a ninguno de esos dos lados. Antes hay que averiguar el ángulo que forman.',
          mirar: ['Dice qué ángulo hace falta.', 'Ubica el de 28° enfrente de un lado.']
        }
      ]
    })
  ],

  diag: [
    { t: 'razones', q: 'En un triángulo rectángulo, el opuesto a α mide 9, el adyacente 40 y la hipotenusa 41. ¿Cuánto vale sen α?', ok: 1, ops: [m(fr(40, 41)), m(fr(9, 41)), m(fr(9, 40))], err: { 0: 'Ese es el coseno.', 2: 'Esa es la tangente.' } },
    { t: 'razones', q: 'Se duplican todos los lados de un triángulo rectángulo. ¿Qué pasa con el seno de α?', ok: 2, ops: ['Se duplica', 'Se multiplica por 4', 'No cambia'], err: { 0: 'Se duplican los dos lados que se dividen: el cociente no cambia.', 1: 'Es un cociente de lados, no un área.' } },
    { t: 'lados', q: 'Conocés α y el adyacente, y buscás el opuesto. ¿Qué razón usás?', ok: 0, ops: ['Tangente', 'Seno', 'Coseno'], err: { 1: 'El seno usa la hipotenusa.', 2: 'El coseno usa la hipotenusa.' } },
    { t: 'lados', q: `La hipotenusa mide 15 y el ángulo, 20°. ¿Cómo se calcula el opuesto?`, ok: 1, ops: [m(`15 ÷ ${sen('20°')}`), m(`15 · ${sen('20°')}`), m(`15 · ${cos('20°')}`)], err: { 0: 'Da más que la hipotenusa.', 2: 'Ese es el adyacente.' } },
    { t: 'relaciones', q: `¿Cuánto da ${m(`sen<sup>2</sup> 37° + cos<sup>2</sup> 37°`)}?`, ok: 2, ops: ['37', 'Hay que usar la calculadora', '1'], err: { 0: 'No depende del ángulo.', 1: 'Da lo mismo para cualquier ángulo agudo.' } },
    { t: 'relaciones', q: `¿Cuál es igual a ${m(sen('28°'))}?`, ok: 0, ops: [m(cos('62°')), m(cos('28°')), m(sen('62°'))], err: { 1: 'Son iguales solo si el ángulo es de 45°.', 2: 'El seno crece con el ángulo.' } },
    { t: 'angulos', q: `¿Para qué sirve la tecla ${m('tan<sup>−1</sup>')}?`, ok: 1, ops: ['Para dividir 1 por la tangente', 'Para encontrar el ángulo si sabés su tangente', 'Para calcular la tangente'], err: { 0: 'Ese −1 no es un exponente.', 2: 'Esa es la tecla tan.' } },
    { t: 'angulos', q: 'Desde una ventana ves un perro en la vereda. ¿Qué ángulo es?', ok: 0, ops: ['De depresión', 'De elevación', 'Recto'], err: { 1: 'Es de elevación si mirás hacia arriba.', 2: 'Se mide desde la horizontal hasta la mirada.' } },
    { t: 'exactos', q: `¿Cuánto vale ${m(sen('30°'))}?`, ok: 2, ops: [m(fr(raiz(3), 2)), m(fr(raiz(2), 2)), m(fr(1, 2))], err: { 0: 'Ese es el de 60°.', 1: 'Ese es el de 45°.' } },
    { t: 'exactos', q: `¿Cuánto vale ${m(tg('45°'))}?`, ok: 0, ops: ['1', m(raiz(3)), m(fr(1, 2))], err: { 1: 'Esa es la de 60°.', 2: 'Con 45° los catetos son iguales.' } },
    { t: 'coseno', q: '¿Cuándo hace falta el teorema del coseno?', ok: 1, ops: ['Con dos catetos', 'Con dos lados y el ángulo agudo entre ellos', 'Con dos ángulos'], err: { 0: 'Con un ángulo recto alcanza Pitágoras.', 2: 'Hacen falta dos lados.' } },
    { t: 'coseno', q: `Dos lados miden 6 y 10 y forman 60°, con ${m(`${cos('60°')} = 0,5`)}. ¿Cuánto vale el cuadrado del tercero?`, ok: 2, ops: ['136', '16', '76'], err: { 0: 'Eso es Pitágoras: falta la corrección.', 1: 'Falta multiplicar el producto por el coseno.' } },
    ...conMat([
    { t: 'ondas', q: '¿Cada cuántos grados se repite el gráfico del seno?', ok: 2, ops: ['90°', '180°', '360°'], err: { 0: 'En 90° llega al máximo. Todavía tiene que bajar.', 1: 'En 180° corta el eje, pero sigue hacia abajo.' } },
    { t: 'ondas', q: '¿Por qué la tangente no existe en 90°?', ok: 0, ops: ['Porque el coseno vale 0', 'Porque el seno vale 1', 'Porque es el máximo'], err: { 1: 'Que el seno valga 1 no molesta. El problema es el denominador.', 2: 'La tangente no tiene máximo.' } },
    { t: 'area', q: 'Dos lados de 6 cm y 10 cm forman 30°. ¿Cuál es el área? El seno de 30° es 0,5.', ok: 1, ops: ['30 cm²', '15 cm²', '60 cm²'], err: { 0: 'Eso sería con un ángulo recto. Falta el seno.', 2: 'Faltan el seno y dividir por 2.' } },
    { t: 'area', q: 'Para calcular el área con dos lados y un ángulo, ¿qué ángulo hace falta?', ok: 0, ops: ['El que forman los dos lados', 'El opuesto al lado mayor', 'Cualquiera de los tres'], err: { 1: 'Con ese no sale la altura sobre ninguno de los dos.', 2: 'La altura depende del ángulo que está entre los dos lados.' } }
    ])
  ],

  examen: [
    { temas: ['razones'], q: ['Un triángulo rectángulo tiene catetos de 12 cm y 35 cm.', ['Calculá la hipotenusa.', 'Calculá el seno, el coseno y la tangente del ángulo menor.', 'Otro triángulo con los mismos ángulos tiene hipotenusa de 111 cm. ¿Cuánto mide su cateto menor?']],
      res: [`<b>a)</b> ${m('144 + 1.225 = 1.369')}: 37 cm.`, `<b>b)</b> El ángulo menor es opuesto al de 12: ${m(`${fr(12, 37)}, ${fr(35, 37)} y ${fr(12, 35)}`)}.`, '<b>c)</b> 111 es el triple de 37: 36 cm.'],
      si: 'Ubica el ángulo menor enfrente del lado menor.', no: 'Intercambiar seno y coseno.' },
    { temas: ['lados'], q: ['Una cinta transportadora de 18 m forma 23° con el piso.', ['¿Hasta qué altura sube?', '¿Cuánto ocupa sobre el piso?']],
      res: [`<b>a)</b> ${m(`18 · ${sen('23°')} ≈ 18 · 0,391 ≈ 7,0`)} m.`, `<b>b)</b> ${m(`18 · ${cos('23°')} ≈ 18 · 0,921 ≈ 16,6`)} m.`],
      si: 'Dibuja el triángulo y nombra los lados.', no: 'Dividir en lugar de multiplicar.' },
    { temas: ['relaciones'], q: [`Un ángulo agudo tiene ${m(`${cos(al)} = ${fr(20, 29)}`)}.`, ['Calculá el seno sin calculadora.', 'Calculá la tangente.', '¿Cuánto vale el seno del otro ángulo agudo del triángulo?']],
      res: [`<b>a)</b> ${m(`1 − ${fr(400, 841)} = ${fr(441, 841)}`)}: el seno es ${m(fr(21, 29))}.`, `<b>b)</b> ${m(`${fr(21, 29)} ÷ ${fr(20, 29)} = ${fr(21, 20)}`)}.`, `<b>c)</b> ${m(fr(20, 29))}: el seno de uno es el coseno del otro.`],
      si: 'Usa la relación con los cuadrados.', no: `Restar ${m(`1 − ${fr(20, 29)}`)}.` },
    { temas: ['angulos'], q: ['Una persona con los ojos a 1,7 m del piso está a 20 m de una torre que mide 16,7 m.', ['¿Cuánto sobresale la torre por encima de sus ojos?', '¿Con qué ángulo de elevación ve la punta?']],
      res: ['<b>a)</b> 15 m.', `<b>b)</b> La tangente es ${m('15 ÷ 20 = 0,75')}, y ${m('tan<sup>−1</sup>(0,75) ≈ 36,9°')}.`],
      si: 'Resta la altura de los ojos antes de calcular.', no: 'Usar 16,7 como cateto.' },
    { temas: ['exactos'], q: ['Sin calculadora.', ['Un triángulo equilátero tiene 22 cm de lado. ¿Cuánto mide su altura?', 'Un cuadrado tiene 7 cm de lado. ¿Cuánto mide su diagonal?', `Comprobá que ${m(`sen<sup>2</sup> 45° + cos<sup>2</sup> 45° = 1`)}.`]],
      res: [`<b>a)</b> ${m(`22 · ${fr(raiz(3), 2)} = 11${raiz(3)}`)} cm.`, `<b>b)</b> ${m(`7${raiz(2)}`)} cm.`, `<b>c)</b> ${m(`${fr(2, 4)} + ${fr(2, 4)} = 1`)}.`],
      si: 'Deja la raíz sin aproximar.', no: 'Contestar solo con decimales.' },
    { temas: ['coseno'], q: [`Dos caminos rectos salen de una plaza y forman 60°. Uno llega a la escuela, a 500 m. El otro, al club, a 800 m. Usá ${m(`${cos('60°')} = 0,5`)}.`, ['¿Qué distancia hay entre la escuela y el club?', '¿Cuánto daría con Pitágoras? ¿Por qué no sirve?']],
      res: [`<b>a)</b> ${m('250.000 + 640.000 − 400.000 = 490.000')}: 700 m.`, '<b>b)</b> Unos 943 m. No sirve porque el ángulo no es recto: los caminos están más cerrados.'],
      si: 'Resta el producto entero y saca la raíz.', no: 'Usar Pitágoras sin mirar el ángulo.' }
  ]
};
})();

CAPS[11].resumen = {
  razones: [
    ['Dividir dos lados', 'En un triángulo rectángulo, al dividir dos lados da un número que depende del ángulo y no del tamaño. Cada división tiene su nombre.', 'En el dibujo: seno {[20/29]}, coseno {[21/29]} y tangente {[20/21]}.', 'sen α = {[opuesto/hipotenusa]}<br>cos α = {[adyacente/hipotenusa]}<br>tg α = {[opuesto/adyacente]}', 'El opuesto no toca el ángulo. El adyacente sí. La hipotenusa está enfrente del ángulo recto.']
  ],
  lados: [
    ['Encontrar un lado', 'Elegís la razón que usa el lado que conocés y el que buscás, y despejás.', 'En el dibujo, x es el opuesto y 10 m, la hipotenusa: {10 · 0,530 = 5,3}. El poste mide unos 5,3 m.', 'opuesto = hipotenusa · sen α<br>adyacente = hipotenusa · cos α<br>opuesto = adyacente · tg α', 'Si buscás el lado que está abajo, dividís. La calculadora tiene que estar en grados.']
  ],
  relaciones: [
    ['Pasar del seno al coseno', 'Los cuadrados del seno y del coseno suman 1. Con uno se consigue el otro.', 'Con seno {[8/17]} y coseno {[15/17]}: {[64/289] + [225/289] = 1}.', 'sen² α + cos² α = 1', 'Son los cuadrados los que suman 1, no las razones.'],
    ['La tangente sale de las otras dos', 'Dividís el seno por el coseno.', '{[8/17] ÷ [15/17] = [8/15]}', 'tg α = {[sen α/cos α]}', ''],
    ['Los dos ángulos agudos se cruzan', 'Lo que para un ángulo es opuesto, para el otro es adyacente.', 'El seno de 28° es igual al coseno de 62°.', 'sen α = cos (90° − α)', '']
  ],
  angulos: [
    ['Encontrar el ángulo', 'Dividís los dos lados que conocés y la calculadora te da el ángulo con sus teclas inversas.', 'Una rampa sube 0,9 m en 7,5 m: {0,9 ÷ 7,5 = 0,12} y {tan^{−1}(0,12) ≈ 6,8°}.', 'Con los dos catetos: {tan^{−1}}.<br>Con opuesto e hipotenusa: {sin^{−1}}.<br>Con adyacente e hipotenusa: {cos^{−1}}.', 'Ese −1 no es un exponente.'],
    ['Mirar hacia arriba o hacia abajo', 'El ángulo se mide desde la horizontal hasta la mirada. El de quien mira desde arriba es igual al de quien mira desde abajo.', 'En el dibujo, los dos son de 26°.', '', 'Hacia arriba se llama elevación. Hacia abajo, depresión.']
  ],
  exactos: [
    ['Los ángulos que se saben sin calculadora', 'Salen de medio cuadrado y de medio triángulo equilátero.', 'En el dibujo, enfrente de 30° hay un lado de 1 y la hipotenusa es 2: el seno es {[1/2]}.', 'sen 30° = cos 60° = {[1/2]}<br>sen 45° = cos 45° = {[√(2)/2]}<br>sen 60° = cos 30° = {[√(3)/2]}<br>tg 45° = 1', 'Con raíz es el valor exacto. El decimal de la calculadora es aproximado.']
  ],
  coseno: [
    ['Pitágoras con una corrección', 'Si el ángulo entre dos lados es agudo, el tercero es más corto que con un ángulo recto. Por eso se resta algo.', 'En el dibujo, {64 + 16 − 2 · 8 · 4 · 0,5 = 48}, y {√(48) ≈ 6,9}.', 'c² = a² + b² − 2ab cos C', 'C es el ángulo agudo entre a y b, y c es el lado de enfrente. Se llama teorema del coseno.']
  ],
  ondas: [
    ['Dos curvas que se repiten', 'El seno y el coseno van de −1 a 1 y vuelven a empezar cada 360°.', 'El seno sale de 0 y llega a 1 en 90°. El coseno sale de 1 y corta el eje en 90°.', '', 'El período de los dos es 360°.'],
    ['La tangente se corta', 'Es el seno dividido el coseno. Donde el coseno vale 0, no existe.', 'En 90° y en 270° tiene asíntotas. En 0°, 180° y 360° vale 0.', '', 'No tiene máximo ni mínimo.']
  ],
  area: [
    ['Área con un ángulo', 'La altura se calcula con el seno del ángulo que forman los dos lados.', 'Con 10 cm, 7 cm y 50°: la altura mide 7 · 0,766 = 5,362 y el área, 26,8 cm².', 'Área = ½ · a · b · sen C, con C agudo entre los lados a y b.', 'Tiene que ser el ángulo que está entre los dos lados.']
  ]
};
CAPS[11].figs = { razones: 0, lados: 0, angulos: 1, exactos: 0, coseno: 0, ondas: 0, area: 0 };
