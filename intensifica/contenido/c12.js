// Capítulo 12
CAPS[12] = (() => {
const med = l => { const k = l.length / 2 | 0; return l.length % 2 ? l[k] : (l[k - 1] + l[k]) / 2; };
const cu = l => { const k = l.length / 2 | 0; return [med(l.slice(0, k)), med(l), med(l.slice(l.length - k))]; };
const suma_ = l => l.reduce((a, b) => a + b, 0), li = l => l.map(v => n(v)).join('; ');
const lista = (k, a, b) => { const l = []; for (let i = 0; i < k; i++) l.push(azar(a, b)); return l.sort((u, v) => u - v); };
// Diagramas de caja. cajas: [[rótulo, [mín, Q1, Q2, Q3, máx], [atípicos]]]
function caja({ a = 0, b, paso, cajas, nombres, rot = '' }) {
  const X = v => (cajas.some(c => c[0]) ? 34 : 20) + (v - a) * (cajas.some(c => c[0]) ? 286 : 300) / (b - a); let s = '', y = nombres ? 30 : 8;
  cajas.forEach(([t, [m0, q1, q2, q3, m1], at = []]) => {
    s += L(X(m0), y + 15, X(q1), y + 15, 'gr') + L(X(q3), y + 15, X(m1), y + 15, 'gr') + L(X(m0), y + 8, X(m0), y + 22, 'gr') + L(X(m1), y + 8, X(m1), y + 22, 'gr') + R(X(q1), y, X(q3) - X(q1), 30, 'g') + L(X(q2), y, X(q2), y + 30, 'gr') + at.map(v => C(X(v), y + 15, 4, 'n')).join('') + (t ? T(12, y + 20, t, 'f') : '');
    if (nombres) s += [[m0, 'mín.'], [q1, 'Q1'], [q2, 'Q2'], [q3, 'Q3'], [m1, 'máx.']].map(([v, r]) => T(X(v), y - 9, r, 'f')).join('');
    y += 44;
  });
  s += L(X(a), y, X(b), y); for (let v = a; v <= b + 1e-9; v += paso) s += L(X(v), y - 4, X(v), y + 4) + T(X(v), y + 19, n(v));
  return svg(340, y + 26, s, rot);
}
const enc = tabla(['Peso (kg)', 'Encomiendas'], [['[0; 10)', 16], ['[10; 20)', 40], ['[20; 30)', 16], ['[30; 50)', 8]]);
const acum = tabla(['Menos de…', 'Porcentaje'], [['10 kg', '20 %'], ['20 kg', '70 %'], ['30 kg', '90 %'], ['50 kg', '100 %']]);
const G_ = a => a * Math.PI / 180;
return {
  num: 12, titulo: 'Estadística: cuartiles y diagramas de caja', corto: 'cuartiles y diagramas de caja', neg: true,
  mapa: [['muestra'], ['marcas', 'cuartiles'], ['percentiles', 'caja'], ['comparar'], ['atipicos']],
  fuera: 'El índice de desarrollo humano (sección 1, página 166) no está en esta ruta. Si entra, estudialo del libro.',
  previo: 'Este capítulo usa la media, la mediana y la frecuencia acumulada (Matemática 2). El libro las recuerda en las secciones 1 y 3.',
  pregunta: 'dos heladerías tardan, en promedio, lo mismo en atender. ¿Da igual a cuál ir?',

  temas: [
    {
      id: 'marcas', t: 'Media de datos agrupados', sec: 'Sección 1', pag: '164 a 166', antes: [],
      meta: 'Estimar la media cuando solo tenés intervalos.',
      esencial: [
        ['La marca de clase es el punto medio del intervalo.', `La de ${m('[10; 20)')} es 15.`],
        ['Se hace como si todos los datos del intervalo valieran la marca.', 'Marca por frecuencia, se suma todo y se divide por la cantidad de datos.'],
        ['El resultado es una estimación.', 'Los datos exactos no se conocen.'],
        ['La media verdadera está entre dos cotas.', 'Una usa los extremos izquierdos; la otra, los derechos.']
      ],
      ejemplo: {
        t: 'Estimar el peso medio de 80 encomiendas',
        fig: () => enc,
        pasos: [
          ['5, 15, 25 y 40', 'Las marcas de clase. El último intervalo es más ancho.'],
          ['80 + 600 + 400 + 320 = 1.400', 'Cada marca por su frecuencia: 5 · 16, 15 · 40, 25 · 16 y 40 · 8.'],
          ['1.400 ÷ 80 = 17,5', 'La estimación: 17,5 kg.'],
          ['960 ÷ 80 = 12', 'La cota de abajo, con 0, 10, 20 y 30.'],
          ['1.840 ÷ 80 = 23', 'La de arriba, con 10, 20, 30 y 50. La media está entre 12 kg y 23 kg.']
        ]
      },
      cuidado: 'Se divide por la cantidad de datos, no por la cantidad de intervalos.',
      videos: [['franja-de-la-media', '¿Dónde puede estar la media?']],
      ej: [
        {
          tipo: 'num', ini: [30, 45], rnd: () => { const a = azar(0, 60), d = azar(3, 30); return [a, a + d]; },
          make: (a, b) => ({
            q: `¿Cuál es la marca de clase de ${m(`[${a}; ${b})`)}?`, r: (a + b) / 2,
            pistas: ['Es el punto medio del intervalo.', `Sumá los extremos: ${a + b}.`],
            err: [[b - a, 'Ese es el ancho del intervalo.'], [(b - a) / 2, 'Esa es la mitad del ancho. Falta sumarla al extremo izquierdo.'], [a + b, 'Falta dividir por 2.']].filter((e, i, z) => e[0] !== (a + b) / 2 && !z.slice(0, i).some(q => q[0] === e[0])),
            por: m(`${fr(`${a} + ${b}`, 2)} = ${n((a + b) / 2)}`)
          })
        },
        {
          tipo: 'num', ini: [4, 10, 6], rnd: () => { let f; do f = [azar(2, 12), azar(2, 14), azar(2, 12)]; while (suma_(f) !== 20 || f[0] === f[2]); return f; },
          make: (a, b, c) => { const t = 5 * a + 15 * b + 25 * c; return {
            q: `Se midieron 20 llamadas, en minutos. Estimá la media.` + tabla(['Minutos', 'Llamadas'], [['[0; 10)', a], ['[10; 20)', b], ['[20; 30)', c]]), r: t / 20,
            pistas: ['¿Cuáles son las marcas de clase?', m(`5 · ${a} + 15 · ${b} + 25 · ${c} = ${n(t)}`)],
            err: [[15, 'Eso es la media de las marcas. Falta tener en cuenta cuántas llamadas hay en cada intervalo.'], [t / 3, 'Se divide por la cantidad de datos, no de intervalos.'], [(10 * b + 20 * c) / 20, 'Usaste los extremos izquierdos: esa es una cota.']].filter(e => Math.abs(e[0] - t / 20) > 1e-9),
            por: m(`${n(t)} ÷ 20 = ${n(t / 20)}`) }; }
        },
        {
          tipo: 'num', ini: [5, 9, 6], rnd: () => { let f; do f = [azar(2, 12), azar(2, 14), azar(2, 12)]; while (suma_(f) !== 20); return f; },
          make: (a, b, c) => { const i = 4 * b + 8 * c, d = i + 80; return {
            q: `Se midieron 20 plantas, en cm. ¿Entre qué valores está seguro la media?` + tabla(['Altura (cm)', 'Plantas'], [['[0; 4)', a], ['[4; 8)', b], ['[8; 12)', c]]), r: [i / 20, d / 20], rot: ['cota de abajo', 'cota de arriba'],
            pistas: ['Para la de abajo, hacé como si todas midieran el extremo izquierdo.', m(`0 · ${a} + 4 · ${b} + 8 · ${c} = ${n(i)}`)],
            err: [[[0, 12], 'Es cierto, pero se puede achicar: usá las frecuencias.']],
            por: `${m(`${n(i)} ÷ 20 = ${n(i / 20)}`)} y ${m(`${n(d)} ÷ 20 = ${n(d / 20)}`)}.` }; }
        },
        {
          tipo: 'op', ini: [31, 37, 38.5], rnd: () => { const a = azar(10, 40), d = elegir(4, 6, 8), w = azar(0, 1); return [a, a + d, w ? a + azar(1, d - 1) : a + d + 1.5]; },
          make: (a, b, v) => { const si = v < b; return {
            q: `Con los extremos de los intervalos se calcularon las cotas de una media: ${a} y ${b}. Alguien dice que la media verdadera es ${n(v)}. ¿Puede ser?`, ok: si ? 0 : 1, ops: ['Sí', 'No', `Solo si fuera ${n((a + b) / 2)}`],
            pistas: ['¿Qué aseguran las cotas?', `La media verdadera está entre ${a} y ${b}.`],
            err: [si ? [1, 'Está entre las dos cotas: puede ser.'] : [0, 'Queda fuera de las cotas.'], [2, 'Esa es la estimación. La verdadera puede ser otra.']],
            por: si ? 'Está entre las cotas.' : 'Queda fuera de las cotas.' }; }
        },
        {
          tipo: 'txt', q: '¿En qué caso la estimación con marcas de clase puede estar muy lejos de la media verdadera?',
          modelo: 'Cuando los intervalos son muy anchos y los datos no se reparten parejos adentro. Por ejemplo, si casi todos están cerca de un extremo, la marca los representa mal.',
          mirar: ['Nombra intervalos anchos.', 'Dice que los datos están amontonados en un extremo.']
        }
      ]
    },
    {
      id: 'cuartiles', t: 'Cuartiles', sec: 'Sección 2', pag: '167 y 168', antes: [],
      meta: 'Partir una lista ordenada en cuatro partes iguales.',
      esencial: [
        ['Primero, ordenar los datos.', 'De menor a mayor, con los repetidos.'],
        ['Q2 es la mediana.', 'El dato del medio, o el promedio de los dos del medio.'],
        ['Q1 es la mediana de la mitad de abajo y Q3, la de la mitad de arriba.', 'Si la cantidad de datos es impar, la mediana no entra en ninguna mitad.'],
        ['El rango intercuartil es Q3 − Q1.', 'Dice cuánto ocupa la mitad central de los datos.']
      ],
      ejemplo: {
        t: 'Cuartiles de 14; 9; 21; 5; 9; 17; 12; 24; 16',
        pasos: [
          ['5; 9; 9; 12; 14; 16; 17; 21; 24', 'Ordenamos. Son 9 datos.'],
          ['Q2 = 14', 'El quinto: quedan 4 de cada lado.'],
          ['5; 9; 9; 12', 'La mitad de abajo, sin el 14.'],
          ['Q1 = (9 + 9) ÷ 2 = 9', 'El promedio de los dos del medio.'],
          ['Q3 = (17 + 21) ÷ 2 = 19', 'Lo mismo con 16; 17; 21; 24.'],
          ['19 − 9 = 10', 'El rango intercuartil.']
        ]
      },
      cuidado: 'Los cuartiles se buscan por lugar en la lista ordenada, no dividiendo el mayor por 4.',
      videos: [['parada-y-mediana', '¿Dónde va la parada?']],
      ej: [
        {
          tipo: 'num', ini: [3, 5, 8, 9, 12, 13, 16, 20], rnd: () => lista(8, 1, 30),
          make: (...l) => { const [a, b, c] = cu(l); return {
            q: `Calculá los cuartiles de ${m(li(l))}.`, r: [a, b, c], rot: ['Q1', 'Q2', 'Q3'],
            pistas: ['Son 8 datos. ¿Entre cuáles cae la mediana?', `La mitad de abajo es ${m(li(l.slice(0, 4)))}.`],
            err: [[[l[1], b, l[5]], 'Con 4 datos en cada mitad, se promedian los dos del medio.']].filter(e => String(e[0]) !== String([a, b, c])),
            por: `Q1 = ${n(a)}, Q2 = ${n(b)} y Q3 = ${n(c)}.` }; }
        },
        {
          tipo: 'num', ini: [2, 4, 7, 7, 10, 11, 15], rnd: () => lista(7, 1, 25),
          make: (...l) => { const [a, b, c] = cu(l); return {
            q: `Calculá los cuartiles de ${m(li(l))}.`, r: [a, b, c], rot: ['Q1', 'Q2', 'Q3'],
            pistas: ['Son 7 datos: la mediana es el cuarto y no entra en ninguna mitad.', `La mitad de abajo es ${m(li(l.slice(0, 3)))}.`],
            err: [[[(l[1] + l[2]) / 2, b, (l[4] + l[5]) / 2], 'La mediana no entra en ninguna de las dos mitades.']].filter(e => String(e[0]) !== String([a, b, c])),
            por: `Q1 = ${a}, Q2 = ${b} y Q3 = ${c}.` }; }
        },
        {
          tipo: 'num', ini: [13.5, 22, 31], rnd: () => { const a = azar(5, 30) + elegir(0, .5), b = a + azar(2, 10); return [a, b, b + azar(2, 12)]; },
          make: (a, b, c) => ({
            q: `En una lista, Q1 es ${n(a)}, la mediana es ${n(b)} y Q3 es ${n(c)}. ¿Cuánto vale el rango intercuartil?`, r: c - a,
            pistas: ['¿Entre qué valores está la mitad central de los datos?', 'Entre Q1 y Q3.'],
            err: [[c - b, 'Va desde Q1, no desde la mediana.'], [b - a, 'Va hasta Q3, no hasta la mediana.'], [(a + c) / 2, 'Es una distancia: se resta.']].filter((e, i, z) => e[0] !== c - a && !z.slice(0, i).some(q => q[0] === e[0])),
            por: m(`${n(c)} − ${n(a)} = ${n(c - a)}`)
          })
        },
        {
          tipo: 'op', ini: [40], rnd: () => [4 * azar(6, 50)],
          make: k => ({
            q: `Una lista tiene ${k} datos distintos. ¿Cuántos quedan por encima de Q3?`, ok: 2, ops: [`${k / 2}`, `${3 * k / 4}`, `${k / 4}`],
            pistas: ['¿En cuántas partes iguales parten los cuartiles?', 'Por encima de Q3 queda una de las cuatro.'],
            err: [[0, 'Esos son los que quedan por encima de la mediana.'], [1, 'Esos son los que quedan por debajo.']],
            por: m(`${k} ÷ 4 = ${k / 4}`)
          })
        },
        {
          tipo: 'txt', q: 'Alguien calcula los cuartiles de 8; 3; 10; 5 y dice que la mediana es 6,5, el promedio de 3 y 10. ¿Le creés?',
          modelo: 'La mediana es 6,5, pero por casualidad: tomó los del medio sin ordenar. Ordenados son 3; 5; 8; 10, y el promedio de 5 y 8 es 6,5. Con otra lista le habría dado distinto. Primero hay que ordenar.',
          mirar: ['Dice que falta ordenar.', 'Muestra la cuenta con 5 y 8.']
        }
      ]
    },
    {
      id: 'percentiles', t: 'Percentiles', sec: 'Sección 3', pag: '168 y 169', antes: ['marcas', 'cuartiles'],
      meta: 'Entender un percentil y leerlo en la acumulada.',
      esencial: [
        ['El percentil 80 deja por debajo al 80 % de los datos.', 'Compara a cada uno con el grupo.'],
        ['Q1 es el percentil 25; la mediana, el 50; Q3, el 75.', 'Son la misma idea con otros cortes.'],
        ['Con datos agrupados se usa la acumulada, en porcentaje.', 'Primero se busca en qué intervalo cae.'],
        ['Dentro del intervalo se supone reparto parejo.', 'Se avanza en proporción.']
      ],
      fig: () => ejes({ ex: [0, 50, 10], ey: [0, 100, 20], alto: 190, nx: 'kg', ny: '%', lineas: [], fondo: (X, Y) => `<polyline points="${[[0, 0], [10, 20], [20, 70], [30, 90], [50, 100]].map(([a, b]) => X(a) + ',' + Y(b)).join(' ')}" class="gr" fill="none"/>`, guias: [[0, 50, 16, 50], [16, 50, 16, 0]], puntos: [[16, 50, '16 kg', 26, 12]], rot: 'Acumulada de las 80 encomiendas, en porcentaje. Desde 50 % se llega a la línea y se baja a 16 kg' }),
      ejemplo: {
        t: 'Percentil 50 del peso de las 80 encomiendas',
        fig: () => acum,
        pasos: [
          [`Está en ${m('[10; 20)')}`, 'La acumulada pasa de 20 % a 70 %.'],
          ['50 ÷ 10 = 5', 'Ahí sube 50 % en 10 kg: 5 % por kg.'],
          ['50 − 20 = 30', 'Lo que falta subir desde el borde.'],
          ['30 ÷ 5 = 6', 'Los kg que hay que avanzar.'],
          ['10 + 6 = 16', 'La mitad de las encomiendas pesa menos de 16 kg.']
        ]
      },
      cuidado: 'Un percentil no es una nota ni un porcentaje de respuestas correctas. Dice qué parte del grupo quedó por debajo.',
      videos: [['percentil-del-grupo', 'Creció y bajó de percentil']],
      ej: [
        {
          tipo: 'num', ini: [70, 200], rnd: () => [5 * azar(2, 19), elegir(100, 200, 300, 400, 500)],
          make: (k, t) => ({
            q: `En una carrera con ${t} personas, los tiempos se ordenaron de menor a mayor. ¿Cuántas personas, más o menos, tienen un tiempo menor que el percentil ${k}?`, r: k * t / 100,
            pistas: [`¿Qué parte del grupo queda por debajo del percentil ${k}?`, `El ${k} % de ${t}.`],
            err: [[t - k * t / 100, 'Esas son las que quedan por encima.'], [k, `Eso es si fueran 100 personas.`]].filter(e => e[0] !== k * t / 100),
            por: m(`${n(k / 100)} · ${t} = ${n(k * t / 100)}`)
          })
        },
        {
          tipo: 'num', ini: [80], rnd: () => [elegir(5, 10, 25, 30, 35, 40, 45, 55, 60, 65, 75, 80, 85, 95)],
          make: k => { const t = [[0, 0], [10, 20], [20, 70], [30, 90], [50, 100]], i = t.findIndex((q, j) => j && k < q[1]), [a, u] = t[i - 1], [b, v] = t[i], s = (v - u) / (b - a), r = a + (k - u) / s; return {
            q: `Estimá el percentil ${k} de estos pesos, en kg.` + acum, r,
            pistas: ['¿Entre qué porcentajes cae?', `En ${m(`[${a}; ${b})`)} sube ${v - u} % en ${b - a} kg: ${n(s)} % por kg.`],
            err: [[(a + b) / 2, 'Ese es el medio del intervalo. Avanzá en proporción.'], [(k - u) / s, 'Falta sumarlo al borde izquierdo del intervalo.'], [k / 2, 'La acumulada no sube siempre igual: mirá en qué intervalo cae.']].filter((e, j, z) => Math.abs(e[0] - r) > 1e-9 && !z.slice(0, j).some(q => q[0] === e[0])),
            por: m(`${a} + ${n(k - u)} ÷ ${n(s)} = ${n(r)}`) }; }
        },
        {
          tipo: 'num', ini: [14], rnd: () => [elegir(5, 8, 12, 13, 14, 15, 17, 18, 22, 24, 25, 26, 28, 34, 40, 44)],
          make: v => { const t = [[0, 0], [10, 20], [20, 70], [30, 90], [50, 100]], i = t.findIndex((q, j) => j && v < q[0]), [a, u] = t[i - 1], [b, w] = t[i], s = (w - u) / (b - a), r = redondear(u + (v - a) * s, 4); return {
            q: `¿En qué percentil está una encomienda de ${v} kg?` + acum, r,
            pistas: ['¿En qué intervalo cae?', `Hasta ${a} kg hay ${u} %. Después sube ${n(s)} % por kg.`],
            err: [[u, `Ese es el de ${a} kg.`], [2 * v, 'La acumulada no sube siempre igual.'], [redondear((v - a) * s, 4), `Falta sumar el ${u} % que ya había.`]].filter((e, j, z) => e[0] !== r && !z.slice(0, j).some(q => q[0] === e[0])),
            por: m(`${u} + ${v - a} · ${n(s)} = ${n(r)}`) }; }
        },
        {
          tipo: 'op', ini: [72], rnd: () => [azar(55, 95)],
          make: k => ({
            q: `En una prueba, una estudiante quedó en el percentil ${k}. ¿Qué quiere decir?`, ok: 1, ops: [`Contestó bien el ${k} %`, `El ${k} % sacó menos puntos`, `Quedó en el puesto ${k}`],
            pistas: ['¿Con quién compara un percentil?', 'Dice qué parte del grupo queda por debajo.'],
            err: [[0, 'No dice cuánto contestó: compara con el grupo.'], [2, 'No es un puesto: es un porcentaje del grupo.']],
            por: 'Un percentil dice qué parte queda por debajo.'
          })
        },
        {
          tipo: 'txt', q: 'Un corredor mejoró su tiempo, pero de un año al otro pasó a tener un percentil peor. ¿Cómo puede ser?',
          modelo: 'El percentil lo compara con los demás. Si los otros mejoraron más que él, ahora hay una parte mayor del grupo con mejores tiempos, aunque el suyo también sea mejor.',
          mirar: ['Dice que el percentil compara con el grupo.', 'Dice que los otros mejoraron más.']
        }
      ]
    },
    {
      id: 'caja', t: 'Diagrama de caja', sec: 'Sección 4', pag: '169 y 170', antes: ['cuartiles'],
      meta: 'Leer y dibujar una caja con cinco números.',
      esencial: [
        ['Se dibuja con cinco números.', 'Mínimo, Q1, Q2, Q3 y máximo.'],
        ['La caja va de Q1 a Q3.', 'Adentro está la mitad central de los datos. La línea marca la mediana.'],
        ['Cada bigote abarca un cuarto de los datos.', 'Uno va del mínimo a Q1; el otro, de Q3 al máximo.'],
        ['Un tramo largo no tiene más datos.', 'Tiene los mismos, más separados.']
      ],
      fig: () => caja({ b: 30, paso: 5, nombres: 1, cajas: [['', [3, 9, 14, 19, 27]]], rot: 'Diagrama de caja con mínimo 3, Q1 9, mediana 14, Q3 19 y máximo 27' }),
      ejemplo: {
        t: '¿Qué parte de los datos está entre 9 y 27 en ese dibujo?',
        pasos: [
          ['9 es Q1', 'Por debajo queda un cuarto.'],
          ['27 es el máximo', 'Por encima no queda nada.'],
          ['Tres tramos', 'De 9 a 14, de 14 a 19 y de 19 a 27.'],
          [`3 · ${fr(1, 4)} = ${fr(3, 4)}`, 'Tres cuartos de los datos: el 75 %.']
        ]
      },
      cuidado: 'El largo de un tramo muestra cuán separados están los datos, no cuántos hay.',
      videos: [['cuatro-cuartos', 'Un tramo largo, ¿más datos?']],
      ej: [
        {
          tipo: 'num', ini: [4, 10, 16, 20, 28, 0], rnd: () => { const a = azar(0, 5), b = a + azar(3, 7), c = b + azar(2, 6), d = c + azar(2, 6); return [a, b, c, d, Math.min(d + azar(3, 8), 30), azar(0, 2)]; },
          make: (a, b, c, d, e, w) => { const l = [['la mediana', c], ['el rango intercuartil', d - b], ['Q3', d]][w]; return {
            q: `¿Cuánto vale ${l[0]}?` + caja({ b: 30, paso: 2, cajas: [['', [a, b, c, d, e]]], rot: 'Un diagrama de caja sobre una recta de 0 a 30' }), r: l[1],
            pistas: ['¿Qué parte del dibujo lo muestra?', ['La línea de adentro de la caja.', 'El largo de la caja.', 'El borde derecho de la caja.'][w]],
            err: [[[(b + d) / 2, e - a, e][w], ['No siempre está en el medio de la caja.', 'Ese es el largo de todo el diagrama.', 'Ese es el máximo.'][w]]].filter(z => z[0] !== l[1]),
            por: w === 1 ? m(`${d} − ${b} = ${d - b}`) : 'Se lee en la recta.' }; }
        },
        {
          tipo: 'num', ini: [2, 60], rnd: () => [azar(0, 3), 4 * azar(5, 60)],
          make: (w, k) => { const l = [['adentro de la caja', 2], ['en el bigote derecho', 1], ['desde Q1 hasta el máximo', 3], ['desde el mínimo hasta la mediana', 2]][w]; return {
            q: `Un diagrama resume ${k} datos distintos. ¿Cuántos hay ${l[0]}?`, r: k * l[1] / 4,
            pistas: ['¿Cuántos tramos son?', 'Cada tramo tiene un cuarto de los datos.'],
            err: [[k / 4, 'Ese es un solo tramo.'], [k / 2, 'Contá los tramos: cada uno es un cuarto.'], [k, 'No son todos.']].filter(e => e[0] !== k * l[1] / 4),
            por: `${l[1] === 1 ? 'Un tramo' : l[1] + ' tramos'} de ${k / 4}.` }; }
        },
        {
          tipo: 'op', ini: [3, 7, 9, 18, 21], rnd: () => { const a = azar(1, 5), b = a + azar(3, 5), c = b + azar(1, 2), d = c + azar(7, 11); return [a, b, c, d, d + azar(3, 5)]; },
          make: (a, b, c, d, e) => ({
            q: `Los cinco números de una lista son ${m(li([a, b, c, d, e]))}. ¿Dónde hay más datos?`, ok: 2, ops: [`Entre ${c} y ${d}`, `Entre ${b} y ${c}`, 'En los dos tramos hay los mismos'],
            pistas: ['¿Qué parte de los datos hay entre dos cuartiles seguidos?', 'Siempre un cuarto.'],
            err: [[0, 'Es el tramo más largo, pero los datos están más separados.'], [1, 'Están más juntos, pero no son más.']],
            por: 'Cada tramo tiene un cuarto.'
          })
        },
        {
          tipo: 'num', ini: [2, 3, 5, 6, 8, 8, 11, 17], rnd: () => lista(8, 1, 28),
          make: (...l) => { const r = [l[0], ...cu(l), l[7]]; return {
            q: `¿Con qué cinco números se dibuja la caja de ${m(li(l))}?`, r, rot: ['mín.', 'Q1', 'Q2', 'Q3', 'máx.'],
            pistas: ['Los datos ya están ordenados. Empezá por la mediana.', `Q2 es ${n(r[2])}. Buscá la mediana de cada mitad.`],
            err: [], por: `${m(li(r))}.` }; }
        },
        {
          tipo: 'txt', q: 'En una caja, el bigote izquierdo es muy corto y el derecho, muy largo. ¿Qué podés decir de los datos?',
          modelo: 'El cuarto más chico de los datos está muy junto y el cuarto más grande está muy separado: hay valores altos que se alejan. En cada bigote hay la misma cantidad de datos.',
          mirar: ['Dice juntos y separados, no pocos y muchos.', 'Dice que cada bigote tiene un cuarto.']
        }
      ]
    },
    {
      id: 'comparar', t: 'Comparación de grupos con diagramas de caja', sec: 'Sección 5', pag: '170 y 171', antes: ['percentiles', 'caja'],
      meta: 'Elegir entre dos grupos mirando el centro y la dispersión.',
      esencial: [
        ['Se dibujan sobre la misma recta.', 'Si no, no se pueden comparar.'],
        ['El centro lo muestra la mediana.', 'También se puede dar la media.'],
        ['La dispersión la muestra el largo de la caja.', 'Una caja corta quiere decir datos más parejos.'],
        ['La elección depende de para qué.', 'A veces importa el promedio y a veces no tener sorpresas.']
      ],
      fig: () => caja({ b: 24, paso: 4, cajas: [['1', [5, 7, 9, 10, 13]], ['2', [1, 4, 8, 15, 23]]], rot: 'Dos diagramas de caja sobre la misma recta. Heladería 1: 5, 7, 9, 10 y 13. Heladería 2: 1, 4, 8, 15 y 23' }),
      ejemplo: {
        t: 'Minutos de espera en dos heladerías. Tenés 10 minutos. ¿A cuál vas?',
        pasos: [
          ['Medianas: 9 y 8', 'El centro es parecido.'],
          ['Cajas: 3 y 11', '10 − 7 y 15 − 4: la 1 es mucho más pareja.'],
          ['En la 1, 10 es Q3', 'Tres cuartos de las veces alcanza el tiempo.'],
          ['En la 2, 10 está entre 8 y 15', 'Alcanza más de la mitad de las veces, pero menos de tres cuartos.'],
          ['La 1', 'Con 10 minutos es más segura.']
        ]
      },
      cuidado: 'Que dos grupos tengan la misma media no quiere decir que sean iguales.',
      videos: [['misma-mediana', 'Dos caminos a la escuela']],
      ej: [
        {
          tipo: 'op', ini: [6, 9, 11, 13, 16, 2, 6, 12, 18, 25, 0], rnd: () => { const c = azar(11, 14), h = () => [c - azar(5, 6), c - azar(2, 3), c, c + azar(2, 3), c + azar(5, 6)], k = () => [c - azar(9, 10), c - azar(5, 6), c + azar(-1, 1), c + azar(5, 6), c + azar(9, 11)], w = azar(0, 1); return w ? [...k(), ...h(), 1] : [...h(), ...k(), 0]; },
          make: (...d) => { const A_ = d.slice(0, 5), B_ = d.slice(5, 10), w = d[10]; return {
            q: '¿Qué grupo tiene los datos más parejos?' + caja({ b: 28, paso: 4, cajas: [['1', A_], ['2', B_]], rot: 'Dos diagramas de caja sobre la misma recta' }), ok: w, ops: ['El 1', 'El 2', 'Son iguales'],
            pistas: ['¿Qué parte del dibujo muestra la dispersión?', 'Compará el largo de las cajas.'],
            err: [[1 - w, 'Tiene la caja más larga: los datos están más separados.'], [2, 'Una caja es mucho más larga que la otra.']],
            por: `Sus rangos intercuartiles son ${A_[3] - A_[1]} y ${B_[3] - B_[1]}.` }; }
        },
        {
          tipo: 'op', ini: [30, 38, 41, 45, 52, 26, 33, 38, 47, 60], rnd: () => { const q = azar(30, 50), a = [q - azar(8, 12), q, q + azar(2, 4), q + azar(6, 9), q + azar(12, 15)], b = [q - azar(10, 14), q - azar(4, 6), q, q + azar(7, 10), q + azar(16, 22)]; return [...a, ...b]; },
          make: (...d) => { const A_ = d.slice(0, 5), B_ = d.slice(5, 10); return {
            q: `Dos grupos resumieron sus puntajes. Grupo 1: ${m(li(A_))}. Grupo 2: ${m(li(B_))}. Se aprueba con ${A_[1]}. ¿En cuál aprobó una parte mayor?`, ok: 0, ops: ['En el 1', 'En el 2', 'La misma en los dos'],
            pistas: [`¿Qué cuartil es ${A_[1]} en cada grupo?`, 'En el 1 es Q1. En el 2 es la mediana.'],
            err: [[1, `En el 2, ${A_[1]} es la mediana: aprobó cerca de la mitad.`], [2, `${A_[1]} es Q1 en uno y la mediana en el otro.`]],
            por: 'En el 1 aprobaron cerca de tres cuartos y en el 2, cerca de la mitad.' }; }
        },
        {
          tipo: 'num', ini: [12, 17, 9, 21], rnd: () => { const a = azar(5, 30), b = a + azar(3, 9), c = azar(5, 30); return [a, b, c, c + (b - a) + azar(2, 12)]; },
          make: (a, b, c, d) => ({
            q: `En una lista, Q1 = ${a} y Q3 = ${b}. En otra, Q1 = ${c} y Q3 = ${d}. ¿Cuánto más larga es la segunda caja?`, r: d - c - b + a,
            pistas: ['¿Cuánto mide cada caja?', `La primera mide ${b - a}.`],
            err: [[d - c, 'Ese es el largo de la segunda. Falta comparar.'], [d - b, 'Compará los largos, no los bordes.']].filter((e, i, z) => e[0] !== d - c - b + a && !z.slice(0, i).some(q => q[0] === e[0])),
            por: m(`${d - c} − ${b - a} = ${d - c - b + a}`)
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 2)],
          make: w => { const l = [['una marca de pilas para un aparato que no puede fallar antes de las 20 horas. Una marca tiene mínimo 22; la otra, mínimo 9 y mediana más alta', 0, ['La del mínimo 22', 'La de mediana más alta', 'Da lo mismo'], 'Importa el peor caso.'], ['quién va a un torneo de saltos donde vale solo el mejor intento. Dos atletas tienen la misma mediana', 1, ['El de la caja más corta', 'El del máximo más alto', 'Da lo mismo'], 'Importa el mejor salto, no lo parejo.'], ['un proveedor de tornillos que tienen que medir todos casi igual. Los dos tienen la misma media', 0, ['El de la caja más corta', 'El de la caja más larga', 'Da lo mismo'], 'Importa que sean parejos.']][w]; return {
            q: `Hay que elegir ${l[0]}. ¿Cuál conviene?`, ok: l[1], ops: l[2],
            pistas: ['¿Qué importa en este caso: el centro, lo parejo o los extremos?', l[3]],
            err: [0, 1, 2].filter(i => i !== l[1]).map(i => [i, i === 2 ? 'El centro es parecido, pero los datos se reparten distinto.' : l[3]]), por: l[3] }; }
        },
        {
          tipo: 'txt', q: 'Una caja resume 12 datos y otra, 5.000. ¿Se ve en el dibujo cuál tiene más?',
          modelo: 'No. La caja muestra cómo se reparten los datos, no cuántos son. Con 12 o con 5.000, adentro está la mitad. La cantidad hay que escribirla aparte.',
          mirar: ['Dice que no se ve.', 'Dice qué muestra la caja.']
        }
      ]
    },
    {
      id: 'atipicos', t: 'Datos atípicos', sec: 'Sección 6', pag: '171 y 172', antes: ['comparar'],
      meta: 'Decidir si un dato está demasiado lejos.',
      esencial: [
        ['Se llama atípico al que se aleja mucho de la caja.', 'Más de 1,5 veces el rango intercuartil. Es un acuerdo, no un teorema.'],
        ['Hay un límite de cada lado.', 'Q3 más 1,5 veces el rango, y Q1 menos 1,5 veces el rango.'],
        ['En el dibujo va aparte, con un punto.', 'El bigote llega hasta el último dato que no es atípico.'],
        ['Un dato extremo mueve la media, pero no la caja.', 'Con 6 datos o más, si crece el dato más grande, los cuartiles no cambian: dependen de los lugares.']
      ],
      fig: () => caja({ b: 40, paso: 5, cajas: [['', [8, 12, 15, 18, 25], [36]]], rot: 'Diagrama de caja con Q1 12, mediana 15, Q3 18, bigote hasta 25 y un punto suelto en 36' }),
      ejemplo: {
        t: 'Q1 = 12 y Q3 = 18. ¿Es atípico un 36? ¿Y un 25?',
        pasos: [
          ['18 − 12 = 6', 'El rango intercuartil.'],
          ['1,5 · 6 = 9', 'La distancia permitida desde la caja.'],
          ['18 + 9 = 27', 'El límite de arriba.'],
          ['12 − 9 = 3', 'El de abajo.'],
          ['36 sí; 25 no', '36 pasa el límite de 27; 25 no.']
        ]
      },
      cuidado: 'Atípico no quiere decir error. Antes de sacar un dato hay que averiguar qué pasó.',
      videos: [['alejar-un-dato', 'Alejar un solo dato']],
      ej: [
        {
          tipo: 'num', ini: [20, 28], rnd: () => { const d = 2 * azar(1, 10); const a = azar(5, 50); return [a, a + d]; },
          make: (a, b) => { const e = 1.5 * (b - a); return {
            q: `Q1 = ${a} y Q3 = ${b}. ¿Cuáles son los límites para decidir si un dato es atípico?`, r: [a - e, b + e], rot: ['abajo', 'arriba'],
            pistas: ['¿Cuánto vale el rango intercuartil?', `Vale ${b - a}. Una vez y media es ${n(e)}.`],
            err: [[[a - (b - a), b + (b - a)], 'Es 1,5 veces el rango, no una.'], [[b - e, a + e], 'Se parte de los bordes hacia afuera: Q1 menos y Q3 más.']],
            por: `${m(`${a} − ${n(e)} = ${n(a - e)}`)} y ${m(`${b} + ${n(e)} = ${n(b + e)}`)}.` }; }
        },
        {
          tipo: 'op', ini: [30, 40, 52], rnd: () => { const a = azar(20, 50), d = 2 * azar(2, 8), l = a + d + 1.5 * d; return [a, a + d, elegir(l + azar(1, 5), l - azar(1, 5), l)]; },
          make: (a, b, v) => { const l = b + 1.5 * (b - a), si = v > l; return {
            q: `Q1 = ${a} y Q3 = ${b}. ¿Es atípico un dato de ${v}?`, ok: si ? 0 : 1, ops: ['Sí', 'No', 'Falta conocer la media'],
            pistas: ['Calculá el límite de arriba.', m(`${b} + 1,5 · ${b - a} = ${n(l)}`)],
            err: [si ? [1, `Pasa el límite, ${n(l)}.`] : [0, `No pasa el límite, ${n(l)}.`], [2, 'El criterio usa solo Q1 y Q3.']],
            por: `El límite es ${n(l)}.` }; }
        },
        {
          tipo: 'num', ini: [10, 7, 30], rnd: () => [elegir(5, 10, 20), azar(4, 20), 0].map((v, i, z) => i < 2 ? v : z[1] + z[0] * azar(1, 4)),
          make: (k, m0, s) => ({
            q: `La media de ${k} datos es ${m0}. El dato más grande estaba mal copiado: hay que sumarle ${s - m0}. ¿Cuál es la media nueva?`, r: m0 + (s - m0) / k,
            pistas: ['¿Cuánto cambia la suma total?', `Sube ${s - m0}, y eso se reparte entre ${k}.`],
            err: [[s, `El aumento se reparte entre los ${k} datos.`], [m0, 'Eso le pasa a la mediana. La media usa todos los valores.']],
            por: m(`${m0} + ${fr(s - m0, k)} = ${m0 + (s - m0) / k}`)
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 3)],
          make: w => { const l = [['la mediana', 1], ['la media', 0], ['Q3', 1], ['el rango intercuartil', 1]][w]; return {
            q: `En una lista de 20 datos distintos, el mayor pasa de 50 a 500. ¿Qué pasa con ${l[0]}?`, ok: l[1], ops: ['Aumenta', 'No cambia', 'Disminuye'],
            pistas: ['¿Depende del valor de ese dato o del lugar que ocupa?', 'El dato sigue siendo el último.'],
            err: [[0, 'Depende de los lugares, y el dato sigue en el último.'], [1, 'La media usa la suma de todos los valores.'], [2, 'Un valor aumentó y ninguno bajó.']].filter(e => e[0] !== l[1]),
            por: l[1] ? 'El dato sigue en el último lugar.' : 'La suma aumenta.' }; }
        },
        {
          tipo: 'txt', q: 'En los sueldos de un club aparece uno 40 veces más alto que los demás. ¿Hay que borrarlo? ¿Qué medida usarías para contar cuánto se gana ahí?',
          modelo: 'No, sin averiguar antes: puede ser un error de carga o un sueldo real, como el de una figura del equipo. Usaría la mediana, porque un solo valor muy alto no la mueve y la media sí.',
          mirar: ['Dice que atípico no es lo mismo que error.', 'Elige la mediana y explica por qué.']
        }
      ]
    },
    conMat({
      id: 'muestra', t: 'Población, muestra y gráficos', sec: 'Antes de empezar', pag: '163', antes: [],
      meta: 'Reconocer si una muestra puede engañar y elegir el gráfico que contesta la pregunta.',
      esencial: [
        ['La población son todos. La muestra, los que se consultan.', 'Se elige una muestra porque no se puede preguntar a todos.'],
        ['Si una parte de la población no puede salir elegida, la muestra puede engañar.', 'Sumar más respuestas del mismo tipo no lo corrige.'],
        ['Elegir al azar no favorece a ningún grupo.', 'Aun así, otra muestra daría números un poco distintos.'],
        ['Cada gráfico contesta una pregunta.', 'Barras: qué categoría tiene más. Circular: qué parte del total es cada una. Histograma: cómo se reparten datos medidos.'],
        ['En el gráfico circular, cada parte ocupa su fracción de 360°.', '']
      ],
      fig: () => { const c = [100, 82], r = 66, d = [['natación', 144, 'g'], ['fútbol', 108, 'cl'], ['básquet', 72, 'b'], ['otros', 36, 'nada']]; let s = '', u = 0; d.forEach(([t, g, k], i) => { const q = z => [c[0] + r * Math.sin(G_(z)), c[1] - r * Math.cos(G_(z))], [a, b] = [q(u), q(u + g)], w = [c[0] + r * .62 * Math.sin(G_(u + g / 2)), c[1] - r * .62 * Math.cos(G_(u + g / 2))]; s += `<path class="${k}" d="M${c}L${a}A${r} ${r} 0 0 1 ${b}Z"/>` + T(w[0], w[1] + 5, g + '°', 'f') + R(192, 26 + i * 30, 14, 14, k) + T(214, 38 + i * 30, `${t}: ${g / 7.2} (${g}°)`, 'izq'); u += g; }); return svg(340, 164, s, 'Gráfico circular de 50 respuestas: natación 20, con 144°; fútbol 15, con 108°; básquet 10, con 72°; otros 5, con 36°'); },
      ejemplo: {
        t: 'Un club de 900 socios encuesta a 50, elegidos al azar. 20 prefieren natación. ¿Qué ángulo le toca en el gráfico circular?',
        pasos: [
          ['900 y 50', 'La población son los 900 socios. La muestra, los 50 encuestados.'],
          [`${fr(20, 50)} = 0,4`, 'Es la parte de la muestra que eligió natación.'],
          ['0,4 · 360° = 144°', 'El giro completo representa a los 50.'],
          ['0,4 · 900 = 360', 'Si la muestra es buena, unos 360 socios prefieren natación. Es una estimación.']
        ]
      },
      cuidado: 'Una muestra grande no siempre es buena. Si la encuesta se hace en la pileta, gana natación aunque respondan 500.',
      videos: [['grande-no-es-buena', '¿Más respuestas es mejor?']],
      ej: [
        {
          tipo: 'num', ini: [60, 21], rnd: () => { const t = elegir(40, 50, 60, 90, 200); let k; do k = azar(4, t - 5); while (360 * k % t || k * 2 === t); return [t, k]; },
          make: (t, k) => ({
            q: `En una encuesta a ${t} personas, ${k} eligieron la opción A. ¿Qué ángulo le corresponde en un gráfico circular?`, r: 360 * k / t, u: '°',
            pistas: ['¿Qué parte del total es?', `{[${k}/${t}] · 360}`],
            err: errs(360 * k / t, [redondear(100 * k / t, 2), 'Ese es el porcentaje. El giro completo son 360°.'], [k, 'Esa es la cantidad de personas, no el ángulo.'], [360 - 360 * k / t, 'Ese es el ángulo de las demás respuestas.']),
            por: `{[${k}/${t}] · 360 = ${n(360 * k / t)}}`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 3)],
          make: w => { const c = [['¿Qué parte de los gastos de un kiosco se va en cada cosa?', 1], ['¿Cuál de cinco colectivos tuvo más pasajeros, y por cuánto?', 0], ['¿Cómo se reparten los tiempos de 300 corredores, medidos en minutos?', 2], ['¿Cómo se reparten los pesos de 150 paquetes, en gramos?', 2]][w]; return {
            q: `¿Qué gráfico contesta mejor esta pregunta? "${c[0]}"`, ok: c[1], ops: ['De barras', 'Circular', 'Histograma'],
            pistas: ['¿Compara cantidades, muestra partes de un total o reparte medidas en intervalos?', ['Pregunta por partes de un total.', 'Pregunta por la diferencia entre categorías.', 'Son medidas: se agrupan en intervalos.', 'Son medidas: se agrupan en intervalos.'][w]],
            err: [0, 1, 2].filter(i => i !== c[1]).map(i => [i, ['Las barras sirven para comparar categorías.', 'El circular muestra partes de un total.', 'El histograma es para medidas agrupadas en intervalos.'][i]]),
            por: ['Son partes de un total.', 'Se comparan alturas desde 0.', 'Son datos medidos.', 'Son datos medidos.'][w] }; }
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 3)],
          make: w => { const c = [['Para saber cuánto leen los vecinos de un barrio', 'a 400 personas que salen de la biblioteca', 'a 60 vecinos sorteados del padrón', 'a 200 personas en una librería'], ['Para saber si los estudiantes de una escuela desayunan', 'a 120 que compran en el kiosco del recreo', 'a 40 sorteados de la lista de toda la escuela', 'a los 30 de un mismo curso'], ['Para saber si una ciudad quiere más bicisendas', 'a 500 personas que van en bicicleta', 'a 80 personas sorteadas entre todos los habitantes', 'a 300 personas en una bicicletería'], ['Para saber qué opinan los clientes de un supermercado', 'a 250 que hacen un reclamo', 'a 50 sorteados entre todos los que compraron en el mes', 'a los primeros 100 de un sábado']][w]; return {
            q: `${c[0]}, ¿a quiénes conviene encuestar?`, ok: 1, ops: c.slice(1).map(t => t[0].toUpperCase() + t.slice(1)),
            pistas: ['¿Quiénes quedan afuera en cada opción?', 'Fijate cómo se eligen, no cuántos son.'],
            err: [[0, 'Son más, pero todos del mismo tipo.'], [2, 'Muchos no tienen ninguna posibilidad de salir elegidos.']],
            por: 'Con un sorteo entre todos, ningún grupo queda afuera.' }; }
        },
        {
          tipo: 'num', ini: [2400, 80, 28], rnd: () => { const m_ = elegir(40, 50, 80), k = elegir(12, 15, 20, 25, 30); return [m_ * k, m_, azar(5, m_ - 6)]; },
          make: (P_, m_, k) => ({
            q: `De ${n(P_)} estudiantes se sorteó una muestra de ${m_}, y ${k} viajan en tren. Según la muestra, ¿cuántos de los ${n(P_)} viajan en tren, aproximadamente?`, r: P_ * k / m_,
            pistas: ['¿Qué parte de la muestra viaja en tren?', `{[${k}/${m_}] · ${P_}}`],
            err: errs(P_ * k / m_, [k, 'Esos son los de la muestra.'], [P_ - P_ * k / m_, 'Esos son los que no viajan en tren.'], [P_ / k, 'Primero hace falta la parte de la muestra.']),
            por: `Cada persona de la muestra representa a {[${P_}/${m_}] = ${P_ / m_}}: {${k} · ${P_ / m_} = ${n(P_ * k / m_)}}`
          })
        },
        {
          tipo: 'txt', q: 'Un programa de radio pregunta algo a sus oyentes y llaman 3.000 personas. Otro equipo sortea 100 vecinos de la ciudad y les pregunta lo mismo. ¿En qué resultado confiarías más?',
          modelo: 'En el de los 100 vecinos. En la radio contestan solo quienes la escuchan y tienen ganas de llamar: por más que sean muchos, los demás quedan afuera. En el sorteo, cualquier vecino puede salir elegido.',
          mirar: ['Dice quiénes quedan afuera en la radio.', 'Separa el tamaño de la muestra de cómo se eligió.']
        }
      ]
    })
  ],

  diag: [
    { t: 'marcas', q: `¿Cuál es la marca de clase de ${m('[20; 50)')}?`, ok: 1, ops: ['30', '35', '25'], err: { 0: 'Ese es el ancho.', 2: 'Es el punto medio entre 20 y 50.' } },
    { t: 'marcas', q: `En ${m('[0; 10)')} hay 3 datos y en ${m('[10; 20)')}, 1. ¿Cuál es la media estimada?`, ok: 0, ops: ['7,5', '10', '15'], err: { 1: 'Falta tener en cuenta cuántos datos hay en cada intervalo.', 2: 'Se divide por la cantidad de datos, 4, no por 2.' } },
    { t: 'cuartiles', q: 'Una lista es 2; 4; 6; 8; 10; 12; 14; 16. ¿Cuánto vale Q1?', ok: 2, ops: ['4', '6', '5'], err: { 0: 'La mitad de abajo tiene 4 datos: se promedian los dos del medio.', 1: 'La mitad de abajo es 2; 4; 6; 8.' } },
    { t: 'cuartiles', q: 'Q1 = 12, Q2 = 15 y Q3 = 21. ¿Cuánto vale el rango intercuartil?', ok: 1, ops: ['6', '9', '3'], err: { 0: 'Va desde Q1, no desde la mediana.', 2: 'Va hasta Q3.' } },
    { t: 'percentiles', q: 'Un bebé está en el percentil 30 de peso. ¿Qué quiere decir?', ok: 0, ops: ['El 30 % de los bebés de su edad pesa menos', 'Pesa el 30 % de lo normal', 'El 30 % de los bebés de su edad pesa más'], err: { 1: 'Compara con el grupo, no con un peso ideal.', 2: 'Más que él pesa cerca del 70 %.' } },
    { t: 'percentiles', q: '¿Qué percentil es Q3?', ok: 2, ops: ['El 3', 'El 25', 'El 75'], err: { 0: 'El 3 cuenta cuartos, no centésimos.', 1: 'Ese es Q1.' } },
    { t: 'caja', q: '¿Qué parte de los datos está adentro de la caja?', ok: 1, ops: ['Un cuarto', 'La mitad', 'Todos'], err: { 0: 'Va de Q1 a Q3: son dos cuartos.', 2: 'Los bigotes también tienen datos.' } },
    { t: 'caja', q: 'Un bigote es el doble de largo que el otro. ¿Dónde hay más datos?', ok: 2, ops: ['En el largo', 'En el corto', 'Hay los mismos'], err: { 0: 'Están más separados, pero no son más.', 1: 'Están más juntos, pero no son más.' } },
    { t: 'comparar', q: 'Dos líneas de tren tienen la misma mediana de demora. La caja de una es mucho más corta. ¿Qué quiere decir?', ok: 0, ops: ['Sus demoras son más parejas', 'Tarda menos', 'Tiene menos datos'], err: { 1: 'El centro es el mismo.', 2: 'La caja no muestra cuántos datos hay.' } },
    { t: 'comparar', q: 'En un curso, 7 es Q1 de las notas. En otro, 7 es Q3. Se aprueba con 7. ¿En cuál aprobaron más?', ok: 1, ops: ['En el segundo', 'En el primero', 'Igual en los dos'], err: { 0: 'En el segundo, 7 deja por debajo a tres cuartos.', 2: 'Q1 y Q3 dejan partes distintas por debajo.' } },
    { t: 'atipicos', q: 'Q1 = 10 y Q3 = 14. ¿Desde qué valor un dato alto es atípico?', ok: 2, ops: ['Más de 18', 'Más de 16', 'Más de 20'], err: { 0: 'Es 1,5 veces el rango, no una.', 1: 'El rango es 4, y 1,5 · 4 es 6.' } },
    { t: 'atipicos', q: 'El dato más grande de una lista se hace mucho más grande. ¿Qué cambia?', ok: 0, ops: ['La media', 'La mediana', 'Q1'], err: { 1: 'Depende de los lugares, y no cambiaron.', 2: 'Depende de los lugares, y no cambiaron.' } },
    ...conMat([
    { t: 'muestra', q: 'Se sortean 60 de los 1.500 trabajadores de una fábrica y se les pregunta cómo viajan. ¿Cuál es la población?', ok: 1, ops: ['Los 60 sorteados', 'Los 1.500 trabajadores', 'Los medios de transporte'], err: { 0: 'Esa es la muestra.', 2: 'Esa es la información que se busca.' } },
    { t: 'muestra', q: 'Un cuarto de los encuestados contestó "sí". ¿Qué ángulo ocupa en el gráfico circular?', ok: 2, ops: ['25°', '45°', '90°'], err: { 0: 'Ese es el porcentaje: 25 %.', 1: 'Un cuarto de 360° es más.' } }
    ])
  ],

  examen: [
    { temas: ['marcas'], q: [`Se pesaron 50 perros, en kg.${tabla(['Peso (kg)', 'Perros'], [['[0; 8)', 15], ['[8; 16)', 20], ['[16; 24)', 10], ['[24; 40)', 5]])}`, ['Estimá la media.', '¿Entre qué valores está seguro la media verdadera?']],
      res: [`<b>a)</b> ${m('4 · 15 + 12 · 20 + 20 · 10 + 32 · 5 = 660')}, y ${m('660 ÷ 50 = 13,2')} kg.`, `<b>b)</b> Abajo, ${m('440 ÷ 50 = 8,8')}. Arriba, ${m('880 ÷ 50 = 17,6')}.`],
      si: 'Multiplica cada marca por su frecuencia.', no: 'Dividir por 4 intervalos.' },
    { temas: ['cuartiles', 'caja'], q: ['Estos son los goles de 11 partidos: 6; 1; 3; 0; 2; 4; 2; 3; 7; 5; 2.', ['Calculá los cuartiles.', 'Dibujá el diagrama de caja.', '¿Cuánto vale el rango intercuartil?']],
      res: ['<b>a)</b> Ordenados: 0; 1; 2; 2; 2; 3; 3; 4; 5; 6; 7. Q2 = 3, Q1 = 2 y Q3 = 5.', `<b>b)</b> Con 0, 2, 3, 5 y 7.${caja({ b: 8, paso: 1, cajas: [['', [0, 2, 3, 5, 7]]], rot: 'Diagrama de caja con 0, 2, 3, 5 y 7' })}`, '<b>c)</b> 5 − 2 = 3.'],
      si: 'Ordena antes de empezar y deja la mediana afuera de las mitades.', no: 'Tomar los del medio sin ordenar.' },
    { temas: ['percentiles'], q: [`Esta es la acumulada de los minutos que tarda la gente en llegar al trabajo.${tabla(['Menos de…', 'Porcentaje'], [['20 min', '30 %'], ['40 min', '70 %'], ['60 min', '90 %'], ['100 min', '100 %']])}`, ['Estimá la mediana.', '¿En qué percentil está quien tarda 45 minutos?', 'Explicá qué quiere decir.']],
      res: [`<b>a)</b> De 20 a 40 sube 2 % por minuto: ${m('20 + 20 ÷ 2 = 30')} minutos.`, `<b>b)</b> De 40 a 60 sube 1 % por minuto: ${m('70 + 5 = 75')}. El percentil 75.`, '<b>c)</b> El 75 % tarda menos que esa persona.'],
      si: 'Avanza en proporción dentro del intervalo.', no: 'Contestar con el medio del intervalo.' },
    { temas: ['caja'], q: ['Una caja resume las edades de 200 socios: 12, 20, 34, 41 y 78.', ['¿Cuántos socios tienen entre 20 y 41 años?', '¿Cuántos tienen más de 41?', 'Alguien dice que hay más socios de 41 a 78 que de 34 a 41. ¿Tiene razón?']],
      res: ['<b>a)</b> Cerca de 100: la mitad.', '<b>b)</b> Cerca de 50: un cuarto.', '<b>c)</b> No. En cada tramo hay un cuarto. De 41 a 78 las edades están más separadas.'],
      si: 'Cuenta tramos, no largos.', no: 'Repartir los socios según el largo.' },
    { temas: ['comparar'], q: [`Dos aplicaciones de viajes resumen lo que tardan en llegar, en minutos. Aplicación 1: 3, 5, 6, 8 y 12. Aplicación 2: 1, 3, 6, 11 y 20.`, ['Compará el centro y la dispersión.', 'Tenés que salir en 8 minutos o menos. ¿Cuál elegís?']],
      res: ['<b>a)</b> La mediana es 6 en las dos. Los rangos intercuartiles son 3 y 8: la 1 es más pareja.', '<b>b)</b> La 1: 8 es su Q3, así que llega a tiempo tres de cada cuatro veces. En la 2, 8 está entre la mediana y Q3.'],
      si: 'Usa los cuartiles para justificar.', no: 'Elegir la 2 porque su mínimo es menor.' },
    { temas: ['atipicos'], q: ['Una lista ordenada es 21; 23; 24; 26; 27; 28; 30; 47.', ['Calculá Q1, Q3 y el rango intercuartil.', '¿Es atípico el 47?', 'Si el 47 fuera 90, ¿qué pasaría con la mediana y con la media?']],
      res: ['<b>a)</b> Q1 = 23,5, Q3 = 29 y el rango, 5,5.', `<b>b)</b> Sí: ${m('29 + 1,5 · 5,5 = 37,25')}, y 47 es mayor.`, '<b>c)</b> La mediana sigue en 26,5. La media aumenta.'],
      si: 'Muestra la cuenta del límite.', no: 'Decir que es atípico porque "se ve lejos".' }
  ]
};
})();

