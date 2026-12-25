// Capítulo 8
CAPS[8] = (() => {
const y_ = '<i>y</i>', d_ = '<i>d</i>', y2 = '<i>y</i>';
const nz = (a, b) => { let v; do v = azar(a, b); while (!v); return v; };
const esp = [[90, 4], [60, 6], [45, 8], [30, 12], [22.5, 16], [18, 20], [15, 24], [12, 30], [10, 36]];
// Molinete: figura con orden de rotación k y sin ejes
const molino = k => { const x0 = 170, y0 = 74, a = 360 / k; let s = ''; for (let i = 0; i < k; i++) { const q = (r, g) => { const t = (90 + a * i + g) * Math.PI / 180; return [x0 + r * Math.cos(t), y0 - r * Math.sin(t)]; }; s += P([[x0, y0], q(64, 0), q(42, -Math.min(a * .62, 58))], 'g'); } return svg(340, 148, s + C(x0, y0, 3.6, 'n'), `Molinete de ${k} aspas iguales, todas inclinadas para el mismo lado`); };
return {
  num: 8, titulo: 'Isometrías: traslación, simetría y rotación', corto: 'isometrías', neg: true,
  mapa: [['trasladar', 'simetrias'], ['giro'], ['componer'], ['figura'], ['cuerpos']],
  fuera: 'Los ejes de rotación de los cuerpos (sección 6, páginas 115 y 116) aparecen en un solo ejercicio. La prueba de que componer dos simetrías da el doble (sección 4, páginas 109 y 110) está en los videos: si entra, estudiala del libro.',
  previo: 'Este capítulo usa el teorema de Pitágoras y la mediatriz de un segmento (Matemática 2). El libro los recuerda en las secciones 1.1 y 2.',
  pregunta: 'mirá un azulejo que se repite en un piso. ¿Con qué movimientos se lleva uno sobre otro?',

  temas: [
    {
      id: 'trasladar', t: 'Traslación y distancia', sec: 'Secciones 1 y 1.1', pag: '103 y 104', antes: [],
      meta: 'Correr una figura con coordenadas y comprobar que no se deforma.',
      esencial: [
        ['Una isometría conserva todas las distancias.', 'La figura y su imagen son congruentes. Una fotocopia ampliada no lo es.'],
        ['La traslación corre todos los puntos lo mismo.', `Con el vector ${m(par('<i>a</i>', '<i>b</i>'))}, ${m(par(x, y_))} va a ${m(`(${x} + <i>a</i>; ${y_} + <i>b</i>)`)}.`],
        ['La distancia entre dos puntos sale de Pitágoras.', 'Los catetos son las diferencias de las coordenadas.'],
        ['No importa en qué orden se resta.', 'Las diferencias se elevan al cuadrado.']
      ],
      fig: () => ejes({ ex: [-3, 7, 1], ey: [-3, 5, 1], alto: 200, fondo: capas(pol([[-2, -2], [1, -2], [-1, 0]], 'cl'), pol([[3, 1], [6, 1], [4, 3]])), curvas: [], guias: [[-2, -2, 3, 1], [1, -2, 6, 1], [-1, 0, 4, 3]], puntos: [[-2, -2, 'A', -7, 4], [3, 1, "A'", -7, 4]], rot: 'Un triángulo y su trasladado por el vector (5; 3)' }),
      ejemplo: {
        t: '¿Qué distancia hay entre P(−3; 4) y Q(5; −2)?',
        pasos: [
          ['5 − (−3) = 8', 'La diferencia en horizontal: un cateto.'],
          ['−2 − 4 = −6', 'En vertical: el otro cateto mide 6.'],
          ['8<sup>2</sup> + (−6)<sup>2</sup> = 100', 'Pitágoras.'],
          [raiz(100) + ' = 10', 'La distancia es 10.']
        ]
      },
      cuidado: 'La distancia no es la suma de las diferencias. De un punto al otro se va en línea recta, por la hipotenusa.',
      videos: [['calcular-la-hipotenusa', 'Calcular la hipotenusa']],
      ej: [
        {
          tipo: 'num', ini: [4, -3, -6, 5], rnd: () => [azar(-6, 6), azar(-6, 6), nz(-7, 7), nz(-7, 7)],
          make: (a, b, u, v) => ({
            q: `¿A dónde va ${m(par(a, b))} con la traslación de vector ${m(par(u, v))}?`, r: [a + u, b + v], rot: ['x', 'y'],
            pistas: ['Cada coordenada del vector se suma a la que le corresponde.', `La primera es ${m(`${n(a)} + ${p(u)}`)}.`],
            err: [[[a - u, b - v], 'Se suma el vector, no se resta.'], [[a + v, b + u], 'Primero va el corrimiento horizontal.']],
            por: `${m(`${n(a)} + ${p(u)} = ${n(a + u)}`)} y ${m(`${n(b)} + ${p(v)} = ${n(b + v)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [2, 7, 5, -4], rnd: () => [azar(-6, 6), azar(-6, 6), nz(-7, 7), nz(-7, 7)],
          make: (a, b, u, v) => ({
            q: `Una traslación lleva ${m(par(a, b))} a ${m(par(a + u, b + v))}. ¿Cuál es el vector?`, r: [u, v], rot: ['a', 'b'],
            pistas: ['¿Cuánto cambió cada coordenada?', `Restá: ${m(`${n(a + u)} − ${p(a)}`)}.`],
            err: [[[-u, -v], 'Ese vector hace el camino de vuelta.'], [[2 * a + u, 2 * b + v], 'Hay que restar los puntos, no sumarlos.']],
            por: `Llegada menos salida: ${m(par(u, v))}.`
          })
        },
        {
          tipo: 'num', ini: [-4, 1, 5, 12], rnd: () => { const [u, v] = elegir([6, 8], [5, 12], [12, 5], [8, 15], [9, 12], [12, 9], [8, 6]); return [azar(-6, 3), azar(-6, 3), u, elegir(1, -1) * v]; },
          make: (a, b, u, v) => ({
            q: `¿Qué distancia hay entre ${m(par(a, b))} y ${m(par(a + u, b + v))}?`, r: Math.hypot(u, v),
            pistas: ['¿Cuánto miden los catetos?', `Son ${u} y ${Math.abs(v)}. Usá Pitágoras.`],
            err: [[u + Math.abs(v), 'Eso suma los catetos. Se busca la hipotenusa.'], [u * u + v * v, 'Falta la raíz cuadrada.']],
            por: m(`${raiz(`${u}<sup>2</sup> + ${Math.abs(v)}<sup>2</sup>`)} = ${raiz(u * u + v * v)} = ${Math.hypot(u, v)}`)
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 3)],
          make: k => { const l = [[`(${x} − 9; ${y_} + 2)`, 0], [`(3${x}; 3${y_})`, 1], [`(${x}; ${y_} − 11)`, 0], [`(${x}; 5${y_})`, 1]][k]; return {
            q: `¿Es una isometría la regla que lleva ${m(`(${x}; ${y_})`)} a ${m(l[0])}?`, ok: l[1], ops: ['Sí', 'No', 'Solo si la figura es un triángulo'],
            pistas: ['¿Cambia la distancia entre dos puntos?', 'Probá con (0; 0) y (0; 1).'],
            err: [l[1] ? [0, 'Probá con (0; 0) y (0; 1): la distancia cambia.'] : [1, 'Todos los puntos se corren lo mismo.'], [2, 'No depende de la figura: tiene que valer para cualquier par de puntos.']],
            por: l[1] ? 'Hay puntos que quedan más separados.' : 'Es una traslación: las distancias no cambian.' }; }
        },
        {
          tipo: 'txt', q: 'Una regla lleva un cuadrado de 6 por 6 a un rectángulo de 9 por 4. El área es la misma. ¿Es una isometría?',
          modelo: 'No. Un lado medía 6 y ahora mide 9 o 4: las distancias cambiaron. Que se conserve el área no alcanza, tienen que conservarse todas las distancias.',
          mirar: ['Dice que no.', 'Nombra una distancia que cambió.']
        }
      ]
    },
    {
      id: 'simetrias', t: 'Simetría axial y central', sec: 'Secciones 2 y 2.1', pag: '105 a 107', antes: [],
      meta: 'Reflejar en una recta o en un punto, y reconocer cuál de las dos es.',
      esencial: [
        ['Simetría axial: el eje es como un espejo.', `Es la mediatriz del segmento que une cada punto con su imagen.`],
        ['Simetría central: una media vuelta.', 'El centro es el punto medio entre cada punto y su imagen.'],
        ['Con coordenadas, cambian los signos.', 'Eje vertical: cambia la primera. Eje horizontal: cambia la segunda. Centro en el origen: cambian las dos.'],
        ['La axial da vuelta la figura; la central, no.', 'Para la axial hay que despegar el calco de la hoja. Para la central alcanza con girarlo.']
      ],
      fig: () => ejes({ ex: [-7, 7, 1], ey: [-5, 5, 1], alto: 230, fondo: capas(pol([[1, 2], [5, 2], [2, 4]], 'g'), pol([[-1, 2], [-5, 2], [-2, 4]], 'cl'), pol([[-1, -2], [-5, -2], [-2, -4]], 'cl')), puntos: [[5, 2, '(5; 2)', -2, 17], [-5, 2, '(−5; 2)', 2, 17], [-5, -2, '(−5; −2)', 2, -8]], rot: 'Un triángulo, su reflejo en el eje vertical y su simétrico respecto del origen' }),
      ejemplo: {
        t: 'Un punto (−7; 2) y su simétrico (3; 6) respecto de un centro. ¿Dónde está el centro?',
        pasos: [
          ['El centro es el punto medio', 'Está a la misma distancia de los dos, sobre el segmento.'],
          [fr('−7 + 3', 2) + ' = −2', 'El promedio de las primeras coordenadas.'],
          [fr('2 + 6', 2) + ' = 4', 'El de las segundas.'],
          ['(−2; 4)', 'El centro.']
        ]
      },
      cuidado: 'Reflejar en el eje vertical cambia la primera coordenada, la que dice izquierda o derecha. La altura no cambia.',
      videos: [['mediatriz', 'La mediatriz']],
      ej: [
        {
          tipo: 'num', ini: [-6, 5, 0], rnd: () => [nz(-9, 9), nz(-9, 9), azar(0, 2)],
          make: (a, b, w) => ({
            q: `¿Cuál es el simétrico de ${m(par(a, b))} respecto del ${['eje vertical', 'eje horizontal', 'origen'][w]}?`, r: [[-a, b], [a, -b], [-a, -b]][w], rot: ['x', 'y'],
            pistas: ['Imaginá dónde queda la imagen: ¿izquierda, derecha, arriba, abajo?', ['La altura no cambia.', 'La primera coordenada no cambia.', 'Cambian las dos.'][w]],
            err: [[[-a, b], 'Ese es el reflejo en el eje vertical.'], [[a, -b], 'Ese es el reflejo en el eje horizontal.'], [[-a, -b], 'Esa es la simetría respecto del origen.']].filter((_, i) => i !== w),
            por: ['Cambia de signo la primera.', 'Cambia de signo la segunda.', 'Cambian de signo las dos.'][w]
          })
        },
        {
          tipo: 'num', ini: [2, 3, 8, -5], rnd: () => { const h = azar(-5, 5), k = azar(-5, 5), u = nz(-6, 6), v = nz(-6, 6); return [h - u, k - v, h + u, k + v]; },
          make: (a, b, c, d) => ({
            q: `${m(par(a, b))} y ${m(par(c, d))} son simétricos respecto de un centro. ¿Cuál es?`, r: [(a + c) / 2, (b + d) / 2], rot: ['x', 'y'],
            pistas: ['¿Dónde está el centro respecto de los dos puntos?', 'Es el punto medio: promediá las coordenadas.'],
            err: [[[a + c, b + d], 'Falta dividir por 2.'], [[(c - a) / 2, (d - b) / 2], 'Se suman las coordenadas y se dividen por 2.']].filter(e => e[0][0] !== (a + c) / 2 || e[0][1] !== (b + d) / 2),
            por: `${m(`${fr(`${n(a)} + ${p(c)}`, 2)} = ${n((a + c) / 2)}`)} y ${m(`${fr(`${n(b)} + ${p(d)}`, 2)} = ${n((b + d) / 2)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [4, 9], rnd: () => { const e = azar(-4, 6); return [e, e + nz(-7, 7)]; },
          make: (e, a) => ({
            q: `El eje es la recta vertical ${m(`${x} = ${n(e)}`)}. ¿Cuál es la primera coordenada del simétrico de ${m(par(a, 1))}?`, r: 2 * e - a,
            pistas: [`¿A qué distancia del eje está el punto?`, `Está a ${Math.abs(a - e)}. La imagen está a la misma distancia, del otro lado.`],
            err: [[-a, `Eso vale si el eje es ${m(`${x} = 0`)}.`], [a, 'Esa es la del punto original.']].filter(z => z[0] !== 2 * e - a),
            por: m(`${n(e)} ${a > e ? '−' : '+'} ${Math.abs(a - e)} = ${n(2 * e - a)}`)
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 1)],
          make: w => ({
            q: '¿Qué simetría lleva una bandera sobre la otra?' + (w => { const b = (x0, y0, s, t) => L(x0, y0, x0, y0 - 56 * t, 'gr') + P([[x0, y0 - 56 * t], [x0 + 34 * s, y0 - 44 * t], [x0, y0 - 30 * t]], 'g'); return svg(340, 150, w ? b(90, 70, 1, 1) + b(250, 80, -1, -1) + C(170, 75, 4, 'n') : b(120, 100, 1, 1) + b(220, 100, -1, 1) + L(170, 12, 170, 138, 'eje'), w ? 'Dos banderas: la segunda está cabeza abajo y apunta para el otro lado. Hay un punto entre las dos' : 'Dos banderas enfrentadas, con una recta vertical en el medio'); })(w), ok: w, ops: ['Axial', 'Central', 'Ninguna de las dos'],
            pistas: ['Imaginá el calco. ¿Alcanza con girarlo sobre la hoja?', w ? 'Lo que estaba arriba quedó abajo, y lo de la derecha, a la izquierda.' : 'Las dos siguen paradas y se miran.'],
            err: [w ? [0, 'En un espejo vertical la bandera seguiría parada.'] : [1, 'Con media vuelta quedaría cabeza abajo.'], [2, 'Probá con media vuelta y con un espejo.']],
            por: w ? 'Es una media vuelta alrededor del punto.' : 'Es el reflejo en la recta.'
          })
        },
        {
          tipo: 'txt', q: '¿Por qué una simetría axial no cambia las distancias? Explicalo con el eje vertical y las coordenadas.',
          modelo: 'La primera coordenada de cada punto cambia de signo, y también la diferencia entre las primeras coordenadas. Pero al calcular la distancia esa diferencia se eleva al cuadrado, así que da lo mismo. Las alturas no cambian.',
          mirar: ['Dice que la diferencia cambia de signo.', 'Dice que al elevar al cuadrado queda igual.']
        }
      ]
    },
    {
      id: 'giro', t: 'Rotación y su centro', sec: 'Sección 3', pag: '107 a 109', antes: ['simetrias'],
      meta: 'Girar puntos alrededor de un centro y encontrar un centro que no está marcado.',
      esencial: [
        ['Cada punto queda a la misma distancia del centro.', 'Y todos giran el mismo ángulo.'],
        ['El sentido positivo es contrario al de las agujas del reloj.', ''],
        ['El centro está en la mediatriz de cada punto y su imagen.', 'Con dos pares alcanza, si las mediatrices se cortan en un solo punto.'],
        ['Si las mediatrices son paralelas y distintas, no hay centro.', 'Es una traslación.'],
        [`Girar 90° alrededor del origen lleva ${m(par(x, y_))} a ${m(`(−${y_}; ${x})`)}.`, '(6; 1) va a (−1; 6).']
      ],
      fig: () => ejes({ ex: [-3, 8, 1], ey: [-1, 8, 1], alto: 230, guias: [[0, 0, 6, 1], [0, 0, -1, 6], [0, 0, 7, 3], [0, 0, -3, 7]], fondo: (X, Y) => L(X(6), Y(1), X(7), Y(3), 'gr') + L(X(-1), Y(6), X(-3), Y(7), 'gr'), puntos: [[0, 0, 'O', -8, 16], [6, 1, 'A', 8, 14], [7, 3, 'B'], [-1, 6, "A'", 8, -4], [-3, 7, "B'", 4, -8]], rot: 'El segmento AB girado 90° alrededor del origen. Cada punto y su imagen están a la misma distancia de O' }),
      ejemplo: {
        t: "Un giro lleva A(4; 1) a A'(1; 4) y B(6; 0) a B'(0; 6). ¿Alcanzan los dos pares para saber el centro?",
        pasos: [
          [`Mediatriz de AA'`, `Pasa por el medio, (2,5; 2,5), y es la recta ${y_} = ${x}.`],
          [`Mediatriz de BB'`, `Pasa por el medio, (3; 3), y también es ${y_} = ${x}.`],
          ['Son la misma recta', 'El centro está en ella, pero no se sabe en qué punto.'],
          ["C(6; 2) y C'(−2; 6)", 'Un tercer par, fuera de la recta AB.'],
          [`${y_} = 2${x}`, 'Su mediatriz: pasa por (2; 4) y por el origen.'],
          ['(0; 0)', 'Ahí se cortan: es el centro. El giro es de 90°.']
        ]
      },
      cuidado: "Estar a la misma distancia de A y de A' no alcanza para ser el centro. Tiene que pasar con todos los pares.",
      videos: [['centro-del-giro', '¿Alrededor de dónde giró?']],
      ej: [
        {
          tipo: 'num', ini: [7, 3], rnd: () => { let a, b; do { a = nz(-9, 9); b = nz(-9, 9); } while (Math.abs(a) === Math.abs(b)); return [a, b]; },
          make: (a, b) => ({
            q: `¿A dónde va ${m(par(a, b))} al girar 90° alrededor del origen, en sentido positivo?`, r: [-b, a], rot: ['x', 'y'],
            pistas: ['Lo que avanzaba a la derecha ahora sube.', `La nueva altura es ${n(a)}.`],
            err: [[[b, -a], 'Ese es el giro en el otro sentido.'], [[b, a], 'Falta cambiar un signo.'], [[-a, -b], 'Esa es la media vuelta.']],
            por: `${m(`(${x}; ${y_})`)} va a ${m(`(−${y_}; ${x})`)}.`
          })
        },
        {
          tipo: 'num', ini: [2, 1, 3, 4], rnd: () => { let u, v; do { u = nz(-5, 5); v = nz(-5, 5); } while (Math.abs(u) === Math.abs(v)); return [azar(-4, 4), nz(-4, 4), u, v]; },
          make: (h, k, u, v) => ({
            q: `Una media vuelta con centro en ${m(par(h, k))}, ¿a dónde lleva ${m(par(h + u, k + v))}?`, r: [h - u, k - v], rot: ['x', 'y'],
            pistas: ['El centro es el punto medio.', `Del punto al centro hay ${m(par(-u, -v))}. Avanzá otra vez lo mismo.`],
            err: [[[-h - u, -k - v], 'Eso vale si el centro es el origen.'], [[h - v, k + u], 'Ese es un giro de 90°.']],
            por: `Desde el centro se avanza ${m(par(-u, -v))}: ${m(par(h - u, k - v))}.`
          })
        },
        {
          tipo: 'op', ini: [8, 70], rnd: () => [azar(3, 15), 10 * azar(3, 16)],
          make: (d, g) => ({
            q: `Un giro de centro O y ${g}° lleva P a P'. Si OP mide ${d} cm, ¿cuánto mide OP'?`, ok: 1, ops: ['Depende del ángulo', `${d} cm`, `${2 * d} cm`],
            pistas: ['¿Qué distancias conserva una rotación?', "P y P' están en la misma circunferencia de centro O."],
            err: [[0, 'El ángulo cambia el lugar, no la distancia al centro.'], [2, "El doble puede ser la distancia de P a P' en una media vuelta."]],
            por: 'La distancia al centro no cambia al girar.'
          })
        },
        {
          tipo: 'op', ini: [2], rnd: () => [azar(0, 2)],
          make: w => ({
            q: `Las mediatrices de dos pares de puntos correspondientes ${['se cortan en un punto', 'son la misma recta', 'son paralelas y distintas'][w]}. ¿Qué se puede decir?`, ok: w, ops: ['Ese punto es el centro del giro', 'Falta un tercer par', 'Es una traslación'],
            pistas: ['El centro tiene que estar en las dos.', '¿Cuántos puntos tienen en común?'],
            err: [[0, w === 1 ? 'Tienen infinitos puntos en común: no se sabe cuál es.' : 'No tienen puntos en común.'], [1, w === 0 ? 'Hay un solo punto en las dos: no hace falta otro par.' : 'Ya se sabe que no hay centro.'], [2, w === 0 ? 'En una traslación no se cortarían.' : 'En una traslación las mediatrices no se superponen por fuerza: con lo que hay no se sabe.']].filter(e => e[0] !== w),
            por: ['El centro está en las dos mediatrices.', 'Hace falta un punto fuera de esa recta.', 'No hay ningún punto en las dos.'][w]
          })
        },
        {
          tipo: 'txt', q: '¿Qué puntos quedan fijos en una traslación, en una simetría axial y en una rotación?',
          modelo: 'En una traslación, ninguno: todos se corren lo mismo. En una simetría axial, todos los puntos del eje. En una rotación, solo el centro, salvo que el giro sea de una vuelta entera.',
          mirar: ['Traslación: ninguno.', 'Axial: los del eje. Rotación: el centro.']
        }
      ]
    },
    {
      id: 'componer', t: 'Dos simetrías seguidas', sec: 'Secciones 4 y 4.1', pag: '109 a 112', antes: ['giro'],
      meta: 'Saber qué movimiento resulta de reflejar dos veces.',
      esencial: [
        ['Con ejes paralelos, resulta una traslación.', `Corre el doble de la distancia entre los ejes, en dirección perpendicular a ellos.`],
        ['Con ejes que se cortan, resulta una rotación.', 'El centro es el punto donde se cortan. El ángulo es el doble del que forman los ejes.'],
        ['El orden importa.', 'Al cambiarlo, el movimiento va en el sentido contrario.'],
        ['Dos espejos que forman un ángulo.', 'Se divide 360° por el ángulo. Si da un número par, es la cantidad de copias que se ven, con la real.']
      ],
      fig: () => { const b = (x0, s, c = 'g') => L(x0, 92, x0, 32, 'gr') + P([[x0, 32], [x0 + 30 * s, 44], [x0, 58]], c); return svg(340, 132, L(110, 10, 110, 104, 'eje') + L(210, 10, 210, 104, 'eje') + b(66, 1) + b(154, -1, 'cl') + b(266, 1) + T(66, 112, '1', 'f') + T(154, 112, '2', 'f') + T(266, 112, '3', 'f') + T(160, 22, 'd') + L(114, 27, 206, 27) + T(166, 128, 'de la 1 a la 3: 2d', 'f'), 'Una bandera se refleja en un eje y después en otro paralelo. La tercera quedó corrida el doble de la distancia entre los ejes') + mover('espejos', 'Mover los ejes'); },
      ejemplo: {
        t: `Ejes en ${x} = 2 y en ${x} = 6. ¿A dónde va un punto que está en ${x} = 1?`,
        pasos: [
          ['De 1 a 2 hay 1', 'La distancia al primer eje.'],
          ['2 + 1 = 3', 'Va al otro lado del primer eje.'],
          ['De 3 a 6 hay 3', 'La distancia al segundo.'],
          ['6 + 3 = 9', 'Va al otro lado del segundo.'],
          ['9 − 1 = 8', 'Se corrió 8, el doble de los 4 que hay entre los ejes.']
        ]
      },
      cuidado: 'Es el doble, no lo mismo. Con ejes a 35° el giro es de 70°.',
      videos: [['ejes-paralelos', 'Dos espejos paralelos'], ['ejes-que-se-cortan', 'Dos espejos que se cortan'], ['monedas-entre-espejos', 'Monedas entre dos espejos']],
      ej: [
        {
          tipo: 'num', ini: [5.5, 0], rnd: () => [azar(4, 30) / 2, azar(0, 1)],
          make: (d, w) => w ? {
            q: `Una figura se reflejó en dos ejes paralelos y se corrió ${n(2 * d)} cm. ¿A qué distancia están los ejes, en cm?`, r: d,
            pistas: ['¿El corrimiento es mayor o menor que la distancia entre los ejes?', 'Es el doble.'],
            err: [[4 * d, 'Es al revés: la distancia entre los ejes es la mitad.'], [2 * d, 'Ese es el corrimiento.']],
            por: m(`${n(2 * d)} ÷ 2 = ${n(d)}`)
          } : {
            q: `Dos ejes paralelos están a ${n(d)} cm. ¿Cuántos cm se corre una figura al reflejarla en los dos?`, r: 2 * d,
            pistas: ['Seguí un punto que esté sobre el primer eje.', 'La primera simetría no lo mueve. La segunda lo lleva al otro lado del segundo eje.'],
            err: [[d, 'Es el doble.']],
            por: m(`2 · ${n(d)} = ${n(2 * d)}`)
          }
        },
        {
          tipo: 'num', ini: [25], rnd: () => [5 * azar(3, 17)],
          make: a => ({
            q: `Dos ejes se cortan y forman ${a}°. ¿De cuántos grados es el giro que resulta de reflejar en los dos?`, r: 2 * a,
            pistas: ['Seguí un punto que esté sobre el primer eje.', `Queda a ${a}° del segundo eje, del otro lado.`],
            err: [[a, 'Es el doble.'], [180 - a, 'Se duplica el ángulo entre los ejes.']].filter(e => e[0] !== 2 * a),
            por: m(`2 · ${a}° = ${2 * a}°`)
          })
        },
        {
          tipo: 'num', ini: [1, 5, 3], rnd: () => { const a = azar(-4, 2); return [a, a + azar(2, 6), azar(-6, 8)]; },
          make: (a, b, v) => ({
            q: `Un punto está en ${m(`${x} = ${n(v)}`)}. Se refleja en el eje ${m(`${x} = ${n(a)}`)} y después en ${m(`${x} = ${n(b)}`)}. ¿En qué ${x} termina?`, r: v + 2 * (b - a),
            pistas: [`¿Cuánto hay entre los ejes?`, `Hay ${b - a}, y van del primero al segundo hacia la derecha.`],
            err: [[v + b - a, 'Se corre el doble de la distancia entre los ejes.'], [v - 2 * (b - a), 'Ese es el orden contrario.'], [2 * a - v, 'Falta la segunda simetría.']].filter(e => e[0] !== v + 2 * (b - a)),
            por: m(`${n(v)} + ${2 * (b - a)} = ${n(v + 2 * (b - a))}`)
          })
        },
        {
          tipo: 'num', ini: [5], rnd: () => [elegir(4, 5, 6, 7, 8)],
          make: i => ({
            q: `Dos espejos forman ${n(esp[i][0])}°. ¿Cuántas monedas se ven en total, con la real?`, r: esp[i][1],
            pistas: ['¿En cuántas regiones parten el plano?', m(`360 ÷ ${n(esp[i][0])}`)],
            err: [[esp[i][1] - 1, 'Esas son las imágenes. Falta la real.'], [esp[i][1] / 2, 'La vuelta entera tiene 360°.']],
            por: `${m(`360 ÷ ${n(esp[i][0])} = ${esp[i][1]}`)}, que es par.`
          })
        },
        {
          tipo: 'txt', q: 'Al reflejar una figura en dos ejes, ¿queda dada vuelta? ¿Y si se refleja en tres?',
          modelo: 'Cada simetría axial la da vuelta. Con dos, la segunda deshace lo que hizo la primera: queda como al principio, solo movida. Con tres queda dada vuelta otra vez.',
          mirar: ['Con dos, no.', 'Con tres, sí, porque cada una la da vuelta.']
        }
      ]
    },
    {
      id: 'figura', t: 'Ejes y giros de una figura', sec: 'Sección 5', pag: '112 a 114', antes: ['componer'],
      meta: 'Contar los movimientos que dejan una figura en su lugar.',
      esencial: [
        ['Dos figuras son congruentes si una isometría lleva una sobre la otra.', 'En triángulos alcanza con LLL, LAL o ALA. Tres ángulos iguales no alcanzan.'],
        ['El orden de rotación cuenta los giros que la dejan igual.', 'Menores que una vuelta, y contando el de 0°.'],
        ['El giro más chico es 360° dividido por el orden.', 'Con orden 5 es de 72°.'],
        ['Un polígono regular de <i>n</i> lados tiene <i>n</i> ejes y orden <i>n</i>.', ''],
        ['Si el orden es par, hay centro de simetría.', 'Alguno de los giros es de 180°.']
      ],
      fig: () => { const c = 170, y = 84, k = regu(8, 66, c, y, 22.5); let s = P(k, 'cl'); for (let i = 0; i < 8; i++) { const t = i * 22.5 * Math.PI / 180, r = 78; s += L(c - r * Math.cos(t), y + r * Math.sin(t), c + r * Math.cos(t), y - r * Math.sin(t), 'eje'); } return svg(340, 168, s + C(c, y, 3.6, 'n'), 'Un octógono regular con sus 8 ejes de simetría'); },
      ejemplo: {
        t: 'Ejes y giros de un octógono regular',
        pasos: [
          ['8 ejes', 'Tiene 8 lados. 4 ejes unen vértices opuestos y 4, puntos medios de lados opuestos.'],
          ['Orden 8', 'Un vértice puede ir a 8 lugares.'],
          ['360° ÷ 8 = 45°', 'El giro más chico. Los demás son 90°, 135°, 180°…'],
          ['Tiene centro de simetría', 'Entre los giros está el de 180°.']
        ]
      },
      cuidado: 'Una figura puede girar sobre sí misma y no tener ejes: un molinete con las aspas inclinadas, por ejemplo.',
      videos: [['volver-a-su-lugar', 'La figura que vuelve a su lugar']],
      ej: [
        {
          tipo: 'num', ini: [9], rnd: () => [elegir(9, 10, 12, 15, 18, 20, 24, 30, 36)],
          make: k => ({
            q: `¿De cuántos grados es el giro más chico que deja igual a un polígono regular de ${k} lados?`, r: 360 / k,
            pistas: ['¿A cuántos lugares puede ir un vértice?', m(`360° ÷ ${k}`)],
            err: [[180 / k, 'Una vuelta entera tiene 360°.'], [180 - 360 / k, 'Ese es el ángulo interior del polígono.']].filter(e => e[0] !== 360 / k),
            por: m(`360° ÷ ${k} = ${n(360 / k)}°`)
          })
        },
        {
          tipo: 'num', ini: [5], rnd: () => [azar(3, 8)],
          make: k => ({
            q: 'Todas las aspas son iguales. ¿Cuántos ejes de simetría tiene y cuál es su orden de rotación?' + molino(k), r: [0, k], rot: ['Ejes', 'Orden'],
            pistas: ['Si la reflejás, ¿las aspas quedan inclinadas para el mismo lado?', 'Contá a cuántos lugares puede ir un aspa.'],
            err: [[[k, k], 'Al reflejarla, las aspas se inclinan para el otro lado: no tiene ejes.'], [[k, 0], 'Están al revés.'], [[0, k - 1], 'Se cuenta también el giro de 0°.']],
            por: `Un aspa puede ir a ${k} lugares. No hay ningún eje.`
          })
        },
        {
          tipo: 'op', ini: [7, 10], rnd: () => { const a = 2 * azar(2, 7) + 1; return [a, 2 * azar(2, 8)]; },
          make: (a, b) => ({
            q: '¿Qué polígono regular tiene centro de simetría?', ok: 1, ops: [`El de ${a} lados`, `El de ${b} lados`, 'Los dos'],
            pistas: ['¿Cuál queda igual con un giro de 180°?', `En el de ${a} lados, ¿qué hay enfrente de un vértice?`],
            err: [[0, 'Enfrente de cada vértice hay un lado: con media vuelta no coincide.'], [2, `En el de ${a} lados, la media vuelta lleva un vértice al medio de un lado.`]],
            por: 'Su orden es par, y uno de los giros es de 180°.'
          })
        },
        {
          tipo: 'op', ini: [2], rnd: () => [azar(0, 3)],
          make: w => { const l = [['los tres lados: 7, 8 y 10 cm', 0], ['dos lados, de 6 y 11 cm, y el ángulo entre ellos, de 40°', 0], ['los tres ángulos: 50°, 60° y 70°', 1], ['un lado, de 9 cm, y los ángulos de sus extremos, de 35° y 80°', 0]][w]; return {
            q: `De dos triángulos se sabe que coinciden en ${l[0]}. ¿Son congruentes?`, ok: l[1], ops: ['Sí, seguro', 'Puede que no', 'No, seguro'],
            pistas: ['¿Se puede armar otro triángulo distinto con esos datos?', 'Pensá en LLL, LAL y ALA.'],
            err: [l[1] ? [0, 'Una ampliación tiene los mismos ángulos y otro tamaño.'] : [1, 'Con esos datos se arma un solo triángulo.'], [2, 'Pueden serlo.']],
            por: l[1] ? 'Los ángulos fijan la forma, no el tamaño.' : ['Es LLL.', 'Es LAL.', '', 'Es ALA.'][w] }; }
        },
        {
          tipo: 'txt', q: 'Una figura tiene exactamente dos ejes de simetría. ¿Qué ángulo forman? Usá la composición de dos simetrías.',
          modelo: 'Forman 90°. Al reflejar en los dos se obtiene un giro del doble, y ese giro lleva cada eje a un eje. Si el ángulo no fuera de 90°, el giro llevaría un eje a una recta nueva y habría más de dos.',
          mirar: ['Dice que son perpendiculares.', 'Usa el giro del doble del ángulo.']
        }
      ]
    },
    {
      id: 'cuerpos', t: 'Planos de simetría', sec: 'Sección 6', pag: '114 a 116', antes: ['figura'],
      meta: 'Encontrar por dónde se corta un cuerpo para que una mitad sea el reflejo de la otra.',
      esencial: [
        ['En el espacio, el espejo es un plano.', 'Las dos mitades son reflejo una de la otra.'],
        ['Que las mitades sean iguales no alcanza.', 'Una tiene que ser el reflejo de la otra en ese corte.'],
        ['Una caja de tres medidas distintas tiene 3 planos.', 'Paralelos a las caras, por el centro.'],
        ['Con base cuadrada, y altura distinta, tiene 5.', 'Se agregan los 2 que pasan por las diagonales de la base.'],
        ['El cubo tiene 9.', '3 paralelos a las caras y 6 por aristas opuestas.']
      ],
      fig: () => { const cj = (x0, y0, a, h, d) => [[x0, y0], [x0 + a, y0], [x0 + a, y0 - h], [x0, y0 - h], [x0 + d, y0 - d * .6], [x0 + a + d, y0 - d * .6], [x0 + a + d, y0 - h - d * .6], [x0 + d, y0 - h - d * .6]], dib = (x0, corte) => { const v = cj(x0, 126, 76, 76, 34), l = (i, j, c = '') => L(...v[i], ...v[j], c); return corte(v) + l(0, 1) + l(1, 2) + l(2, 3) + l(3, 0) + l(1, 5) + l(5, 6) + l(6, 2) + l(6, 7) + l(7, 3) + l(0, 4, 'eje') + l(4, 5, 'eje') + l(4, 7, 'eje'); }, md = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; return svg(340, 156, dib(30, v => P([md(v[0], v[1]), md(v[3], v[2]), md(v[7], v[6]), md(v[4], v[5])], 'g')) + dib(196, v => P([v[0], v[3], v[6], v[5]], 'g')) + T(84, 148, 'paralelo a dos caras') + T(250, 148, 'por dos aristas'), 'Dos cubos: uno cortado por un plano paralelo a dos caras y otro por un plano que pasa por dos aristas opuestas'); },
      ejemplo: {
        t: '¿Cuántos planos de simetría tiene una caja de 10 × 10 × 25 cm?',
        pasos: [
          ['Base cuadrada', 'La de 10 por 10. La altura es distinta.'],
          ['3 planos', 'Paralelos a las caras, por el centro.'],
          ['2 planos más', 'Por las diagonales de la base.'],
          ['5 en total', 'Los que pasan por aristas de la base no sirven: 25 no es 10.']
        ]
      },
      cuidado: 'Si las tres medidas son distintas, el corte por dos aristas opuestas da mitades iguales, pero no es un plano de simetría.',
      videos: [['espejos-de-un-cubo', '¿Cuántos espejos tiene un cubo?']],
      ej: [
        {
          tipo: 'num', ini: [8, 14, 14], rnd: () => { const a = azar(4, 20), b = a + azar(1, 9), c = b + azar(1, 9), w = azar(0, 3); return w === 0 ? [a, b, c] : w === 1 ? [a, a, c] : w === 2 ? [a, c, c] : [b, b, b]; },
          make: (a, b, c) => { const k = new Set([a, b, c]).size, r = [0, 9, 5, 3][k]; return {
            q: `¿Cuántos planos de simetría tiene una caja de ${a} × ${b} × ${c} cm?`, r,
            pistas: ['¿Cuántas medidas son iguales?', ['', 'Es un cubo.', 'Tiene dos caras cuadradas.', 'Las tres son distintas.'][k]],
            err: [[3, 'Faltan los que pasan por diagonales de caras cuadradas.'], [5, k === 1 ? 'Es un cubo: tiene más.' : 'Ninguna cara es cuadrada: las diagonales no sirven.'], [9, 'Eso es si las tres medidas son iguales.']].filter(e => e[0] !== r),
            por: ['', '3 paralelos a las caras y 6 por aristas opuestas.', '3 paralelos a las caras y 2 por las diagonales del cuadrado.', 'Solo los 3 paralelos a las caras.'][k] }; }
        },
        {
          tipo: 'num', ini: [5], rnd: () => [elegir(5, 6, 8, 9, 10, 11, 12)],
          make: k => ({
            q: `Un prisma recto tiene como base un polígono regular de ${k} lados. ¿Cuántos planos de simetría tiene?`, r: k + 1,
            pistas: [`¿Cuántos ejes de simetría tiene la base?`, 'Falta el plano que separa arriba y abajo.'],
            err: [[k, 'Falta el plano paralelo a las bases.'], [2 * k, `Los ejes de la base son ${k}.`]],
            por: `${k} por los ejes de la base y 1 paralelo a las bases.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 2)],
          make: w => ({
            q: `Un cubo gira alrededor de una recta que pasa por ${['los centros de dos caras opuestas', 'dos vértices opuestos', 'los puntos medios de dos aristas opuestas'][w]}. ¿Cuál es el orden?`, ok: [2, 1, 0][w], ops: ['2', '3', '4'],
            pistas: [['¿Qué forma tiene la cara que gira?', '¿Cuántas aristas salen de cada vértice?', '¿Qué giro deja la arista en su lugar?'][w], ['Un cuadrado.', 'Tres.', 'Media vuelta, además del giro de 0°.'][w]],
            err: [[0, w === 0 ? 'También queda igual con un cuarto de vuelta.' : 'Con media vuelta no queda igual: del vértice salen 3 aristas.'], [1, w === 0 ? 'La cara es un cuadrado: puede ir a 4 posiciones.' : 'Solo queda igual con media vuelta y con 0°.'], [2, w === 1 ? 'Del vértice salen 3 aristas, no 4.' : 'Un cuarto de vuelta no deja la arista en su lugar.']].filter(e => e[0] !== [2, 1, 0][w]),
            por: ['La cara cuadrada tiene 4 posiciones.', 'Las 3 aristas del vértice se van cambiando.', 'Hay 2 posiciones.'][w]
          })
        },
        {
          tipo: 'op', ini: [6, 9, 15], rnd: () => { const a = azar(3, 9), b = a + azar(1, 6); return [a, b, b + azar(1, 9)]; },
          make: (a, b, c) => ({
            q: `Una caja de ${a} × ${b} × ${c} cm se corta por dos aristas opuestas. ¿Es un plano de simetría?`, ok: 2, ops: ['Sí, las mitades son iguales', 'No, las mitades son distintas', 'No, una no es el reflejo de la otra'],
            pistas: ['Mirá una cara cortada por la diagonal.', '¿El reflejo de un rectángulo en su diagonal cae sobre él mismo?'],
            err: [[0, 'Son iguales, pero no alcanza: falta que una sea el reflejo de la otra.'], [1, 'Sí son iguales: una se lleva sobre la otra girando.']],
            por: 'La diagonal de un rectángulo no cuadrado no es eje de simetría.'
          })
        },
        {
          tipo: 'txt', q: 'Una lata cilíndrica, ¿cuántos planos de simetría tiene? Describilos.',
          modelo: 'Infinitos. Todos los planos que pasan por el eje del cilindro la cortan en dos mitades que son reflejo una de la otra. Además hay uno perpendicular al eje, a media altura.',
          mirar: ['Dice que son infinitos y pasan por el eje.', 'Nombra también el de media altura.']
        }
      ]
    }
  ],

  diag: [
    { t: 'trasladar', q: `¿A dónde va ${m('(3; −8)')} con el vector ${m('(−5; 2)')}?`, ok: 0, ops: ['(−2; −6)', '(8; −10)', '(−2; 6)'], err: { 1: 'Se suma el vector, no se resta.', 2: '−8 + 2 es −6.' } },
    { t: 'trasladar', q: '¿Qué distancia hay entre (0; 0) y (9; 12)?', ok: 2, ops: ['21', '225', '15'], err: { 0: 'Esa es la suma de los catetos.', 1: 'Falta la raíz cuadrada.' } },
    { t: 'simetrias', q: '¿Cuál es el simétrico de (4; 7) respecto del eje horizontal?', ok: 1, ops: ['(−4; 7)', '(4; −7)', '(−4; −7)'], err: { 0: 'Ese es el reflejo en el eje vertical.', 2: 'Esa es la simetría respecto del origen.' } },
    { t: 'simetrias', q: '¿Qué movimiento da vuelta la figura, como un espejo?', ok: 0, ops: ['La simetría axial', 'La simetría central', 'La traslación'], err: { 1: 'Es una media vuelta: alcanza con girar el calco.', 2: 'Solo la corre.' } },
    { t: 'giro', q: '¿A dónde va (8; 0) al girar 90° en sentido positivo alrededor del origen?', ok: 2, ops: ['(0; −8)', '(−8; 0)', '(0; 8)'], err: { 0: 'Ese es el sentido de las agujas del reloj.', 1: 'Esa es la media vuelta.' } },
    { t: 'giro', q: "¿Dónde está el centro de un giro que lleva A a A'?", ok: 1, ops: ["En el medio de AA'", "En algún punto de la mediatriz de AA'", 'En A'], err: { 0: 'Eso pasa solo si es media vuelta.', 2: 'El centro queda fijo, y A se movió.' } },
    { t: 'componer', q: 'Se refleja en dos ejes paralelos que están a 9 cm. ¿Qué resulta?', ok: 0, ops: ['Una traslación de 18 cm', 'Una traslación de 9 cm', 'Una rotación'], err: { 1: 'Se corre el doble.', 2: 'Para girar, los ejes tienen que cortarse.' } },
    { t: 'componer', q: 'Dos ejes se cortan a 40°. ¿Qué giro resulta de reflejar en los dos?', ok: 2, ops: ['40°', '140°', '80°'], err: { 0: 'Es el doble.', 1: 'No es el suplementario: es el doble.' } },
    { t: 'figura', q: 'Una figura tiene orden de rotación 6. ¿De cuánto es su giro más chico?', ok: 1, ops: ['30°', '60°', '6°'], err: { 0: 'Se divide 360°, no 180°.', 2: 'El orden es la cantidad de giros.' } },
    { t: 'figura', q: '¿Cuántos ejes de simetría tiene un heptágono regular (7 lados)?', ok: 0, ops: ['7', '14', 'Ninguno'], err: { 1: 'Cada eje une un vértice con el lado opuesto: hay uno por vértice.', 2: 'Cada recta por un vértice y el centro es un eje.' } },
    { t: 'cuerpos', q: '¿Cuántos planos de simetría tiene una caja de 3 × 6 × 8 cm?', ok: 2, ops: ['9', '5', '3'], err: { 0: 'Eso es en un cubo.', 1: 'Eso es con una cara cuadrada, y acá no hay.' } },
    { t: 'cuerpos', q: '¿Cuándo un plano que corta un cuerpo es de simetría?', ok: 1, ops: ['Cuando las mitades tienen el mismo volumen', 'Cuando una mitad es el reflejo de la otra', 'Cuando pasa por el centro'], err: { 0: 'Eso no alcanza.', 2: 'Muchos planos pasan por el centro y no son de simetría.' } }
  ],

  examen: [
    { temas: ['trasladar'], q: ['Un triángulo tiene vértices (−2; 3), (4; 3) y (−2; 11).', ['Trasladalo por el vector (5; −6).', 'Calculá los tres lados del primero.', '¿Hace falta calcular los del segundo? ¿Por qué?']],
      res: ['<b>a)</b> (3; −3), (9; −3) y (3; 5).', `<b>b)</b> 6, 8 y ${m(`${raiz('6<sup>2</sup> + 8<sup>2</sup>')} = 10`)}.`, '<b>c)</b> No. La traslación conserva las distancias: miden lo mismo.'],
      si: 'En c usa que es una isometría.', no: 'Trasladar un solo vértice.' },
    { temas: ['simetrias'], q: ['Trabajá con el punto P(−3; 5).', ['Reflejalo en el eje vertical, en el horizontal y en el origen.', '¿Qué centro lleva P a (9; 1)?']],
      res: ['<b>a)</b> (3; 5), (−3; −5) y (3; −5).', '<b>b)</b> El punto medio: (3; 3).'],
      si: 'Distingue cuál coordenada cambia en cada caso.', no: 'En b, contestar (12; −4), la diferencia.' },
    { temas: ['giro'], q: ["Un giro lleva A(3; 0) a A'(0; 3) y B(5; 2) a B'(−2; 5).", ["¿Cuáles son las mediatrices de AA' y de BB'?", '¿Cuál es el centro? Comprobalo.', '¿Cuánto mide el giro?']],
      res: [`<b>a)</b> La de AA' es ${m(`${y2} = ${x}`)}. La de BB' pasa por el medio, (1,5; 3,5), y por el origen: ${m(`${y2} = ${fr(7, 3)}${x}`)}.`, "<b>b)</b> Se cortan en el origen. OA y OA' miden 3. OB y OB', los dos √29.", `<b>c)</b> 90°: ${m(`(${x}; ${y_})`)} va a ${m(`(−${y_}; ${x})`)}.`],
      si: 'Comprueba que el centro está a la misma distancia de cada par.', no: "Usar un solo par y elegir el medio de AA'." },
    { temas: ['componer'], q: ['Contestá y explicá.', ['Dos ejes verticales están en x = −1 y en x = 6. ¿Qué movimiento resulta de reflejar en el primero y después en el segundo?', '¿Qué ángulo tienen que formar dos ejes para que resulte un giro de 130°?', 'Dos espejos forman 20°. ¿Cuántas imágenes se ven, sin contar la moneda real?']],
      res: ['<b>a)</b> Una traslación de 14 hacia la derecha: el doble de 7.', '<b>b)</b> La mitad: 65°.', `<b>c)</b> ${m('360 ÷ 20 = 18')}, que es par. Son 18 en total y 17 imágenes.`],
      si: 'En a dice también el sentido.', no: 'En c, contestar 18 imágenes.' },
    { temas: ['figura'], q: ['Un polígono regular tiene como giro más chico el de 24°.', ['¿Cuántos lados tiene?', '¿Cuántos ejes?', '¿Tiene centro de simetría?']],
      res: [`<b>a)</b> ${m('360 ÷ 24 = 15')}.`, '<b>b)</b> 15: cada uno une un vértice con el medio del lado opuesto.', '<b>c)</b> No: 15 es impar. Ningún giro que lo deja igual es de 180°.'],
      si: 'En c lo justifica con el giro de 180°.', no: 'Decir que todos los polígonos regulares lo tienen.' },
    { temas: ['cuerpos'], q: ['Contá los planos de simetría y describilos.', ['Una caja de 7 × 7 × 20 cm.', 'Una caja de 7 × 7 × 7 cm.', 'Un prisma recto cuya base es un hexágono regular.']],
      res: ['<b>a)</b> 5: tres paralelos a las caras y dos por las diagonales de la base.', '<b>b)</b> 9: tres paralelos a las caras y seis por aristas opuestas.', '<b>c)</b> 7: uno por cada eje del hexágono, que son 6, y uno paralelo a las bases.'],
      si: 'Los cuenta sin repetir y dice por dónde pasan.', no: 'En c, olvidar el que separa arriba y abajo.' }
  ]
};
})();

CAPS[8].resumen = {
  trasladar: [
    ['Correr todo lo mismo', 'Cada punto avanza igual, en la misma dirección. La figura no se deforma ni se da vuelta.', 'En el dibujo, A pasa de (−2; −2) a (3; 1): 5 a la derecha y 3 hacia arriba.', '{(x; y)} va a {(x + a; y + b)}.', 'Se llama traslación, y {(a; b)} es su vector.'],
    ['Medir en línea recta entre dos puntos', 'Las diferencias de las coordenadas son los catetos de un triángulo rectángulo. La distancia es la hipotenusa.', 'De (−3; 4) a (5; −2) hay 8 en horizontal y 6 en vertical: {√(64 + 36) = 10}.', '{d = √((x_2 − x_1)^{2} + (y_2 − y_1)^{2})}', '']
  ],
  simetrias: [
    ['Reflejar en una recta', 'Cada punto pasa al otro lado, a la misma distancia. La recta es la mediatriz entre el punto y su imagen.', 'En el dibujo, (5; 2) se refleja en el eje vertical y va a (−5; 2).', 'Eje vertical: {(x; y)} va a {(−x; y)}.<br>Eje horizontal: {(x; y)} va a {(x; −y)}.', 'Se llama simetría axial. Da vuelta la figura.'],
    ['Dar media vuelta', 'El centro queda en el medio entre cada punto y su imagen.', 'Respecto del origen, (5; 2) va a (−5; −2).', 'Con centro en el origen: {(x; y)} va a {(−x; −y)}.', 'Se llama simetría central. No da vuelta la figura.']
  ],
  giro: [
    ['Girar', 'Todos los puntos giran el mismo ángulo y siguen a la misma distancia del centro.', 'En el dibujo, el giro es de 90°: A(6; 1) va a (−1; 6).', 'Girar 90° alrededor del origen: {(x; y)} va a {(−y; x)}.', 'El sentido positivo es contrario al de las agujas del reloj.'],
    ['Encontrar el centro', 'El centro está a la misma distancia de un punto y de su imagen. Trazás la mediatriz de dos pares y mirás dónde se cortan.', "Si las mediatrices de AA' y BB' se cortan en O, ese es el centro.", '', 'Si son paralelas y distintas, es una traslación. Si son la misma recta, falta otro par.']
  ],
  componer: [
    ['Dos espejos paralelos', 'Reflejar en uno y después en el otro corre la figura el doble de lo que los separa.', 'Si están a 4 cm, la figura se corre 8 cm.', 'Ejes paralelos a distancia {d}: traslación de {2 · d}.', 'En dirección perpendicular a los ejes.'],
    ['Dos espejos que se cortan', 'Reflejar en los dos gira la figura el doble del ángulo que forman.', 'Con ejes a 35°, gira 70°.', 'Ejes con ángulo {α}: rotación de {2 · α}, con centro donde se cortan.', 'Si cambiás el orden, gira para el otro lado.'],
    ['Contar monedas entre dos espejos', 'Dividís la vuelta entera por el ángulo.', 'Con espejos a 18°, {360 ÷ 18 = 20}: la real y 19 imágenes.', '', 'Sirve cuando la división da un número par.']
  ],
  figura: [
    ['Cuántos giros la dejan igual', 'Contás a cuántos lugares puede ir un vértice. Se cuenta también no moverla.', 'En el octógono del dibujo son 8, y el giro más chico es de {360 ÷ 8 = 45} grados.', 'Un polígono regular de {n} lados tiene {n} ejes y {n} giros.', 'Esa cantidad se llama orden de rotación. Si es par, hay centro de simetría.'],
    ['Cuándo dos figuras son iguales', 'Cuando un movimiento sin deformar lleva una sobre la otra.', 'Dos triángulos con lados de 7, 8 y 10 cm son iguales, aunque uno esté girado.', 'En triángulos alcanza con:<br>tres lados;<br>dos lados y el ángulo entre ellos;<br>un lado y los ángulos de sus extremos.', 'Se llaman figuras congruentes. Tres ángulos iguales no alcanzan.']
  ],
  cuerpos: [
    ['Cortar un cuerpo como un espejo', 'El corte es de simetría si una mitad es el reflejo de la otra.', 'El cubo tiene 9 cortes así: 3 paralelos a las caras y 6 por aristas opuestas.', 'Caja con tres medidas distintas: 3.<br>Con dos iguales: 5.<br>Cubo: 9.', 'Que las mitades sean iguales no alcanza.']
  ]
};
CAPS[8].figs = { trasladar: 0, simetrias: 0, giro: 0, componer: 0, figura: 0, cuerpos: 0 };
