// Capítulo 2
CAPS[2] = (() => {
const f = (a, b) => fr(a, b), r = raiz, rn = raizn;
const pe = (b, a, c) => `${typeof b === 'number' ? n(b) : b}<sup>${a < 0 ? '−' : ''}${fr(Math.abs(a), c)}</sup>`;       // potencia de exponente fraccionario
const cr = (k, m_) => (k === 1 ? '' : k) + raiz(m_);                                    // 3√2
return {
  num: 2, titulo: 'Radicales y exponente fraccionario', corto: 'radicales', neg: true,
  mapa: [['raiz'], ['props'], ['extraer', 'expo'], ['racional']],
  fuera: `La razón entre los lados de la hoja A4 (sección 4.1, páginas 24 y 25) y por qué se rompe el exponente fraccionario con base negativa (sección 5.1, página 28) no están en esta ruta: si entran, estudialas del libro.`,
  previo: 'Este capítulo usa los <a href="#1/recta">números irracionales</a> y las <a href="#1/cotas">cotas</a> (capítulo 1).',
  pregunta: 'al doblar una hoja A4 por la mitad, la mitad tiene la misma forma. ¿Qué relación tienen los lados?',

  temas: [
    {
      id: 'raiz', t: 'La raíz de cualquier índice', sec: 'Sección 1', pag: '19 y 20', antes: [],
      meta: 'Calcular raíces de cualquier índice y decidir cuántas soluciones tiene una ecuación.',
      esencial: [
        [`${m(`${rn('<i>n</i>', A)}`)} es el número que elevado a la ${N} da ${A}.`, `${m(`${rn(3, 343)} = 7`)}, porque ${m('7<sup>3</sup> = 343')}. El índice es 3 y el radicando, 343.`],
        ['Índice par: el radicando no puede ser negativo.', 'Ningún número elevado a un exponente par da negativo. La raíz es positiva o 0.'],
        ['Índice impar: el radicando puede tener cualquier signo.', `${m(`${rn(3, -343)} = −7`)}`],
        ['La raíz es un solo número. La ecuación puede tener dos soluciones.', `${m(`${xe(4)} = 256`)} tiene dos: 4 y −4. Pero ${m(`${rn(4, 256)} = 4`)}.`]
      ],
      fig: () => ejes({ ex: [-3, 3, 1], ey: [-10, 30, 10], alto: 170, curvas: [[t => t ** 4], [t => 16, -3, 3, 'eje']], puntos: [[-2, 16, '−2', -8], [2, 16, '2', 9]], rot: 'La curva de x a la cuarta toma el valor 16 en −2 y en 2' }),
      ejemplo: {
        t: `¿Cuántas soluciones tienen ${xe(4)} = 256 y ${xe(3)} = −343?`,
        pasos: [
          [`4<sup>4</sup> = 256`, 'Buscamos un número que a la cuarta dé 256.'],
          [`(−4)<sup>4</sup> = 256`, 'Con exponente par, el opuesto también sirve.'],
          [`${x} = 4 o ${x} = −4`, 'La primera tiene dos soluciones.'],
          [`(−7)<sup>3</sup> = −343`, 'Con exponente impar, el signo se conserva.'],
          [`${x} = −7`, 'La segunda tiene una sola.']
        ]
      },
      cuidado: `${m(rn(4, 256))} no es "4 o −4". La raíz de índice par es solo la positiva. Los dos números son las soluciones de la ecuación.`,
      videos: [['exponente-par-o-impar', '¿Dos, una o ninguna?']],
      ej: [
        {
          tipo: 'num', ini: [3, 6], rnd: () => { const k = azar(3, 5); return [k, azar(2, k === 3 ? 9 : 4) * (k % 2 ? elegir(1, -1) : 1)]; },
          make: (k, b) => ({
            q: `¿Cuánto es ${rn(k, b ** k)}?`, r: b,
            pistas: [`¿Qué número elevado a la ${k} da ${n(b ** k)}?`, `Probá con números chicos: ${m(`2<sup>${k}</sup> = ${2 ** k}`)}.`],
            err: [[-b, b > 0 ? 'La raíz es la positiva.' : 'Con exponente impar, el signo se conserva: el radicando es negativo.'], ...(Number.isInteger(b ** k / k) ? [[b ** k / k, `Dividiste por ${k}. Hay que buscar una base.`]] : [])],
            por: `${m(`${pot(b, k)} = ${n(b ** k)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [4, 5], rnd: () => { const k = elegir(2, 4, 6); return [k, azar(2, k === 6 ? 3 : k === 4 ? 6 : 12)]; },
          make: (k, b) => ({
            q: `Resolvé ${m(`${xe(k)} = ${n(b ** k)}`)}.`, r: [-b, b], rot: ['La menor', 'La mayor'],
            pistas: [`¿Qué número positivo elevado a la ${k} da ${n(b ** k)}?`, 'El exponente es par: probá también con el opuesto.'],
            err: [[[b, -b], 'Son esas. La menor es la negativa.'], [[b, b], 'La otra solución es el opuesto.']],
            por: `${m(`${pot(b, k)} = ${n(b ** k)}`)} y ${m(`${pot(-b, k)} = ${n(b ** k)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [6, -20], rnd: () => { let c; do c = azar(-60, 60); while (!c); return [azar(3, 8), c]; },
          make: (k, c) => { const ok = k % 2 ? 1 : c < 0 ? 0 : 2; return {
            q: `¿Cuántas soluciones tiene ${m(`${xe(k)} = ${n(c)}`)}?`, ok, ops: ['Ninguna', 'Una', 'Dos'],
            pistas: ['¿El exponente es par o impar?', `¿El ${n(c)} es positivo o negativo?`],
            err: [0, 1, 2].filter(i => i !== ok).map(i => [i, k % 2 ? 'Con exponente impar hay siempre una sola, del mismo signo.' : c < 0 ? 'Con exponente par, ninguna potencia es negativa.' : 'Con exponente par y un positivo, sirven un número y su opuesto.']),
            por: k % 2 ? 'El exponente es impar: hay una, con cualquier signo.' : c < 0 ? 'El exponente es par: ninguna potencia da negativo.' : 'El exponente es par y el número es positivo: son dos, opuestas.' };
          }
        },
        {
          tipo: 'num', ini: [4, 90], rnd: () => elegir([4, 50], [4, 100], [3, 40], [3, 100], [3, 200], [5, 60], [4, 500], [3, 300], [5, 700]),
          make: (k, c) => { const a = Math.floor(c ** (1 / k)); return {
            q: `¿Entre qué dos enteros seguidos está ${rn(k, c)}?`, r: [a, a + 1], rot: ['Está después de', 'Está antes de'],
            pistas: [`Calculá potencias de exponente ${k}: 2, 3, 4...`, `¿Cuál es la última que no pasa de ${c}?`],
            err: [[[a + 1, a], 'Son esos, pero al revés.'], [[a ** k, (a + 1) ** k], 'Esas son las potencias. Faltan las bases.']],
            por: `${m(`${a}<sup>${k}</sup> = ${n(a ** k)}`)} y ${m(`${a + 1}<sup>${k}</sup> = ${n((a + 1) ** k)}`)}.` };
          }
        },
        {
          tipo: 'txt', q: `Alguien dice: "${m(`${rn(6, -64)}`)} es −2, porque ${m(`${rn(3, -8)}`)} también es −2". ¿Está bien?`,
          modelo: 'No. La raíz cúbica de −8 es −2 porque (−2) a la tercera da −8. Pero (−2) a la sexta da 64, positivo. Ningún número elevado a la sexta da −64, así que esa raíz no existe.',
          mirar: ['Comprueba elevando −2 a la sexta.', 'Distingue el índice par del impar.']
        }
      ]
    },
    {
      id: 'props', t: 'Propiedades de los radicales', sec: 'Sección 2', pag: '20 a 22', antes: ['raiz'],
      meta: 'Multiplicar y dividir raíces, y saber qué no se puede repartir.',
      esencial: [
        ['Producto: con el mismo índice, se multiplican los radicandos.', `${m(`${r(5)} · ${r(20)} = ${r(100)} = 10`)}`],
        ['Cociente: también.', `${m(`${f(r(48), r(3))} = ${r(16)} = 4`)}`],
        ['Raíz de una raíz: se multiplican los índices.', `${m(`${r(rn(3, 729))} = ${rn(6, 729)} = 3`)}`],
        ['¿Por qué? Los dos números tienen la misma potencia.', `${m(`(${r(5)} · ${r(20)})<sup>2</sup> = 5 · 20`)}, y hay un solo número positivo con cuadrado 100.`],
        ['La suma no se reparte.', `${m(`${r(36)} + ${r(64)} = 14`)}, pero ${m(`${r('36 + 64')} = 10`)}.`]
      ],
      fig: () => svg(340, 172, P([[80, 140], [220, 140], [80, 35]]) + recto(80, 140) + T(150, 160, '√64 = 8') + T(70, 92, '√36 = 6', 'der') + T(162, 80, '√100 = 10', 'izq'), 'Triángulo rectángulo de catetos 6 y 8 e hipotenusa 10: ir por los catetos es más largo'),
      ejemplo: {
        t: `Calcular ${rn(3, 9)} · ${rn(3, 24)}`,
        pasos: [
          [`${rn(3, 9)} · ${rn(3, 24)} = ${rn(3, '9 · 24')}`, 'Mismo índice: multiplicamos los radicandos.'],
          [`= ${rn(3, 216)}`, 'Hacemos el producto.'],
          ['= 6', `Porque ${m('6<sup>3</sup> = 216')}.`]
        ]
      },
      cuidado: `${m(`${r(36)} + ${r(64)}`)} no es ${m(r(100))}. En la figura, ir por los dos catetos es más largo que ir por la hipotenusa.`,
      videos: [['raiz-de-una-suma', 'La raíz de una suma']],
      ej: [
        {
          tipo: 'num', ini: [3, 12], rnd: () => elegir([2, 8], [3, 27], [2, 50], [5, 45], [2, 32], [6, 24], [3, 48], [7, 28], [2, 72], [5, 80]),
          make: (a, b) => { const v = Math.sqrt(a * b); return {
            q: `¿Cuánto es ${m(`${r(a)} · ${r(b)}`)}?`, r: v,
            pistas: ['¿Tienen el mismo índice? Entonces podés juntar los radicandos.', m(r(`${a} · ${b}`))],
            err: [[a * b, 'Falta la raíz del producto.'], [a + b, 'Se multiplica, no se suma.']],
            por: `${m(`${r(a)} · ${r(b)} = ${r(a * b)} = ${v}`)}.` };
          }
        },
        {
          tipo: 'num', ini: [98, 2, 2], rnd: () => elegir([80, 5, 2], [108, 3, 2], [250, 2, 3], [128, 2, 2], [192, 3, 3], [150, 6, 2], [320, 5, 3], [245, 5, 2]),
          make: (a, b, k) => { const R0 = z => k === 2 ? r(z) : rn(3, z), v = Math.round((a / b) ** (1 / k)); return {
            q: `¿Cuánto es ${m(f(R0(a), R0(b)))}?`, r: v,
            pistas: ['Escribilo como una sola raíz.', m(R0(f(a, b)))],
            err: [[a / b, 'Falta la raíz del cociente.']],
            por: `${m(`${R0(a / b)} = ${v}`)}.` };
          }
        },
        {
          tipo: 'num', ini: [2, 3, 2], rnd: () => { const a = azar(2, 3), b = azar(2, 4); return [a, b, a * b > 8 ? 1 : elegir(2, 1)]; },
          make: (a, b, c) => { const R0 = (k, z) => k === 2 ? r(z) : rn(k, z); return {
            q: `¿Qué índice tiene ${m(R0(a, R0(b, 7 * c)))} escrita como una sola raíz?`, r: a * b,
            pistas: ['¿A qué potencia hay que elevar para deshacer las dos raíces?', `Primero a la ${a} y después a la ${b}.`],
            err: a + b === a * b ? [] : [[a + b, 'Los índices se multiplican, no se suman.']],
            por: `${m(`${a} · ${b} = ${a * b}`)}: es ${m(rn(a * b, 7 * c))}.` };
          }
        },
        {
          tipo: 'op', ini: [25, 144], rnd: () => elegir([81, 144], [64, 225], [400, 441], [144, 256], [225, 400], [49, 576]),
          make: (a, b) => { const p1 = Math.sqrt(a), q1 = Math.sqrt(b), h = Math.sqrt(a + b); return {
            q: `¿Cuánto es ${m(`${r(a)} + ${r(b)}`)}?`, ok: 1, ops: [`${h}`, `${p1 + q1}`, `${a + b}`],
            pistas: ['Calculá cada raíz por separado.', `${m(`${r(a)} = ${p1}`)}. ¿Y la otra?`],
            err: [[0, `Eso es ${m(r(`${a} + ${b}`))}. La suma no se reparte.`], [2, 'Faltan las raíces.']],
            por: `${m(`${p1} + ${q1} = ${p1 + q1}`)}. En cambio, ${m(`${r(a + b)} = ${h}`)}.` };
          }
        },
        {
          tipo: 'txt', q: `Explicá con cuadrados por qué ${m(`${r(3)} · ${r(7)} = ${r(21)}`)}.`,
          modelo: 'El cuadrado de √3 · √7 es 3 · 7, porque la potencia de un producto se reparte y cada raíz al cuadrado da su radicando. O sea, 21. El cuadrado de √21 también es 21. Hay un solo número positivo con cuadrado 21, así que son iguales.',
          mirar: ['Eleva los dos miembros al cuadrado.', 'Dice que hay un solo positivo con ese cuadrado.']
        }
      ]
    },
    {
      id: 'extraer', t: 'Extraer factores y sumar', sec: 'Sección 3', pag: '22 y 23', antes: ['props'],
      meta: 'Simplificar un radical y juntar los que son semejantes.',
      esencial: [
        ['Buscá un factor que sea un cuadrado y sacalo de la raíz.', `${m(`${r(50)} = ${r('25 · 2')} = 5${r(2)}`)}`],
        ['Si la raíz es cúbica, el factor tiene que ser un cubo.', `${m(`${rn(3, 40)} = ${rn(3, '8 · 5')} = 2${rn(3, 5)}`)}`],
        ['Son semejantes si, simplificados, tienen el mismo índice y el mismo radicando.', ''],
        ['Solo se juntan los semejantes.', `${m(`5${r(2)} + 3${r(2)} = 8${r(2)}`)}. En cambio, ${m(`${r(2)} + ${r(5)}`)} queda así.`]
      ],
      fig: () => { let s = L(8, 40, 332, 40).replace('/>', ` ${PUNTA}/>`); for (let i = 0; i < 9; i++) s += L(16 + i * 37, 35, 16 + i * 37, 45); s += L(16, 26, 201, 26, 'gr') + L(201, 26, 312, 26, 'gr') + L(201, 20, 201, 32) + T(108, 18, '√50 = 5√2', 'f') + T(258, 18, '√18 = 3√2', 'f') + T(164, 64, 'cada tramo mide √2'); return svg(340, 72, s, 'Cinco tramos de raíz de 2 y tres tramos más: ocho en total'); },
      ejemplo: {
        t: `Sumar ${r(50)} + ${r(32)}`,
        pasos: [
          [`${r(50)} = 5${r(2)}`, `50 = 25 · 2 y ${m(`${r(25)} = 5`)}.`],
          [`${r(32)} = 4${r(2)}`, `32 = 16 · 2 y ${m(`${r(16)} = 4`)}.`],
          [`5${r(2)} + 4${r(2)}`, 'Son semejantes: los dos cuentan veces √2.'],
          [`9${r(2)}`, `${r(2)} es factor común: 5 + 4 = 9.`]
        ]
      },
      cuidado: `${m(`${r(50)} + ${r(32)}`)} no es ${m(r(82))}. Primero se simplifica y después se cuentan los iguales.`,
      videos: [['juntar-radicales', 'La misma medida']],
      ej: [
        {
          tipo: 'num', ini: [6, 2], rnd: () => [azar(2, 9), elegir(2, 3, 5, 6, 7, 10)],
          make: (k, q) => ({
            q: `${m(`${r(k * k * q)} = k${r(q)}`)}. ¿Cuánto vale k?`, r: k,
            pistas: [`Escribí ${k * k * q} como un cuadrado por ${q}.`, `${m(`${k * k * q} = ${k * k} · ${q}`)}. ¿Cuál es la raíz del primer factor?`],
            err: [[k * k, 'Ese factor sale de la raíz como su raíz cuadrada.']],
            por: `${m(`${r(`${k * k} · ${q}`)} = ${k}${r(q)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [7, 3, 3], rnd: () => { const a = azar(2, 8); let b; do b = azar(2, 8); while (a === b); return [a, b, elegir(2, 3, 5, 7)]; },
          make: (a, b, q) => ({
            q: `${m(`${r(a * a * q)} + ${r(b * b * q)} = k${r(q)}`)}. ¿Cuánto vale k?`, r: a + b,
            pistas: ['Extraé el factor cuadrado de cada raíz.', m(`${r(a * a * q)} = ${a}${r(q)}`)],
            err: [[a * b, 'Se suman las veces, no se multiplican.'], [a * a + b * b, 'Los cuadrados salen de la raíz como su raíz cuadrada.']],
            por: `${m(`${a}${r(q)} + ${b}${r(q)} = ${a + b}${r(q)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [2, 6, 3, 2, 5], rnd: () => { const c = azar(2, 4), a = azar(3, 6), d = azar(1, 3), b = azar(2, 4); return c * a > d * b ? [c, a, d, b, elegir(2, 3, 5)] : [4, 5, 3, 2, 3]; },
          make: (c, a, d, b, q) => ({
            q: `${m(`${cr(c, a * a * q)} − ${cr(d, b * b * q)} = k${r(q)}`)}. ¿Cuánto vale k?`, r: c * a - d * b,
            pistas: ['Primero simplificá cada raíz. El número de adelante la multiplica.', m(`${cr(c, a * a * q)} = ${c === 1 ? '' : c + ' · '}${a}${r(q)} = ${c * a}${r(q)}`)],
            err: [[a - b, 'Faltó multiplicar por los números que están adelante.']].filter(z => z[0] !== c * a - d * b),
            por: `${m(`${c * a}${r(q)} − ${d * b}${r(q)} = ${c * a - d * b}${r(q)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [2, 3, 5, 7], rnd: () => { const [q, w] = mezclar([2, 3, 5, 6, 7]); return [q, azar(2, 5), azar(2, 6), w]; },
          make: (q, a, b, w) => ({
            q: `¿Cuál de estos radicales es semejante a ${m(r(a * a * q))}?`, ok: 1, ops: [m(r(a * a * w)), m(r((b + 5) ** 2 * q)), m(rn(3, a * a * q))],
            pistas: ['Simplificá cada uno.', `${m(`${r(a * a * q)} = ${a}${r(q)}`)}. ¿Cuál tiene también ${r(q)}?`],
            err: [[0, `Da ${m(`${a}${r(w)}`)}: el radicando es otro.`], [2, 'El índice es otro.']],
            por: `${m(`${r((b + 5) ** 2 * q)} = ${b + 5}${r(q)}`)}.`
          })
        },
        {
          tipo: 'txt', q: `Un cuadrado tiene 45 cm² y otro, 80 cm². Alguien pone los lados uno a continuación del otro y dice que el tramo mide ${m(`${r(125)} cm`)}. ¿Es cierto? ¿Cuánto mide?`,
          modelo: 'No. Los lados son √45 = 3√5 y √80 = 4√5. Juntos miden 7√5 cm, unos 15,65 cm. √125 es 5√5, unos 11,18 cm. Se suman los tramos, no las áreas.',
          mirar: ['Simplifica las dos raíces.', 'Obtiene 7√5.']
        }
      ]
    },
    {
      id: 'expo', t: 'Exponente fraccionario', sec: 'Sección 5', pag: '26 a 29', antes: ['props'],
      meta: 'Pasar de una potencia con exponente fraccionario a una raíz, y calcular.',
      esencial: [
        ['El denominador es el índice de la raíz. El numerador, el exponente.', `${m(`${pe(A, '<i>m</i>', '<i>n</i>').replace('NaN', '<i>m</i>')} = ${rn('<i>n</i>', `${A}<sup><i>m</i></sup>`)}`)}, con base positiva.`],
        ['Conviene hacer primero la raíz.', `${m(`${pe(1000, 2, 3)} = (${rn(3, 1000)})<sup>2</sup> = 10<sup>2</sup> = 100`)}`],
        ['Exponente negativo: el inverso.', `${m(`${pe(1000, -2, 3)} = ${f(1, 100)}`)}`],
        ['Valen las mismas propiedades de siempre.', `Al multiplicar potencias de igual base, los exponentes se suman: ${m(`${pe(A, 1, 2)} · ${pe(A, 1, 4)} = ${pe(A, 3, 4)}`)}.`],
        ['Se eligió así para que esas propiedades sigan valiendo.', `${m(`(${pe(1000, 1, 3)})<sup>3</sup>`)} tiene que dar 1.000.`]
      ],
      fig: () => { let s = ''; const e = [['0', 1], ['1/4', 3], ['2/4', 9], ['3/4', 27], ['1', 81]]; e.forEach(([t, v], i) => { const X0 = 14 + i * 62, h = 18 + i * 24; s += R(X0, 146 - h, 62, h, i % 2 ? 'cl' : 'b') + T(X0 + 31, 138 - h, v, 'f'); s += /\//.test(t) ? frs(X0 + 31, 164, ...t.split('/')) : T(X0 + 31, 168, t); }); return svg(340, 188, s, 'Escalera de potencias de 81: cada cuarto de exponente multiplica por 3'); },
      ejemplo: {
        t: `Calcular ${pe(81, 3, 4)}`,
        pasos: [
          [`${pe(81, 3, 4)} = (${rn(4, 81)})<sup>3</sup>`, 'El 4 es el índice y el 3, el exponente.'],
          [`${rn(4, 81)} = 3`, `Porque ${m('3<sup>4</sup> = 81')}.`],
          ['3<sup>3</sup> = 27', 'Elevamos al cubo.'],
          ['27', 'En la escalera, son tres escalones: 3 · 3 · 3.']
        ]
      },
      cuidado: `${m(pe(81, 3, 4))} no es ${m(`81 · ${f(3, 4)}`)}. Un exponente no multiplica a la base.`,
      videos: [['pasos-del-exponente', 'Exponentes que no son enteros']],
      ej: [
        {
          tipo: 'num', ini: [25, 3, 2], rnd: () => elegir([49, 3, 2], [32, 3, 5], [216, 2, 3], [16, 5, 4], [36, 3, 2], [1000, 4, 3], [64, 5, 6], [243, 2, 5], [343, 2, 3], [625, 3, 4]),
          make: (b, a, k) => { const v = Math.round(b ** (1 / k)); return {
            q: `¿Cuánto es ${pe(b, a, k)}?`, r: v ** a,
            pistas: [`¿Cuál es el índice de la raíz? ¿Y el exponente?`, `Empezá por ${m(k === 2 ? r(b) : rn(k, b))}.`],
            err: [[v, `Falta elevar a la ${a}.`], [b * a / k, 'Multiplicaste la base por el exponente.']].filter(z => Math.abs(z[0] * 1e4 % 1) < 1e-6 || z[0] === v),
            por: `${m(`${k === 2 ? r(b) : rn(k, b)} = ${v}`)} y ${m(`${v}<sup>${a}</sup> = ${n(v ** a)}`)}.` };
          }
        },
        {
          tipo: 'num', ini: [49, 1, 2], rnd: () => elegir([27, 1, 3], [16, 3, 4], [36, 1, 2], [32, 2, 5], [64, 1, 3], [81, 1, 4], [4, 5, 2], [216, 1, 3]),
          make: (b, a, k) => { const v = Math.round(b ** (1 / k)) ** a; return {
            q: `¿Cuánto es ${pe(b, -a, k)}? Escribilo como fracción.`, r: F(1, v),
            pistas: ['¿Qué indica el signo menos del exponente?', `Calculá ${m(pe(b, a, k))} y tomá el inverso.`],
            err: [[v, 'Falta tomar el inverso.'], [-v, 'El exponente negativo no cambia el signo: indica el inverso.']],
            por: `${m(`${pe(b, a, k)} = ${v}`)} y su inverso es ${m(f(1, v))}.` };
          }
        },
        {
          tipo: 'op', ini: [2, 5], rnd: () => { const k = azar(3, 7); let a; do a = azar(2, k + 2); while (mcd(a, k) > 1); return [a, k]; },
          make: (a, k) => ({
            q: `¿Cómo se escribe ${m(rn(k, xe(a)))} con exponente fraccionario?`, ok: 2, ops: [m(pe(x, k, a)), m(pe(x, 1, a * k)), m(pe(x, a, k))],
            pistas: ['¿Dónde va el índice de la raíz?', 'El índice es el denominador.'],
            err: [[0, 'Están al revés: el índice va abajo.'], [1, 'Eso es una raíz de otra raíz.']],
            por: `Índice ${k} abajo, exponente ${a} arriba.`
          })
        },
        {
          tipo: 'num', ini: [1, 3, 1, 5], rnd: () => elegir([1, 2, 1, 5], [2, 3, 1, 4], [1, 4, 1, 3], [3, 4, 1, 5], [2, 5, 1, 2], [1, 6, 3, 4]),
          make: (a, b, c, d) => { const s = a * d + c * b, t = b * d, g = mcd(s, t); return {
            q: `${m(`${pe(x, a, b)} · ${pe(x, c, d)}`)} es una sola potencia de ${x}. ¿Cuál es su exponente?`, r: F(s / g, t / g, 1),
            pistas: ['Las bases son iguales. ¿Qué se hace con los exponentes?', m(`${f(a, b)} + ${f(c, d)}`)],
            err: [[F(a * c, b * d), 'Los exponentes se suman. Se multiplican en la potencia de una potencia.'], [F(a + c, b + d), 'Para sumar fracciones hace falta un denominador común.']].filter(z => Math.abs(z[0].a / z[0].b - s / t) > 1e-9),
            por: `${m(`${f(a, b)} + ${f(c, d)} = ${f(a * d, t)} + ${f(c * b, t)} = ${f(s, t)}`)}.` };
          }
        },
        {
          tipo: 'txt', q: `¿Por qué se decidió que ${m(pe(100, 1, 2))} sea 10 y no 50?`,
          modelo: 'Porque queremos que la potencia de una potencia siga valiendo. Al elevar 100 a un medio al cuadrado, los exponentes se multiplican y tiene que dar 100 a la 1, que es 100. El número positivo que al cuadrado da 100 es 10. Con 50 daría 2.500.',
          mirar: ['Eleva la propuesta al cuadrado.', 'Nombra la propiedad que se quiere conservar.']
        }
      ]
    },
    {
      id: 'racional', t: 'Racionalización de denominadores', sec: 'Sección 4', pag: '23 a 25', antes: ['extraer'],
      meta: 'Escribir una fracción sin raíces en el denominador, sin cambiar su valor.',
      esencial: [
        ['Racionalizar es quitar la raíz del denominador.', 'El valor no cambia: solo cambia la escritura.'],
        ['Se multiplica arriba y abajo por la misma raíz.', `Es multiplicar por 1: ${m(`${f(r(7), r(7))} = 1`)}.`],
        ['En el denominador, la raíz desaparece.', `${m(`${r(7)} · ${r(7)} = 7`)}`],
        ['Al final, simplificá.', `${m(`${f(`14${r(7)}`, 7)} = 2${r(7)}`)}`]
      ],
      ejemplo: {
        t: `Racionalizar ${f(10, r(2))}`,
        pasos: [
          [`${f(10, r(2))} · ${f(r(2), r(2))}`, 'Multiplicamos por una escritura de 1.'],
          [`${f(`10${r(2)}`, 2)}`, `${r(2)} · ${r(2)} = 2.`],
          [`5${r(2)}`, 'Simplificamos 10 y 2.'],
          ['7,07…', `Comprobamos: ${m('10 ÷ 1,4142…')} y ${m('5 · 1,4142…')} dan lo mismo.`]
        ]
      },
      cuidado: `Elevar arriba y abajo al cuadrado sí cambia el número: ${m(f(10, r(2)))} pasaría a ser ${m(`${f(100, 2)} = 50`)}.`,
      videos: [['doblar-la-hoja', 'La hoja que no cambia de forma']],
      ej: [
        {
          tipo: 'num', ini: [15, 3], rnd: () => { const q = elegir(2, 3, 5, 6, 7, 11); return [q * azar(2, 7), q]; },
          make: (a, q) => ({
            q: `${m(`${f(a, r(q))} = k${r(q)}`)}. ¿Cuánto vale k?`, r: a / q,
            pistas: [`Multiplicá arriba y abajo por ${r(q)}.`, `Queda ${m(f(`${a}${r(q)}`, q))}. Falta simplificar.`],
            err: [[a, `Falta dividir por ${q}: el denominador no desaparece.`], [a * q, `El ${q} divide, no multiplica.`]],
            por: `${m(`${f(a, r(q))} = ${f(`${a}${r(q)}`, q)} = ${a / q === 1 ? '' : a / q}${r(q)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [4, 7], rnd: () => { const q = elegir(3, 5, 7, 11, 13); let a; do a = azar(2, 9); while (a % q === 0); return [a, q]; },
          make: (a, q) => ({
            q: `¿Cuál es igual a ${m(f(a, r(q)))}?`, ok: 0, ops: [m(f(`${a}${r(q)}`, q)), m(f(a, q)), m(f(a * a, q))],
            pistas: ['¿Por qué número hay que multiplicar arriba y abajo?', `Con ${r(q)}, el denominador pasa a ser ${q}.`],
            err: [[1, `Solo cambiaste el denominador: también hay que multiplicar arriba.`], [2, 'Elevar arriba y abajo al cuadrado cambia el número.']],
            por: `${m(`${f(a, r(q))} · ${f(r(q), r(q))} = ${f(`${a}${r(q)}`, q)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [2, 5], rnd: () => [azar(2, 6), elegir(2, 3, 5, 7)],
          make: (c, q) => ({
            q: `Al racionalizar ${m(f(1, `${c}${r(q)}`))} queda ${m(f(r(q), 'k'))}. ¿Cuánto vale k?`, r: c * q,
            pistas: [`Alcanza con multiplicar arriba y abajo por ${r(q)}.`, m(`${c}${r(q)} · ${r(q)} = ${c} · ${q}`)],
            err: [[q, `El ${c} sigue en el denominador.`], [c * c * q, `Eso es el cuadrado de todo el denominador. Alcanza con multiplicar por ${r(q)}.`]],
            por: `${m(`${f(r(q), `${c} · ${q}`)} = ${f(r(q), c * q)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [6, 3], rnd: () => { const q = elegir(2, 3, 5, 7); return [q * azar(2, 4), q]; },
          make: (a, q) => ({
            q: `¿Cuál es mayor, ${m(f(a, r(q)))} o ${m(`${a / q}${r(q)}`)}?`, ok: 2, ops: [m(f(a, r(q))), m(`${a / q}${r(q)}`), 'Son iguales'],
            pistas: ['Racionalizá el primero.', m(f(`${a}${r(q)}`, q))],
            err: [[0, 'Tener una raíz abajo no lo hace mayor. Racionalizá y compará.'], [1, 'Tener la raíz arriba no lo hace mayor. Racionalizá el otro y compará.']],
            por: `${m(`${f(a, r(q))} = ${f(`${a}${r(q)}`, q)} = ${a / q}${r(q)}`)}: son dos escrituras del mismo número.`
          })
        },
        {
          tipo: 'txt', q: `¿Por qué multiplicar arriba y abajo por ${m(r(13))} no cambia una fracción, y sumar ${m(r(13))} arriba y abajo sí?`,
          modelo: 'Multiplicar arriba y abajo por √13 es multiplicar la fracción por √13 sobre √13, que vale 1. Multiplicar por 1 no cambia nada. Sumar no es multiplicar por 1: por ejemplo, un medio con 1 sumado arriba y abajo da dos tercios.',
          mirar: ['Dice que se multiplica por 1.', 'Da un ejemplo de que sumar cambia el valor.']
        }
      ]
    }
  ],

  diag: [
    { t: 'raiz', q: `¿Cuántas soluciones tiene ${m(`${xe(4)} = 1.296`)}?`, ok: 1, ops: ['Una: 6', 'Dos: 6 y −6', 'Cuatro'], err: { 0: 'Con exponente par, −6 también sirve.', 2: 'La cantidad no es el exponente: solo hay un positivo y su opuesto.' } },
    { t: 'raiz', q: `¿Cuánto es ${m(rn(3, -27))}?`, ok: 2, ops: ['No existe', '−9', '−3'], err: { 0: 'Con índice impar, el radicando puede ser negativo.', 1: 'Dividiste por 3. Buscá un número que al cubo dé −27.' } },
    { t: 'props', q: `¿Cuánto es ${m(`${r(6)} · ${r(54)}`)}?`, ok: 0, ops: ['18', '324', m(r(60))], err: { 1: 'Falta sacar la raíz del producto.', 2: 'Los radicandos se multiplican, no se suman.' } },
    { t: 'props', q: `¿Cuál de estas igualdades es falsa?`, ok: 1, ops: [m(`${r(3)} · ${r(5)} = ${r(15)}`), m(`${r(3)} + ${r(5)} = ${r(8)}`), m(`${f(r(15), r(5))} = ${r(3)}`)], err: { 0: 'Es verdadera: el producto se reparte.', 2: 'Es verdadera: el cociente se reparte.' } },
    { t: 'extraer', q: `¿Cómo queda ${m(r(72))} simplificado?`, ok: 2, ops: [m(`36${r(2)}`), m(`2${r(18)}`), m(`6${r(2)}`)], err: { 0: 'El 36 sale de la raíz como 6.', 1: 'Vale lo mismo, pero todavía se puede sacar un 3.' } },
    { t: 'extraer', q: `¿Cuánto es ${m(`${r(45)} + ${r(5)}`)}?`, ok: 0, ops: [m(`4${r(5)}`), m(r(50)), m(`3${r(10)}`)], err: { 1: 'La suma no se reparte.', 2: `Los tramos son de ${r(5)}: no cambia el radicando.` } },
    { t: 'expo', q: `¿Cuánto es ${m(pe(100, 3, 2))}?`, ok: 1, ops: ['150', '1.000', '10'], err: { 0: 'Multiplicaste la base por el exponente.', 2: 'Esa es la raíz. Falta elevar al cubo.' } },
    { t: 'expo', q: `¿Cómo se escribe ${m(rn(5, `${A}<sup>3</sup>`))} como potencia?`, ok: 0, ops: [m(pe(A, 3, 5)), m(pe(A, 5, 3)), m(`${A}<sup>15</sup>`)], err: { 1: 'El índice va en el denominador.', 2: 'La raíz no multiplica el exponente: lo divide.' } },
    { t: 'racional', q: `¿Cuál es igual a ${m(f(8, r(2)))}?`, ok: 2, ops: ['4', m(`8${r(2)}`), m(`4${r(2)}`)], err: { 0: `Dividiste por 2, no por ${r(2)}.`, 1: 'Falta dividir por 2.' } },
    { t: 'racional', q: `Para quitar la raíz de ${m(f(3, r(11)))}, ¿qué se hace?`, ok: 1, ops: ['Elevar arriba y abajo al cuadrado', `Multiplicar arriba y abajo por ${r(11)}`, `Multiplicar solo abajo por ${r(11)}`], err: { 0: 'Eso cambia el valor del número.', 2: 'Así cambia el valor: hay que multiplicar también arriba.' } }
  ],

  examen: [
    { temas: ['raiz'], q: ['Resolvé cada ecuación. Decí cuántas soluciones tiene y por qué.', [m(`${xe(3)} = 512`), m(`${xe(4)} = 2.401`), m(`${xe(6)} = −1`)]],
      res: [`<b>a)</b> ${m(`${x} = 8`)}. Una sola: el exponente es impar.`, `<b>b)</b> ${m(`${x} = 7`)} o ${m(`${x} = −7`)}. Dos: el exponente es par y el número, positivo.`, '<b>c)</b> Ninguna: una potencia de exponente par no es negativa.'],
      si: 'Relaciona la cantidad con el exponente y el signo.', no: 'En b, dar solo el 7.' },
    { temas: ['props'], q: ['Calculá sin calculadora.', [m(`${r(8)} · ${r(18)}`), m(f(rn(3, 500), rn(3, 4))), m(r(r(10000)))]],
      res: [`<b>a)</b> ${m(`${r(144)} = 12`)}.`, `<b>b)</b> ${m(`${rn(3, 125)} = 5`)}.`, `<b>c)</b> ${m(`${r(100)} = 10`)}. También es la raíz cuarta de 10.000.`],
      si: 'Junta los radicandos antes de calcular.', no: 'En c, sumar los índices y no notar que no da.' },
    { temas: ['extraer'], q: ['Un terreno cuadrado tiene 48 m² y otro, 108 m².', ['Escribí los lados simplificados.', '¿Cuánto mide el perímetro de cada uno?', '¿Cuánto más largo es un lado que el otro?']],
      res: [`<b>a)</b> ${m(`${r(48)} = 4${r(3)}`)} m y ${m(`${r(108)} = 6${r(3)}`)} m.`, `<b>b)</b> ${m(`16${r(3)}`)} m y ${m(`24${r(3)}`)} m.`, `<b>c)</b> ${m(`6${r(3)} − 4${r(3)} = 2${r(3)}`)} m.`],
      si: 'Los radicales quedan con el mismo radicando.', no: `En c, escribir ${m(r(60))}.` },
    { temas: ['racional', 'extraer'], q: ['Trabajá con fracciones que tienen una raíz abajo.', [`Racionalizá ${m(f(21, r(7)))} y ${m(f(5, `2${r(5)}`))}.`, `¿Cuál es mayor, ${m(f(21, r(7)))} o ${m(r(60))}?`]],
      res: [`<b>a)</b> ${m(`${f(`21${r(7)}`, 7)} = 3${r(7)}`)} y ${m(`${f(`5${r(5)}`, 10)} = ${f(r(5), 2)}`)}.`, `<b>b)</b> ${m(`3${r(7)} = ${r('9 · 7')} = ${r(63)}`)}. Es mayor que ${m(r(60))}.`],
      si: 'En b compara dos raíces solas.', no: 'Cambiar el denominador sin multiplicar arriba.' },
    { temas: ['expo'], q: ['Calculá. Mostrá la raíz que usás.', [m(pe(121, 1, 2)), m(pe(64, 2, 3)), m(pe(256, 3, 4)), m(pe(25, -1, 2))]],
      res: [`<b>a)</b> ${m(`${r(121)} = 11`)}.`, `<b>b)</b> ${m(`(${rn(3, 64)})<sup>2</sup> = 4<sup>2</sup> = 16`)}.`, `<b>c)</b> ${m(`(${rn(4, 256)})<sup>3</sup> = 4<sup>3</sup> = 64`)}.`, `<b>d)</b> ${m(f(1, 5))}.`],
      si: 'Usa el denominador como índice.', no: 'En d, contestar −5.' },
    { temas: ['expo', 'props'], q: [`Un cultivo se multiplica por 16 en 4 horas. En cada hora se multiplica por el mismo número.`, ['¿Por cuánto se multiplica en una hora? Escribilo como potencia de 16.', '¿Y en 3 horas?', '¿Por qué no se multiplica por 4 en una hora?']],
      res: [`<b>a)</b> ${m(`${pe(16, 1, 4)} = ${rn(4, 16)} = 2`)}.`, `<b>b)</b> ${m(`${pe(16, 3, 4)} = 2<sup>3</sup> = 8`)}.`, '<b>c)</b> Porque en 4 horas serían 4 · 4 · 4 · 4 = 256 y no 16. Los factores se multiplican, no se suman.'],
      si: 'Comprueba multiplicando las cuatro horas.', no: 'Dividir 16 por 4.' }
  ]
};
})();

CAPS[2].resumen = {
  raiz: [
    ['Qué es una raíz', 'Es buscar la base. La raíz cúbica pregunta qué número elevado al cubo da eso; la cuarta, qué número elevado a la cuarta.', '{^3√(343) = 7}, porque {7^3 = 343}.', '{^{n}√(a) = b} quiere decir {b^n = a}.', 'El número chico es el índice. Si no se escribe, es 2.'],
    ['¿Una, dos o ninguna?', 'Con exponente par, un número y su opuesto dan la misma potencia, y nunca da negativo. Con exponente impar, el signo se conserva.', '{x^4 = 16}: 2 y −2.<br>{x^3 = −343}: solo −7.<br>{x^4 = −16}: ninguna.', '', 'La raíz de índice par es solo la positiva: {^4√(16) = 2}.']
  ],
  props: [
    ['Multiplicar y dividir raíces', 'Si tienen el mismo índice, podés juntar todo en una sola raíz.', '{√(5) · √(20) = √(100) = 10}<br>{[√(48)/√(3)] = √(16) = 4}', '{√(a) · √(b) = √(a · b)}<br>{√(a) ÷ √(b) = √(a ÷ b)}', 'Vale con cualquier índice, con {a} y {b} no negativos ({b} no puede ser 0 si divide).'],
    ['Raíz de una raíz', 'Queda una sola raíz. Los índices se multiplican.', 'La raíz cuadrada de la raíz cúbica de 729 es la raíz sexta de 729, que es 3.', m(`${raizn('<i>m</i>', raizn('<i>n</i>', A))} = ${raizn('<i>mn</i>', A)}`), 'Con {a} no negativo.'],
    ['La suma no se reparte', 'No se pueden juntar los radicandos de una suma.', '{√(36) + √(64) = 6 + 8 = 14}<br>{√(36 + 64) = √(100) = 10}', '', 'Son los lados de un triángulo rectángulo: por los catetos se camina más.']
  ],
  extraer: [
    ['Sacar un número de la raíz', 'Escribí el radicando como un cuadrado por otro número. El cuadrado sale como su raíz.', '{√(50) = √(25 · 2) = 5√(2)}', 'Si {a ≥ 0}: {√(a^2 · b) = a√(b)}.', 'En una raíz cúbica tiene que ser un cubo: {^3√(40) = ^3√(8 · 5) = 2 · ^3√(5)}.'],
    ['Sumar raíces', 'Simplificá cada una. Si queda la misma raíz, contá cuántas hay.', '{√(50) + √(18) = 5√(2) + 3√(2) = 8√(2)}', '{a√(c) + b√(c) = (a + b)√(c)}', 'Si quedan raíces distintas, como {√(2) + √(5)}, no se juntan.']
  ],
  expo: [
    ['Un exponente que es una fracción', 'El número de abajo es el índice de la raíz. El de arriba, el exponente.', 'Para 81 elevado a tres cuartos: la raíz cuarta de 81 es 3, y {3^3 = 27}.', '{a^{[m/n]} = ^{n}√(a^m)}', 'La base tiene que ser positiva.'],
    ['Exponente negativo', 'Es el inverso: 1 dividido por la potencia con exponente positivo.', '{1.000^{[2/3]} = 100}, así que {1.000^{−[2/3]} = [1/100]}.', '{a^{−r} = [1/a^r]}', 'El resultado no es negativo.'],
    ['Las propiedades siguen valiendo', 'Con la misma base: al multiplicar, los exponentes se suman. En la potencia de una potencia, se multiplican.', '{a^{[1/2]} · a^{[1/4]} = a^{[3/4]}}', '{a^r · a^s = a^{r + s}}<br>{(a^r)^s = a^{r · s}}', '']
  ],
  racional: [
    ['Quitar la raíz de abajo', 'Multiplicá arriba y abajo por esa misma raíz. Es multiplicar por 1: el número no cambia.', '{[10/√(2)] = [10√(2)/2] = 5√(2)}', 'Si {b > 0}: {[a/√(b)] = [a√(b)/b]}.', 'Se llama racionalizar. No sirve elevar al cuadrado arriba y abajo: eso cambia el número.']
  ]
};
CAPS[2].figs = { raiz: 1, props: 2, extraer: 1, expo: 0 };