CAPS[12].resumen = {
  marcas: [
    ['Usar el medio de cada intervalo', 'Si no tenés los datos sueltos, hacés como si todos los de un intervalo valieran el punto medio. Después calculás la media como siempre.', 'Con 3 datos en [0; 10) y 1 en [10; 20): {[5 · 3 + 15 · 1/4] = 7,5}.', 'Multiplicás cada marca por su frecuencia, sumás todo y dividís por la cantidad de datos.', 'El punto medio se llama marca de clase. Es una estimación: la media verdadera está entre las cuentas con los extremos.']
  ],
  cuartiles: [
    ['Partir en cuatro', 'Ordenás los datos y buscás tres cortes que dejen cuatro grupos con la misma cantidad.', 'En 5; 9; 9; 12; 14; 16; 17; 21; 24 el del medio es 14. La mediana de la mitad de abajo es 9 y la de arriba, 19.', 'Q2: mediana.<br>Q1: mediana de la mitad de abajo.<br>Q3: mediana de la mitad de arriba.', 'Con una cantidad impar, la mediana no entra en ninguna mitad.'],
    ['Cuánto ocupa la mitad del medio', 'Es la distancia entre el primer corte y el último. Si es chica, los datos son parejos.', '{19 − 9 = 10}', 'Rango intercuartil: Q3 − Q1', '']
  ],
  percentiles: [
    ['Qué parte del grupo queda por debajo', 'Un percentil compara un dato con todo el grupo.', 'En el dibujo, la mitad de las encomiendas pesa menos de 16 kg: 16 es el percentil 50.', 'El percentil k deja por debajo al k % de los datos.', 'Q1 es el 25, la mediana el 50 y Q3 el 75.']
  ],
  caja: [
    ['Cinco números en un dibujo', 'La caja encierra la mitad del medio. Cada bigote tiene un cuarto de los datos.', 'En el dibujo, la mitad de los datos está entre 9 y 19.', 'Mínimo, Q1, Q2, Q3 y máximo. En cada tramo, un cuarto de los datos.', 'Un tramo largo tiene los datos más separados, no más datos. Si hay pocos datos o repetidos, los cuartos son aproximados.']
  ],
  comparar: [
    ['Mirar el centro y lo parejo', 'Dibujás las dos cajas sobre la misma recta. La línea de adentro muestra el centro. El largo, cuánto varían los datos.', 'En el dibujo, las medianas son 9 y 8, pero las cajas miden 3 y 11.', '', 'Cuál conviene depende de para qué lo necesitás.']
  ],
  atipicos: [
    ['Datos muy lejos de la caja', 'Medís la caja, tomás una vez y media ese largo y lo llevás hacia afuera desde cada borde. Lo que queda más lejos es atípico.', 'En el dibujo, la caja mide 6: el límite es {18 + 1,5 · 6 = 27}. El 36 lo pasa.', 'Límite de arriba: Q3 + 1,5 · (Q3 − Q1)<br>Límite de abajo: Q1 − 1,5 · (Q3 − Q1)', 'Es un acuerdo. Atípico no quiere decir error.'],
    ['Un dato extremo mueve la media', 'La media usa todos los valores. Los cuartiles miran los lugares.', 'Si en 2; 4; 6 el 6 pasa a 60, la mediana sigue en 4 y la media pasa de 4 a 22.', '', '']
  ],
  muestra: [
    ['Todos o algunos', 'La población son todos. La muestra, los que se consultan. Conviene elegirla al azar, para que nadie quede afuera.', '50 socios sorteados entre 900.', '', 'Una muestra grande también puede engañar, si todos son del mismo tipo.'],
    ['Gráfico circular', 'Cada parte ocupa su fracción del giro completo.', '20 de 50: {[20/50] · 360° = 144°}.', 'ángulo = parte ÷ total · 360°', 'Para comparar cantidades conviene el de barras. Para medidas, el histograma.']
  ]
};
CAPS[12].figs = { percentiles: 0, caja: 0, comparar: 0, atipicos: 0, muestra: 1 };
