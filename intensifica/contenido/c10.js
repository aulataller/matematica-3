// Capítulo 10
CAPS[10] = (() => {
const y_ = '<i>y</i>', k_ = '<i>k</i>';
const nz = (a, b) => { let v; do v = azar(a, b); while (!v); return v; };
const fz = (a, b) => (a * b < 0 ? '−' : '') + simple(Math.abs(a), Math.abs(b));
return {
  num: 10, titulo: 'Homotecia y semejanza: áreas y volúmenes', corto: 'homotecia y semejanza', neg: true,
  mapa: [['homotecia'], ['negativa', 'semejanza'], ['areas'], ['baricentro']],
  fuera: 'La prueba de que una homotecia multiplica las distancias (sección 1, páginas 137 y 138) y las cuatro copias que arman el doble (sección 4.1, páginas 143 y 144) no están en esta ruta: si entran, estudialas del libro.',
  previo: 'Este capítulo usa el teorema de Tales y los triángulos semejantes (Matemática 2), que el libro recuerda en la sección 1, y las <a href="#8/trasladar">isometrías</a> (capítulo 8).',
  pregunta: 'un pintor amplía un dibujo para que cada medida sea el triple. ¿Cuánta más pintura necesita?',

  temas: [
    {
      id: 'homotecia', t: 'Homotecia', sec: 'Sección 1', pag: '137 y 138', antes: [],
      meta: 'Ampliar o reducir una figura desde un punto.',
      esencial: [
        ['Hay un centro O y una razón.', `Cada punto se corre sobre la semirrecta que sale de O y pasa por él.`],
        [`La distancia a O se multiplica por la razón ${k_}.`, `Más que 1, amplía. Entre 0 y 1, reduce.`],
        ['Todas las distancias se multiplican por la razón.', 'Los ángulos no cambian y cada lado queda paralelo al original.'],
        [`Con centro en el origen, ${m(par(x, y_))} va a ${m(`(${k_}${x}; ${k_}${y_})`)}.`, 'Se multiplican las dos coordenadas.']
      ],
      fig: () => ejes({ ex: [-1, 9, 1], ey: [-1, 7, 1], alto: 200, fondo: capas(pol([[1, 1], [4, 1], [2, 3]], 'g'), (X, Y) => P([[2, 2], [8, 2], [4, 6]].map(([a, b]) => [X(a), Y(b)]), 'nada gr')), guias: [[0, 0, 8, 2], [0, 0, 4, 6], [0, 0, 2, 2]], puntos: [[0, 0, 'O', -8, 16], [4, 1, 'A', 6, 14], [8, 2, "A'", 6, 14]], rot: 'Un triángulo y su ampliado al doble desde el origen. Cada vértice, su imagen y O están alineados' }),
      ejemplo: {
        t: "Con centro en el origen, A(6; 4) va a A'(9; 6). ¿Cuál es la razón y a dónde va B(−2; 8)?",
        pasos: [
          [`${fr(9, 6)} = ${fr(3, 2)}`, 'Dividimos la imagen por el original.'],
          [`${fr(6, 4)} = ${fr(3, 2)}`, 'Con la otra coordenada da lo mismo: es una homotecia.'],
          [`${fr(3, 2)} · (−2) = −3`, 'La primera coordenada de la imagen de B.'],
          [`${fr(3, 2)} · 8 = 12`, 'La segunda.'],
          ["B'(−3; 12)", 'Amplía, porque la razón es mayor que 1.']
        ]
      },
      cuidado: `Se multiplica, no se suma. Sumar lo mismo a las coordenadas corre la figura, pero no la amplía.`,
      videos: [['ampliar-con-rayos', 'Ampliar desde un punto']],
      ej: [
        {
          tipo: 'num', ini: [3, -2, 5], rnd: () => [azar(2, 6), nz(-7, 7), nz(-7, 7)],
          make: (k, a, b) => ({
            q: `Con centro en el origen y razón ${k}, ¿a dónde va ${m(par(a, b))}?`, r: [k * a, k * b], rot: ['x', 'y'],
            pistas: ['¿Qué se hace con cada coordenada?', `La primera es ${m(`${k} · ${p(a)}`)}.`],
            err: [[[k + a, k + b], 'Se multiplica, no se suma.'], [[k * a, b], 'Se multiplican las dos coordenadas.']].filter(e => e[0][0] !== k * a || e[0][1] !== k * b),
            por: `${m(`${k} · ${p(a)} = ${n(k * a)}`)} y ${m(`${k} · ${p(b)} = ${n(k * b)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [8, 6, 5, 2], rnd: () => { let a, b; do { a = azar(1, 9); b = azar(1, 9); } while (a === b || mcd(a, b) > 1); const u = azar(1, 4), v = azar(1, 4); return [b * u, b * v === b * u ? b * (v + 1) : b * v, a, b]; },
          make: (u, v, a, b) => ({
            q: `Una homotecia con centro en el origen lleva ${m(par(u, v))} a ${m(par(u * a / b, v * a / b))}. ¿Cuál es la razón? Podés escribir una fracción.`, r: F(a, b),
            pistas: ['¿Por cuánto se multiplicó cada coordenada?', `Dividí: ${m(fr(u * a / b, u))}.`],
            err: [[b / a, 'Al revés: se divide la imagen por el original.'], [u * a / b - u, 'Se busca por cuánto se multiplicó, no cuánto se sumó.']].filter(e => Math.abs(e[0] - a / b) > 1e-9),
            por: m(`${fr(u * a / b, u)} = ${simple(a, b)}`)
          })
        },
        {
          tipo: 'num', ini: [12, 0.75], rnd: () => { const k = elegir(.25, .5, .75, 1.5, 2.5, 3.5); return [4 * azar(2, 12), k]; },
          make: (l, k) => ({
            q: `Un lado mide ${l} cm. ¿Cuántos cm mide su imagen por una homotecia de razón ${n(k)}?`, r: l * k,
            pistas: ['¿La figura se amplía o se reduce?', m(`${l} · ${n(k)}`)],
            err: [[l / k, 'Se multiplica por la razón.'], [l + k, 'Se multiplica, no se suma.']].filter(e => Math.abs(e[0] - l * k) > 1e-9),
            por: `${m(`${l} · ${n(k)} = ${n(l * k)}`)}: ${k > 1 ? 'amplía' : 'reduce'}.`
          })
        },
        {
          tipo: 'op', ini: [65], rnd: () => [azar(20, 88)],
          make: a => ({
            q: `Un triángulo tiene un ángulo de ${a}°. Se amplía con razón 2. ¿Cuánto mide ese ángulo en la imagen?`, ok: 0, ops: [`${a}°`, `${2 * a}°`, 'Depende del centro'],
            pistas: ['¿Qué pasa con las direcciones de los lados?', 'Cada lado queda paralelo al original.'],
            err: [[1, 'Se duplican las distancias, no los ángulos.'], [2, 'El centro cambia el lugar, no la forma.']],
            por: 'Los lados quedan paralelos: el ángulo no cambia.'
          })
        },
        {
          tipo: 'txt', q: 'Tenés un triángulo y su ampliado, pero no está marcado el centro. ¿Cómo lo encontrás?',
          modelo: 'Trazo la recta que une un vértice con su imagen, y otra con otro par de vértices. El centro está en las dos rectas, así que es el punto donde se cortan.',
          mirar: ['Une vértices con sus imágenes.', 'Usa dos pares y mira dónde se cortan.']
        }
      ]
    },
    {
      id: 'negativa', t: 'Homotecia de razón negativa', sec: 'Sección 2', pag: '138 a 140', antes: ['homotecia'],
      meta: 'Saber dónde queda la imagen cuando la razón es menor que 0.',
      esencial: [
        ['La imagen queda del otro lado del centro.', 'Sobre la misma recta.'],
        ['La distancia se multiplica por el valor absoluto.', 'Con razón −3, queda 3 veces más lejos, del otro lado.'],
        ['Es una ampliación o reducción y además media vuelta.', 'Con razón −1 es solo la media vuelta: la simetría central.'],
        ['Con coordenadas, la regla es la misma.', `${m(par(x, y_))} va a ${m(`(${k_}${x}; ${k_}${y_})`)}.`]
      ],
      fig: () => ejes({ ex: [-7, 5, 1], ey: [-5, 4, 1], alto: 210, fondo: capas(pol([[1, 1], [3, 1], [1, 2]], 'g'), (X, Y) => P([[-2, -2], [-6, -2], [-2, -4]].map(([a, b]) => [X(a), Y(b)]), 'nada gr')), guias: [[3, 1, -6, -2], [1, 2, -2, -4], [1, 1, -2, -2]], puntos: [[0, 0, ''], [3, 1, 'A', 8, 0], [-6, -2, "A'", -4, 16]], rot: 'Un triángulo y su imagen por la homotecia de razón −2 con centro en el origen: del otro lado, dada vuelta y con los lados al doble' }),
      ejemplo: {
        t: `¿A dónde va (−8; 12) con centro en el origen y razón −${fr(1, 4)}?`,
        pasos: [
          [`−${fr(1, 4)} · (−8) = 2`, 'La primera coordenada.'],
          [`−${fr(1, 4)} · 12 = −3`, 'La segunda.'],
          ['(2; −3)', 'Del otro lado del origen y a un cuarto de la distancia.']
        ]
      },
      cuidado: 'Una razón negativa no achica por ser menor que 1. Con −5 la figura es 5 veces más grande. Para saber si amplía, mirá el valor absoluto.',
      videos: [['razon-negativa', 'Del otro lado del centro']],
      ej: [
        {
          tipo: 'num', ini: [-4, 2, -5], rnd: () => [-azar(2, 6), nz(-7, 7), nz(-7, 7)],
          make: (k, a, b) => ({
            q: `Con centro en el origen y razón ${n(k)}, ¿a dónde va ${m(par(a, b))}?`, r: [k * a, k * b], rot: ['x', 'y'],
            pistas: ['La imagen queda del otro lado del origen.', `La primera es ${m(`${n(k)} · ${p(a)}`)}.`],
            err: [[[-k * a, -k * b], 'Falta el signo: queda del otro lado del centro.'], [[k + a, k + b], 'Se multiplica, no se suma.']],
            por: `${m(`${n(k)} · ${p(a)} = ${n(k * a)}`)} y ${m(`${n(k)} · ${p(b)} = ${n(k * b)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [2], rnd: () => [azar(0, 3)],
          make: w => { const l = [[m('−' + fr(2, 5)), 1], ['−3', 0], ['−1', 2], [m('−' + fr(7, 4)), 0]][w]; return {
            q: `¿Qué le pasa al tamaño de una figura con razón ${l[0]}?`, ok: l[1], ops: ['Se agranda', 'Se achica', 'Queda igual'],
            pistas: ['Mirá el valor absoluto de la razón.', '¿Es mayor, menor o igual que 1?'],
            err: [[0, 'El valor absoluto no es mayor que 1.'], [1, 'El signo solo dice que da media vuelta. Mirá el valor absoluto.'], [2, 'Las distancias se multiplican por el valor absoluto, que no es 1.']].filter(e => e[0] !== l[1]),
            por: ['El valor absoluto es mayor que 1.', 'El valor absoluto está entre 0 y 1.', 'El valor absoluto es 1: es media vuelta.'][l[1]] }; }
        },
        {
          tipo: 'num', ini: [3, -5, 2], rnd: () => [nz(-6, 6), nz(-6, 6), azar(2, 6)],
          make: (a, b, k) => ({
            q: `Con centro en el origen, ${m(par(a, b))} va a ${m(par(-k * a, -k * b))}. ¿Cuál es la razón?`, r: -k,
            pistas: ['¿La imagen está del mismo lado del origen?', `Dividí la imagen por el original: ${m(fr(-k * a, a))}.`],
            err: [[k, 'La imagen está del otro lado: la razón es negativa.'], [-1 / k, 'Se divide la imagen por el original.']],
            por: m(`${fr(-k * a, a)} = ${n(-k)}`)
          })
        },
        {
          tipo: 'num', ini: [-3, 2], rnd: () => { let a, b; do { a = nz(-5, 5); b = nz(-5, 5); } while (a * b === 1 || Math.abs(a) === 1 || Math.abs(b) === 1); return [a, b]; },
          make: (a, b) => ({
            q: `Se aplica una homotecia de razón ${n(a)} y después otra de razón ${n(b)}, con el mismo centro. ¿Con qué razón se hace todo de una sola vez?`, r: a * b,
            pistas: ['Seguí un punto que está a 1 del centro.', `Primero va a ${n(a)}. Después eso se multiplica por ${n(b)}.`],
            err: [[a + b, 'Se multiplican, no se suman.'], [-a * b, 'Revisá los signos.']].filter(e => e[0] !== a * b),
            por: m(`${n(a)} · ${p(b)} = ${n(a * b)}`)
          })
        },
        {
          tipo: 'txt', q: `¿Qué homotecia deshace la de razón ${m('−' + fr(1, 5))}, con el mismo centro?`,
          modelo: 'La de razón −5. La primera achica cinco veces y da media vuelta. La segunda agranda cinco veces y da otra media vuelta: todo vuelve a su lugar. El producto de las dos razones es 1.',
          mirar: ['Dice −5.', 'Lo justifica con el producto o con los dos pasos.']
        }
      ]
    },
    {
      id: 'semejanza', t: 'Triángulos semejantes', sec: 'Sección 3', pag: '140 y 141', antes: ['homotecia'],
      meta: 'Decidir si dos triángulos tienen la misma forma y calcular lados.',
      esencial: [
        ['Semejantes: una ampliación o reducción y después un movimiento.', 'La figura puede estar girada o dada vuelta.'],
        ['Con dos ángulos iguales alcanza.', 'El tercero también coincide. Se llama AA.'],
        ['Con los tres lados proporcionales alcanza.', 'La razón tiene que ser la misma en los tres pares. Se llama LLL.'],
        ['Con dos lados proporcionales y el ángulo entre ellos alcanza.', 'Se llama LAL.'],
        ['Para comparar, ordená los lados.', 'El menor con el menor, el del medio con el del medio, el mayor con el mayor.']
      ],
      ejemplo: {
        t: '¿Son semejantes los triángulos de lados 9, 12, 15 y 20, 12, 16?',
        pasos: [
          ['9, 12, 15 y 12, 16, 20', 'Ordenamos cada lista.'],
          [`${fr(12, 9)} = ${fr(4, 3)}`, 'Los menores.'],
          [`${fr(16, 12)} = ${fr(4, 3)}`, 'Los del medio.'],
          [`${fr(20, 15)} = ${fr(4, 3)}`, 'Los mayores.'],
          ['Sí, por LLL', `Con razón ${fr(4, 3)}.`]
        ]
      },
      cuidado: `En LAL el ángulo tiene que estar entre los dos lados. Si está en otro lugar, no alcanza.`,
      videos: [['ampliar-un-triangulo', 'Ampliar un triángulo']],
      ej: [
        {
          tipo: 'num', ini: [6, 10, 14, 1.5], rnd: () => { const a = azar(3, 8), b = a + azar(1, 4), c = Math.min(b + azar(1, 3), a + b - 1); return [2 * a, 2 * b, 2 * Math.max(c, b), elegir(1.5, 2.5, 3, 3.5)]; },
          make: (a, b, c, k) => ({
            q: `Dos triángulos son semejantes. Los lados de uno miden ${a}, ${b} y ${c} cm. El menor del otro mide ${n(a * k)} cm. ¿Cuántos cm mide el mayor?`, r: c * k,
            pistas: ['¿Cuál es la razón entre los lados menores?', m(`${fr(n(a * k), a)} = ${n(k)}`)],
            err: [[c + a * k - a, 'Los lados se multiplican por la razón, no se les suma lo mismo.'], [b * k, 'Ese es el del medio.'], [c / k, 'Se multiplica por la razón.']].filter(e => e[0] !== c * k),
            por: m(`${c} · ${n(k)} = ${n(c * k)}`)
          })
        },
        {
          tipo: 'op', ini: [35, 80, 65, 1], rnd: () => { const w = azar(0, 1), a = azar(30, 70), b = azar(71, 85); return [a, b, w ? 180 - a - b : 180 - a - b + elegir(-5, 5, 10), w]; },
          make: (a, b, c, w) => ({
            q: `Un triángulo tiene ángulos de ${a}° y ${b}°. Otro, de ${b}° y ${c}°. ¿Son semejantes?`, ok: w ? 0 : 1, ops: ['Sí', 'No', 'Hay que conocer los lados'],
            pistas: ['¿Cuánto mide el tercer ángulo del primero?', `Mide ${180 - a - b}°.`],
            err: [w ? [1, `El tercer ángulo del primero mide ${180 - a - b}°.`] : [0, `El tercer ángulo del primero mide ${180 - a - b}°, y el otro no lo tiene.`], [2, 'Con los ángulos alcanza.']],
            por: w ? 'Tienen dos ángulos iguales: AA.' : 'Los ángulos no coinciden.'
          })
        },
        {
          tipo: 'op', ini: [1], rnd: () => [azar(0, 3)],
          make: w => { const l = [['10, 14, 18 y 15, 21, 27', 0, 'La razón es 1,5 en los tres.'], ['5, 7, 9 y 10, 14, 16', 1, '10 ÷ 5 = 2, pero 16 ÷ 9 no es 2.'], ['8, 10, 12 y 9, 11, 13', 1, 'Se sumó 1 a cada lado, pero las razones son distintas.'], ['21, 9, 15 y 5, 7, 3', 0, 'Ordenados: 9, 15, 21 y 3, 5, 7. La razón es siempre 3.']][w]; return {
            q: `¿Son semejantes los triángulos de lados ${l[0]}?`, ok: l[1], ops: ['Sí', 'No', 'Falta conocer un ángulo'],
            pistas: ['Ordená los lados de menor a mayor en cada uno.', 'Dividí cada par. ¿Da siempre lo mismo?'],
            err: [l[1] ? [0, l[2]] : [1, l[2]], [2, 'Con los tres lados alcanza para decidir.']], por: l[2] }; }
        },
        {
          tipo: 'num', ini: [1.6, 2, 9], rnd: () => { const s = azar(2, 5), k = azar(3, 9); return [elegir(1.5, 1.6, 1.8), s, s * k]; },
          make: (h, s, S0) => ({
            q: `A la misma hora, una persona de ${n(h)} m da una sombra de ${s} m y un árbol, una de ${S0} m. ¿Cuántos metros mide el árbol?`, r: redondear(h * S0 / s, 4),
            pistas: ['Los dos triángulos son semejantes: tienen un ángulo recto y el sol da con la misma inclinación.', `La razón es ${m(`${fr(S0, s)} = ${n(S0 / s)}`)}.`],
            err: [[redondear(h + S0 - s, 4), 'Las medidas se multiplican por la razón, no se les suma lo mismo.'], [S0, 'Esa es la sombra.']].filter(e => e[0] !== redondear(h * S0 / s, 4)),
            por: m(`${n(h)} · ${n(S0 / s)} = ${n(redondear(h * S0 / s, 4))}`)
          })
        },
        {
          tipo: 'txt', q: '¿Todos los triángulos equiláteros son semejantes entre sí? ¿Y todos los isósceles?',
          modelo: 'Los equiláteros, sí: todos tienen tres ángulos de 60°. Los isósceles, no: uno puede tener ángulos de 40°, 70° y 70°, y otro de 100°, 40° y 40°.',
          mirar: ['Equiláteros: sí, por los ángulos.', 'Isósceles: no, con un ejemplo.']
        }
      ]
    },
    {
      id: 'areas', t: 'Áreas y volúmenes al ampliar', sec: 'Sección 4', pag: '141 a 144', antes: ['semejanza'],
      meta: 'Saber por cuánto se multiplican el área y el volumen.',
      esencial: [
        [`Las longitudes se multiplican por ${k_}.`, 'Lados, alturas, perímetros, diagonales.'],
        [`Las áreas, por ${m(`${k_}<sup>2</sup>`)}.`, 'Se estira en dos direcciones.'],
        [`Los volúmenes, por ${m(`${k_}<sup>3</sup>`)}.`, 'Se estira en tres direcciones.'],
        ['Para volver del área a la razón, se busca la raíz.', `Si el área es 25 veces mayor, ${m(`${k_} = 5`)}.`]
      ],
      fig: () => { let s = ''; const u = 30; s += R(40, 84, u, u, 'g'); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s += R(170 + i * u, 24 + j * u, u, u, i || j < 2 ? 'cl' : 'g'); return svg(340, 140, s + T(55, 132, '1 baldosa', 'f') + T(215, 132, 'lado por 3: 9 baldosas', 'f'), 'Un cuadrado chico y otro con el lado triple, formado por 9 cuadrados chicos'); },
      ejemplo: {
        t: 'Una botella de 12 cm de alto tiene 250 cm³. Otra semejante mide 24 cm. ¿Cuánto tiene?',
        pasos: [
          [`${k_} = 24 ÷ 12 = 2`, 'La razón entre las alturas.'],
          [`${k_}<sup>3</sup> = 8`, 'El volumen se multiplica por el cubo.'],
          ['250 · 8 = 2.000', '2.000 cm³, es decir, 2 litros.'],
          ['La etiqueta', 'Es un área: necesita 4 veces más papel.']
        ]
      },
      cuidado: 'Al doble de lado no le corresponde el doble de área: son 4 veces.',
      videos: [['el-doble-de-area', 'El doble de área']],
      ej: [
        {
          tipo: 'num', ini: [18, 4], rnd: () => [azar(3, 30), azar(2, 6)],
          make: (a, k) => ({
            q: `Una figura tiene ${a} cm² de área. ¿Cuántos cm² tiene ampliada con razón ${k}?`, r: a * k * k,
            pistas: ['¿En cuántas direcciones se estira?', `El área se multiplica por ${m(`${k}<sup>2</sup>`)}.`],
            err: [[a * k, `Se multiplica por el cuadrado de ${k}.`], [a * k ** 3, 'Eso es para volúmenes.'], [a * 2 * k, 'El cuadrado no es el doble.']].filter(e => e[0] !== a * k * k),
            por: m(`${a} · ${k * k} = ${n(a * k * k)}`)
          })
        },
        {
          tipo: 'num', ini: [7, 3], rnd: () => [azar(2, 40), azar(2, 5)],
          make: (v, k) => ({
            q: `Una maqueta de un tanque tiene ${v} cm³. ¿Cuántos cm³ tiene otra con todas las medidas multiplicadas por ${k}?`, r: v * k ** 3,
            pistas: ['¿En cuántas direcciones se estira un cuerpo?', `El volumen se multiplica por ${m(`${k}<sup>3</sup>`)}.`],
            err: [[v * k, 'Eso es para longitudes.'], [v * k * k, 'Eso es para áreas.'], [v * 3 * k, 'El cubo no es el triple.']].filter(e => e[0] !== v * k ** 3),
            por: m(`${v} · ${k ** 3} = ${n(v * k ** 3)}`)
          })
        },
        {
          tipo: 'num', ini: [6], rnd: () => [azar(3, 12)],
          make: k => ({
            q: `Una foto se amplió y ahora su área es ${k * k} veces la de antes. ¿Por cuánto se multiplicaron los lados?`, r: k,
            pistas: [`${m(`${k_}<sup>2</sup> = ${k * k}`)}`, '¿Qué número multiplicado por sí mismo da eso?'],
            err: [[k * k, 'Eso es el área. Los lados se multiplican por la raíz.'], [k * k / 2, 'Se busca la raíz cuadrada, no la mitad.']],
            por: m(`${raiz(k * k)} = ${k}`)
          })
        },
        {
          tipo: 'num', ini: [200, 6], rnd: () => [elegir(100, 200, 300, 1000), azar(2, 20)],
          make: (e, a) => ({
            q: `En un plano a escala ${m(`1 : ${n(e)}`)}, una habitación ocupa ${a} cm². ¿Cuántos m² mide en realidad?`, r: a * e * e / 10000,
            pistas: [`Cada cm del plano son ${n(e / 100)} m.`, `Cada cm² del plano es un cuadrado de ${n(e / 100)} m de lado.`],
            err: [[a * e / 100, 'Eso usa la escala una sola vez, y el área se estira en dos direcciones.'], [a * e * e, 'Eso está en cm². Pasalo a m².']].filter(z => z[0] !== a * e * e / 10000),
            por: `Cada cm² son ${n((e / 100) ** 2)} m²: ${m(`${a} · ${n((e / 100) ** 2)} = ${n(a * e * e / 10000)}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Una alfajorería vende alfajores semejantes. El grande tiene el doble de diámetro y de alto que el chico, y cuesta cinco veces más. ¿Conviene?',
          modelo: 'El volumen se multiplica por 2³ = 8, así que trae 8 veces la cantidad por 5 veces el precio. Por cantidad, conviene el grande.',
          mirar: ['Usa el cubo de la razón.', 'Compara 8 con 5.']
        }
      ]
    },
    {
      id: 'baricentro', t: 'Medianas y baricentro', sec: 'Sección 5', pag: '144 a 147', antes: ['areas'],
      meta: 'Encontrar el punto donde se cortan las medianas.',
      esencial: [
        ['Una mediana une un vértice con el punto medio del lado opuesto.', 'Hay tres.'],
        ['Las tres se cortan en el baricentro.', 'Es el punto donde el triángulo de cartón se equilibra.'],
        ['Está a dos tercios de la mediana, desde el vértice.', 'La parte que llega al vértice es el doble de la otra.'],
        ['Con coordenadas, es el promedio de los vértices.', 'Se promedia cada coordenada por separado.']
      ],
      fig: () => ejes({ ex: [-1, 11, 1], ey: [-1, 9, 1], alto: 220, fondo: capas(pol([[1, 1], [9, 1], [2, 7]], 'cl'), (X, Y) => L(X(1), Y(1), X(5.5), Y(4), 'gr') + L(X(9), Y(1), X(1.5), Y(4), 'eje') + L(X(2), Y(7), X(5), Y(1), 'eje')), puntos: [[1, 1, 'A', -8, 4], [9, 1, 'B', 6, -8], [2, 7, 'C', 2, -9], [5.5, 4, 'M', 8, -4], [4, 3, 'G', 4, 18]], rot: 'Un triángulo con sus tres medianas, que se cortan en G(4; 3)' }),
      ejemplo: {
        t: 'Baricentro del triángulo de vértices A(1; 1), B(9; 1) y C(2; 7)',
        pasos: [
          [`${fr('1 + 9 + 2', 3)} = 4`, 'El promedio de las primeras coordenadas.'],
          [`${fr('1 + 1 + 7', 3)} = 3`, 'El de las segundas.'],
          ['G(4; 3)', 'El baricentro.'],
          ['M(5,5; 4)', 'Control: el punto medio de BC.'],
          ['De 1 a 5,5 hay 4,5', 'Dos tercios son 3, y 1 + 3 = 4. Coincide.']
        ]
      },
      cuidado: 'Los dos tercios se cuentan desde el vértice, no desde el lado.',
      videos: [['dos-partes-y-una', 'Dos partes y una'], ['tiras-en-equilibrio', '¿Dónde se sostiene?']],
      ej: [
        {
          tipo: 'num', ini: [-2, 3, 5, 8, 3, -5], rnd: () => { const g = azar(-3, 5), h = azar(-3, 5), a = azar(-6, 8), b = azar(-6, 8), c = azar(-6, 8), d = azar(-6, 8); return [a, b, c, d, 3 * g - a - c, 3 * h - b - d]; },
          make: (a, b, c, d, e, f) => ({
            q: `¿Cuál es el baricentro del triángulo de vértices ${m(par(a, b))}, ${m(par(c, d))} y ${m(par(e, f))}?`, r: [(a + c + e) / 3, (b + d + f) / 3], rot: ['x', 'y'],
            pistas: ['Promediá las primeras coordenadas.', m(fr(`${n(a)} + ${p(c)} + ${p(e)}`, 3))],
            err: [[[a + c + e, b + d + f], 'Falta dividir por 3.'], [[(a + c + e) / 2, (b + d + f) / 2], 'Son tres vértices: se divide por 3.']].filter(z => z[0][0] !== (a + c + e) / 3 || z[0][1] !== (b + d + f) / 3),
            por: `Los promedios son ${n((a + c + e) / 3)} y ${n((b + d + f) / 3)}.`
          })
        },
        {
          tipo: 'num', ini: [21, 0], rnd: () => [3 * azar(2, 15), azar(0, 1)],
          make: (l, w) => ({
            q: `Una mediana mide ${l} cm. ¿A cuántos cm ${w ? 'del punto medio del lado' : 'del vértice'} está el baricentro?`, r: w ? l / 3 : 2 * l / 3,
            pistas: ['¿Qué parte es más larga, la que llega al vértice o la que llega al lado?', `Un tercio de ${l} es ${l / 3}.`],
            err: [[w ? 2 * l / 3 : l / 3, w ? 'Esa es la distancia al vértice.' : 'Esa es la distancia al lado.'], [l / 2, 'No está en la mitad de la mediana.']],
            por: w ? `Un tercio de ${l}.` : `Dos tercios de ${l}.`
          })
        },
        {
          tipo: 'num', ini: [7], rnd: () => [azar(3, 20)],
          make: g => ({
            q: `G es el baricentro y M, el punto medio de BC. GM mide ${g} cm. ¿Cuántos cm mide la mediana AM entera?`, r: 3 * g,
            pistas: ['¿Cuánto mide GA?', `Es el doble de GM: ${2 * g}.`],
            err: [[2 * g, 'Ese es GA. Falta sumar GM.'], [g * 1.5, 'GM es un tercio, no dos tercios.']],
            por: m(`${2 * g} + ${g} = ${3 * g}`)
          })
        },
        {
          tipo: 'num', ini: [1, 2, 7, 0, 3, 4], rnd: () => { const a = azar(-5, 6), b = azar(-5, 6), c = azar(-5, 6), d = azar(-5, 6); return [a, b, c, d, azar(-3, 5), azar(-3, 5)]; },
          make: (a, b, c, d, g, h) => ({
            q: `Dos vértices son ${m(par(a, b))} y ${m(par(c, d))}, y el baricentro, ${m(par(g, h))}. ¿Cuál es el tercer vértice?`, r: [3 * g - a - c, 3 * h - b - d], rot: ['x', 'y'],
            pistas: ['¿Cuánto tienen que sumar las tres primeras coordenadas?', `Suman ${m(`3 · ${p(g)} = ${n(3 * g)}`)}.`],
            err: [[[g - a - c, h - b - d], 'La suma es el triple del promedio.']].filter(z => z[0][0] !== 3 * g - a - c || z[0][1] !== 3 * h - b - d),
            por: `${m(`${n(3 * g)} − ${p(a)} − ${p(c)} = ${n(3 * g - a - c)}`)} y ${m(`${n(3 * h)} − ${p(b)} − ${p(d)} = ${n(3 * h - b - d)}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'El baricentro, el circuncentro y el incentro, ¿son siempre el mismo punto?',
          modelo: 'No. El baricentro sale de las medianas, el circuncentro de las mediatrices y el incentro de las bisectrices. En un triángulo cualquiera quedan en lugares distintos. En el equilátero coinciden los tres.',
          mirar: ['Dice de qué rectas sale cada uno.', 'Nombra el caso en que coinciden.']
        }
      ]
    }
  ],

  diag: [
    { t: 'homotecia', q: 'Con centro en el origen y razón 4, ¿a dónde va (3; −1)?', ok: 2, ops: ['(7; 3)', '(12; −1)', '(12; −4)'], err: { 0: 'Se multiplica, no se suma.', 1: 'Se multiplican las dos coordenadas.' } },
    { t: 'homotecia', q: 'Una homotecia de razón 3 lleva un segmento a otro. ¿Cómo es la imagen?', ok: 0, ops: ['Paralela y del triple de largo', 'Perpendicular y del triple de largo', 'Paralela y del mismo largo'], err: { 1: 'La dirección no cambia.', 2: 'Las distancias se multiplican por 3.' } },
    { t: 'negativa', q: 'Con centro en el origen y razón −2, ¿a dónde va (5; −3)?', ok: 1, ops: ['(10; −6)', '(−10; 6)', '(3; −5)'], err: { 0: 'Falta el signo: queda del otro lado.', 2: 'Se multiplica, no se suma.' } },
    { t: 'negativa', q: '¿Qué movimiento es la homotecia de razón −1?', ok: 0, ops: ['Media vuelta', 'Ninguno: deja todo igual', 'Reflejarse en una recta'], err: { 1: 'Eso hace la razón 1.', 2: 'Cada punto pasa al otro lado de un punto, no de una recta.' } },
    { t: 'semejanza', q: 'Los lados de un triángulo son 4, 5 y 7. ¿Cuál es semejante?', ok: 2, ops: ['5, 6 y 8', '8, 10 y 12', '12, 15 y 21'], err: { 0: 'Se sumó 1 a cada lado: las razones son distintas.', 1: '8 y 10 son el doble, pero 12 no es el doble de 7.' } },
    { t: 'semejanza', q: '¿Qué alcanza para saber que dos triángulos son semejantes?', ok: 1, ops: ['Un ángulo igual', 'Dos ángulos iguales', 'Un lado igual'], err: { 0: 'Con uno solo puede haber muchas formas.', 2: 'Un lado no dice nada de la forma.' } },
    { t: 'areas', q: 'Se duplican los lados de una figura. ¿Qué pasa con el área?', ok: 1, ops: ['Se duplica', 'Se multiplica por 4', 'Se multiplica por 8'], err: { 0: 'Se estira en dos direcciones.', 2: 'Eso le pasa al volumen de un cuerpo.' } },
    { t: 'areas', q: 'El volumen de un cuerpo se multiplicó por 125. ¿Por cuánto se multiplicaron sus medidas?', ok: 0, ops: ['5', '125', '25'], err: { 1: 'El volumen se multiplica por el cubo de la razón.', 2: 'Por 25 se multiplicó su superficie.' } },
    { t: 'baricentro', q: 'Los vértices son (0; 0), (9; 0) y (3; 12). ¿Cuál es el baricentro?', ok: 2, ops: ['(6; 6)', '(12; 12)', '(4; 4)'], err: { 0: 'Son tres vértices: se divide por 3.', 1: 'Falta dividir por 3.' } },
    { t: 'baricentro', q: 'Una mediana mide 15 cm. ¿A qué distancia del vértice está el baricentro?', ok: 1, ops: ['5 cm', '10 cm', '7,5 cm'], err: { 0: 'Esa es la distancia al lado.', 2: 'No está en la mitad.' } }
  ],

  examen: [
    { temas: ['homotecia'], q: ['Un triángulo tiene vértices (2; 0), (6; 0) y (2; 3). Se le aplica la homotecia de centro en el origen y razón 2,5.', ['Escribí los vértices de la imagen.', '¿Cuánto miden los lados de los dos triángulos?']],
      res: ['<b>a)</b> (5; 0), (15; 0) y (5; 7,5).', '<b>b)</b> El primero: 4, 3 y 5. La imagen: 10, 7,5 y 12,5.'],
      si: 'Comprueba que los tres lados se multiplicaron por 2,5.', no: 'Multiplicar una sola coordenada.' },
    { temas: ['negativa'], q: ['Con centro en el origen, (−6; 9) va a (4; −6).', ['¿Cuál es la razón?', '¿La figura se agranda o se achica?', '¿A dónde va (3; 0)?']],
      res: [`<b>a)</b> ${m(`${fr(4, -6)} = −${fr(2, 3)}`)}.`, '<b>b)</b> Se achica: el valor absoluto es menor que 1. Además da media vuelta.', '<b>c)</b> (−2; 0).'],
      si: 'Controla la razón con las dos coordenadas.', no: `Dar ${m('−' + fr(3, 2))}, al revés.` },
    { temas: ['semejanza'], q: ['Decidí si son semejantes y con qué criterio.', ['Lados 6, 10, 12 y lados 9, 15, 18.', 'Ángulos de 45° y 75°, y ángulos de 60° y 75°.', 'Un ángulo de 30° entre lados de 4 y 7 cm, y uno de 30° entre lados de 8 y 12 cm.']],
      res: ['<b>a)</b> Sí, por LLL: la razón es 1,5.', '<b>b)</b> Sí, por AA: el tercer ángulo del primero mide 60°.', '<b>c)</b> No: 8 ÷ 4 = 2 y 12 ÷ 7 no es 2.'],
      si: 'Nombra el criterio en cada caso.', no: 'En b, decir que no porque los datos se ven distintos.' },
    { temas: ['areas'], q: ['Dos latas semejantes miden 8 cm y 20 cm de alto.', ['¿Cuál es la razón?', 'La etiqueta de la chica tiene 60 cm². ¿Y la de la grande?', 'La chica tiene 160 cm³. ¿Cuánto tiene la grande?']],
      res: [`<b>a)</b> ${m('20 ÷ 8 = 2,5')}.`, `<b>b)</b> ${m('60 · 6,25 = 375')} cm².`, `<b>c)</b> ${m('160 · 15,625 = 2.500')} cm³.`],
      si: 'Usa el cuadrado para la etiqueta y el cubo para el volumen.', no: 'Multiplicar todo por 2,5.' },
    { temas: ['baricentro'], q: ['Un triángulo tiene vértices A(−3; 2), B(5; 0) y C(7; 10).', ['Calculá el baricentro.', 'Calculá el punto medio de BC.', 'Comprobá que el baricentro está a dos tercios de la mediana desde A.']],
      res: ['<b>a)</b> (3; 4).', '<b>b)</b> (6; 5).', '<b>c)</b> De A al medio hay 9 en horizontal y 3 en vertical. Dos tercios son 6 y 2: −3 + 6 = 3 y 2 + 2 = 4. Coincide.'],
      si: 'Cuenta los dos tercios desde el vértice.', no: 'Promediar solo dos vértices.' },
    { temas: ['semejanza', 'areas'], q: ['Un triángulo tiene lados de 10, 12 y 16 cm. Otro es semejante y su perímetro es 57 cm.', ['¿Cuál es la razón?', '¿Cuánto miden sus lados?', '¿Cuántas veces mayor es su área?']],
      res: [`<b>a)</b> El perímetro del primero es 38: ${m('57 ÷ 38 = 1,5')}.`, '<b>b)</b> 15, 18 y 24 cm.', `<b>c)</b> ${m('1,5<sup>2</sup> = 2,25')} veces.`],
      si: 'Usa que el perímetro se multiplica por la razón.', no: 'Restar los perímetros y repartir la diferencia.' }
  ]
};
})();

CAPS[10].resumen = {
  homotecia: [
    ['Ampliar desde un punto', 'Cada punto se aleja del centro, o se acerca, sobre su propia recta. Todas las distancias se multiplican por el mismo número.', 'En el dibujo, A(4; 1) va a (8; 2): está al doble de distancia de O. Los lados también miden el doble.', 'Centro en el origen y razón {k}: {(x; y)} va a {(k · x; k · y)}.', 'Se llama homotecia. Los ángulos no cambian y cada lado queda paralelo al original.']
  ],
  negativa: [
    ['Pasar al otro lado del centro', 'Con un número negativo, la figura da media vuelta. El tamaño lo decide el número sin el signo.', 'En el dibujo, con razón −2, A(3; 1) va a (−6; −2).', 'La distancia al centro se multiplica por {|k|}.', 'Con razón −1 es solo media vuelta.']
  ],
  semejanza: [
    ['La misma forma, otro tamaño', 'Dos triángulos tienen la misma forma si uno es una ampliación del otro, aunque esté girado.', '9, 12, 15 y 12, 16, 20: cada lado se multiplicó por {[4/3]}.', 'Alcanza con:<br>dos ángulos iguales;<br>tres lados proporcionales;<br>dos lados proporcionales y el ángulo entre ellos igual.', 'Se llaman semejantes. Antes de dividir, ordená los lados de menor a mayor.']
  ],
  areas: [
    ['El área crece más que el lado', 'Al ampliar, la figura se estira a lo ancho y a lo alto. Por eso se multiplica dos veces.', 'En el dibujo, el lado es el triple y entran {3 · 3 = 9} baldosas.', 'Razón {k}: las áreas se multiplican por {k^{2}}.', 'Para figuras curvas, el libro lo admite.'],
    ['El volumen crece todavía más', 'Un cuerpo se estira a lo ancho, a lo alto y a lo largo. Se multiplica tres veces.', 'Si las medidas se duplican, el volumen se multiplica por {2 · 2 · 2 = 8}.', 'Razón {k}: los volúmenes se multiplican por {k^{3}}.', '']
  ],
  baricentro: [
    ['Donde se equilibra el triángulo', 'Uní cada vértice con el medio del lado opuesto. Las tres líneas pasan por un mismo punto.', 'En el dibujo, el baricentro es (4; 3): {[1 + 9 + 2/3] = 4} y {[1 + 1 + 7/3] = 3}.', '{([a_1 + b_1 + c_1/3]; [a_2 + b_2 + c_2/3])}', 'Se llama baricentro, y las líneas, medianas.'],
    ['Dos partes y una', 'El baricentro parte cada mediana en dos: la que llega al vértice es el doble de la otra.', 'Si la mediana mide 15 cm, son 10 cm hasta el vértice y 5 cm hasta el lado.', 'Está a {[2/3]} de la mediana, contando desde el vértice.', '']
  ]
};
CAPS[10].figs = { homotecia: 0, negativa: 0, areas: 0, baricentro: 0 };
