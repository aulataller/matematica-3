// Capítulo 13
CAPS[13] = (() => {
const fac = k => k < 2 ? 1 : k * fac(k - 1), comb = (a, k) => k < 0 || k > a ? 0 : Math.round(fac(a) / fac(k) / fac(a - k)), va = (a, k) => k ? a * va(a - 1, k - 1) : 1;
const Cc = (a, k) => `C(${a}; ${k})`, baja = (a, k) => Array.from({ length: k }, (_, i) => a - i).join(' · ');
const pals = ['CASACA', 'TOMATE', 'LLAMA', 'PERRO', 'ANANA', 'PELELE', 'TERRENO', 'COCO', 'CARRETA', 'PIPA', 'RATA', 'LECHE'];
const grupos = w => Object.entries([...w].reduce((o, c) => (o[c] = (o[c] || 0) + 1, o), {})).filter(e => e[1] > 1);
const letras = g => g.map(([c, k]) => `${k} ${c}`).join(' y ');
// Cuadrícula de a cuadras de ancho por b de alto. nums: caminos en cada esquina; ruta: palabra de D y A
function calles(a, b, { nums, ruta, marca, tapa = [], rot = '' } = {}) {
  const k = Math.min(46, 270 / a), x0 = 170 - a * k / 2, y0 = b * k + 18; let s = '';
  for (let i = 0; i <= a; i++) s += L(x0 + i * k, 18, x0 + i * k, y0); for (let j = 0; j <= b; j++) s += L(x0, y0 - j * k, x0 + a * k, y0 - j * k);
  if (ruta) { let i = 0, j = 0; const pt = [[x0, y0]]; [...ruta].forEach(c => { c === 'D' ? i++ : j++; pt.push([x0 + i * k, y0 - j * k]); }); s += `<polyline class="nada gr" points="${pt.map(q => q.join()).join(' ')}"/>`; }
  if (nums) for (let i = 0; i <= a; i++) for (let j = 0; j <= b; j++) if (i + j) { const t = tapa.some(q => q[0] === i && q[1] === j); s += C(x0 + i * k, y0 - j * k, 12, t ? 'g' : 'b') + T(x0 + i * k, y0 - j * k + 4, t ? '?' : comb(i + j, j), 'f'); }
  if (marca) s += C(x0 + marca[0] * k, y0 - marca[1] * k, 5, 'n') + T(x0 + marca[0] * k + 10, y0 - marca[1] * k - 8, 'P', 'f izq');
  s += T(x0 - 12, y0 + 12, 'A', 'f') + T(x0 + a * k + 14, nums ? 10 : 14, 'B', 'f');
  return svg(340, y0 + 20, s, rot);
}
const pascal = N_ => { let s = ''; for (let i = 0; i <= N_; i++) for (let j = 0; j <= i; j++) s += T(170 + (j - i / 2) * 44, 18 + i * 26, comb(i, j), i > 1 && j && j < i ? 'f' : ''); return svg(340, N_ * 26 + 30, s + L(150, 104, 163, 114, 'gr') + L(190, 104, 177, 114, 'gr'), `Triángulo de Pascal hasta la fila ${N_}`); };
return {
  num: 13, titulo: 'Combinatoria y binomio de Newton', corto: 'combinatoria', neg: true,
  mapa: [['contar', 'repetidos'], ['condiciones', 'caminos'], ['pascal'], ['binomio']],
  fuera: 'Las pruebas con letras de las fórmulas (secciones 2 y 3, páginas 147 a 150) no están en esta ruta. Si entran, estudialas del libro.',
  previo: 'Este capítulo usa el factorial y los números combinatorios (Matemática 2). El libro los recuerda en las secciones 1 y 2. Un factorial es un producto: 4! = 4 · 3 · 2 · 1.',
  pregunta: '¿cuántas palabras distintas, con o sin sentido, se arman con las letras de COCO?',

  temas: [
    {
      id: 'contar', t: 'Qué cuenta usar', sec: 'Sección 2', pag: '147 y 148', antes: [],
      meta: 'Decidir si importa el orden y si se puede repetir.',
      esencial: [
        ['¿Importa el orden? ¿Se puede repetir?', 'Con esas dos preguntas se elige la cuenta.'],
        ['Con orden y sin repetir: se multiplica bajando de a uno.', '7 personas para 3 puestos distintos: 7 · 6 · 5 = 210. Se llaman variaciones.'],
        ['Ordenar todos: el factorial.', '4 personas en fila: 4! = 24. Se llaman permutaciones.'],
        ['Con orden y con repetición: siempre el mismo factor.', '3 cifras cualesquiera: 10 · 10 · 10 = 1.000.'],
        ['Sin orden: se divide.', 'Grupos de 3 entre 7: 210 ÷ 3! = 35. Se escribe C(7; 3). Se llaman combinaciones.']
      ],
      ejemplo: {
        t: 'De 9 helados distintos, ¿cuántos grupos de 4 se pueden elegir?',
        pasos: [
          ['¿Importa el orden?', 'No: son los mismos 4 helados.'],
          ['9 · 8 · 7 · 6 = 3.024', 'Las listas ordenadas.'],
          ['4! = 24', 'Cada grupo aparece en 24 listas.'],
          ['3.024 ÷ 24 = 126', 'C(9; 4) = 126 grupos.']
        ]
      },
      cuidado: 'Presidente y secretario son puestos distintos: importa el orden. Dos ayudantes iguales, no.',
      videos: [['apretones-de-manos', 'Los apretones del Conejo'], ['grupos-de-tres', '¿Cuántos grupos de tres?']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 5)],
          make: w => { const l = [['el primero, el segundo y el tercero de una carrera', 0], ['3 gustos distintos para un mismo pote', 1], ['una clave de 3 letras, que se pueden repetir', 2], ['4 personas para formar un equipo', 1], ['capitán y subcapitán de un equipo', 0], ['las respuestas de 8 preguntas de verdadero o falso', 2]][w]; return {
            q: `Hay que elegir ${l[0]}. ¿Qué se cuenta?`, ok: l[1], ops: ['Con orden y sin repetir', 'Sin orden', 'Con orden y con repetición'],
            pistas: ['Si cambiás el orden, ¿es otra elección?', '¿Se puede elegir dos veces lo mismo?'],
            err: [[0, l[1] === 1 ? 'Si cambiás el orden, es la misma elección.' : 'Acá se puede repetir.'], [1, 'Si cambiás el orden, es otra elección.'], [2, l[1] === 1 ? 'Si cambiás el orden, es la misma elección.' : 'No se puede elegir dos veces a la misma persona.']].filter(e => e[0] !== l[1]),
            por: ['Cada puesto es distinto y nadie se repite.', 'El orden no cambia la elección.', 'Cada lugar es distinto y se puede repetir.'][l[1]] }; }
        },
        {
          tipo: 'num', ini: [9, 3], rnd: () => { const k = azar(2, 4); return [azar(k + 2, 11), k]; },
          make: (a, k) => ({
            q: `En una carrera corren ${a} personas. ¿De cuántas maneras pueden quedar los primeros ${k} puestos?`, r: va(a, k),
            pistas: ['¿Cuántas opciones hay para el primer puesto? ¿Y para el segundo?', m(baja(a, k))],
            err: [[comb(a, k), 'Importa el orden: no hay que dividir.'], [a ** k, 'Nadie puede quedar en dos puestos.'], [a * k, 'Se multiplican las opciones de cada puesto.']].filter((e, i, z) => e[0] !== va(a, k) && !z.slice(0, i).some(q => q[0] === e[0])),
            por: m(`${baja(a, k)} = ${n(va(a, k))}`)
          })
        },
        {
          tipo: 'num', ini: [9, 2], rnd: () => { const k = azar(2, 4); let a; do a = azar(k + 2, 11); while (a === 8 && k === 2 || a === 10 && k === 2); return [a, k]; },
          make: (a, k) => ({
            q: `De ${a} libros distintos vas a llevar ${k} de vacaciones. ¿Cuántas elecciones hay?`, r: comb(a, k),
            pistas: ['¿Importa el orden en que los guardás?', m(`${fr(baja(a, k), k + '!')}`)],
            err: [[va(a, k), `Cada grupo se contó ${fac(k)} veces: falta dividir por ${k}!.`], [va(a, k) / k, `Se divide por ${k}!, no por ${k}.`]].filter((e, i, z) => e[0] !== comb(a, k) && !z.slice(0, i).some(q => q[0] === e[0])),
            por: m(`${n(va(a, k))} ÷ ${fac(k)} = ${n(comb(a, k))}`)
          })
        },
        {
          tipo: 'num', ini: [5, 4], rnd: () => [azar(2, 9), azar(2, 4)],
          make: (a, k) => ({
            q: `Un candado tiene ${k} ruedas, y cada una, ${a} letras. ¿Cuántas claves hay?`, r: a ** k,
            pistas: ['¿Se puede usar la misma letra en dos ruedas?', `Hay ${a} opciones en cada una de las ${k} ruedas.`],
            err: [[a * k, 'Las opciones se multiplican, no se suman.'], [va(a, k), 'Se puede repetir: hay las mismas opciones en cada rueda.'], [k ** a, `Son ${k} factores iguales a ${a}, no al revés.`]].filter((e, i, z) => e[0] !== a ** k && !z.slice(0, i).some(q => q[0] === e[0])),
            por: m(`${Array(k).fill(a).join(' · ')} = ${n(a ** k)}`)
          })
        },
        {
          tipo: 'txt', q: '¿Por qué hay menos grupos de 3 personas que podios de 3 personas?',
          modelo: 'En un podio importa el orden: con las mismas 3 personas se arman 3! = 6 podios distintos. En un grupo esas 6 listas son una sola elección. Por eso hay 6 veces menos grupos.',
          mirar: ['Dice que en el podio importa el orden.', 'Dice que cada grupo corresponde a 6 podios.']
        }
      ]
    },
    {
      id: 'repetidos', t: 'Permutaciones con elementos repetidos', sec: 'Sección 1', pag: '146 y 147', antes: [],
      meta: 'Contar palabras cuando hay letras iguales.',
      esencial: [
        ['Si todas las letras fueran distintas, sería el factorial.', 'Con 4 letras, 4! = 24.'],
        ['Con letras iguales, cada palabra se cuenta varias veces.', 'Al cambiar entre sí dos letras iguales, la palabra no cambia.'],
        ['Se divide por el factorial de cada grupo de iguales.', 'Si una letra está 3 veces, por 3! = 6.'],
        ['Sirve para cualquier cosa que se ordena.', 'Banderas, fichas, turnos.']
      ],
      ejemplo: {
        t: '¿Cuántas palabras se arman con las letras de CASACA?',
        pasos: [
          ['6 letras: 6! = 720', 'Si fueran todas distintas.'],
          ['Hay 3 A y 2 C', 'Los grupos de iguales.'],
          ['3! · 2! = 6 · 2 = 12', 'Las veces que se contó cada palabra.'],
          ['720 ÷ 12 = 60', 'La cantidad de palabras.']
        ]
      },
      cuidado: 'Si una letra está 3 veces, se divide por 3! = 6, no por 3.',
      videos: [['letras-repetidas', 'Cuando hay letras repetidas']],
      ej: [
        {
          tipo: 'num', ini: [2], rnd: () => [azar(0, 11)],
          make: i => { const w = pals[i], g = grupos(w), d = g.reduce((a, e) => a * fac(e[1]), 1), t = fac(w.length), r = t / d; return {
            q: `¿Cuántas palabras distintas, con o sin sentido, se arman con las letras de ${w}?`, r,
            pistas: ['¿Cuántas letras son? ¿Cuáles se repiten?', `Hay ${letras(g)}.`],
            err: [[t, 'Hay letras iguales: cada palabra se contó más de una vez.'], [t / g.reduce((a, e) => a * e[1], 1), 'Se divide por el factorial de cada cantidad.'], [t / g.reduce((a, e) => a + fac(e[1]), 0), 'Los factoriales se multiplican, no se suman.']].filter((e, k, z) => e[0] !== r && !z.slice(0, k).some(q => q[0] === e[0])),
            por: m(`${fr(w.length + '!', g.map(e => e[1] + '!').join(' · '))} = ${fr(n(t), d)} = ${n(r)}`) }; }
        },
        {
          tipo: 'num', ini: [4, 2], rnd: () => { let a, b; do { a = azar(2, 5); b = azar(2, 4); } while (a === 3 && b === 2 || a === 4 && b === 3 || a === 2 && b === 3); return [a, b]; },
          make: (a, b) => ({
            q: `¿De cuántas maneras se ponen en fila ${a} fichas blancas iguales y ${b} negras iguales?`, r: comb(a + b, a),
            pistas: [`¿Cuántas fichas son en total?`, m(fr(`${a + b}!`, `${a}! · ${b}!`))],
            err: [[fac(a + b), 'Al cambiar entre sí dos blancas, la fila no cambia: hay que dividir.'], [a * b, 'Contá los lugares: son más filas.'], [fac(a + b) / (a * b), 'Se divide por los factoriales.']].filter((e, i, z) => e[0] !== comb(a + b, a) && !z.slice(0, i).some(q => q[0] === e[0])),
            por: m(`${fr(n(fac(a + b)), n(fac(a) * fac(b)))} = ${comb(a + b, a)}`)
          })
        },
        {
          tipo: 'num', ini: [3, 2], rnd: () => [azar(2, 5), azar(1, 3)],
          make: (a, b) => ({
            q: `Una letra aparece ${a} veces en una palabra${b > 1 ? ` y otra, ${b} veces` : ' y las demás, una sola'}. Si les ponés subíndices a las iguales, ¿cuántas listas dan la misma palabra?`, r: fac(a) * fac(b),
            pistas: [`¿De cuántas maneras se ordenan los subíndices de las ${a} iguales?`, m(`${a}! = ${fac(a)}`)],
            err: [[a * b, 'Los subíndices se ordenan de factorial maneras.'], [fac(a) + fac(b), 'Se multiplican: cada orden de una se combina con cada orden de la otra.']].filter((e, i, z) => e[0] !== fac(a) * fac(b) && !z.slice(0, i).some(q => q[0] === e[0])),
            por: b > 1 ? m(`${a}! · ${b}! = ${fac(a) * fac(b)}`) : m(`${a}! = ${fac(a)}`)
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 3)],
          make: w => { const l = [['PATO o PAPA', 0, 'PATO', 'PAPA'], ['ALA o SOL', 1, 'ALA', 'SOL'], ['OSO o MAR', 1, 'OSO', 'MAR'], ['LUNA o NENE', 0, 'LUNA', 'NENE']][w]; return {
            q: `¿Con cuál se arman más palabras: ${l[0]}?`, ok: l[1], ops: [`Con ${l[2]}`, `Con ${l[3]}`, 'Con las dos igual'],
            pistas: ['Tienen la misma cantidad de letras. ¿Alguna tiene repetidas?', 'Con repetidas hay que dividir.'],
            err: [[1 - l[1], 'Tiene letras iguales: se arman menos.'], [2, 'Una tiene letras iguales y la otra no.']],
            por: 'La que no tiene letras iguales.' }; }
        },
        {
          tipo: 'txt', q: `Con las letras de NENE alguien cuenta 4! ÷ 4 = 6, "porque hay 4 letras repetidas". Le da bien. ¿Es correcta la explicación?`,
          modelo: 'No. Se divide por 2! · 2!, que justo da 4: son los cambios entre las dos N y entre las dos E. Con ANANA, dividir por 5 da 24, y son 5! ÷ (3! · 2!) = 10.',
          mirar: ['Dice que se divide por 2! · 2!.', 'Muestra otro caso donde esa idea no sirve.']
        }
      ]
    },
    {
      id: 'condiciones', t: 'Combinaciones con condiciones', sec: 'Sección 4', pag: '150 y 151', antes: ['contar'],
      meta: 'Contar grupos que cumplen algo.',
      esencial: [
        ['Si alguien tiene que estar, ya está elegido.', 'Falta elegir uno menos, entre uno menos.'],
        ['Si alguien no puede estar, se lo saca.', 'Queda uno menos para elegir.'],
        ['"Al menos uno": a veces conviene contar lo contrario.', 'Todos los grupos menos los que no tienen ninguno.'],
        ['También se puede separar en casos y sumar.', 'Los casos no se tienen que superponer. Dentro de cada caso se multiplica.']
      ],
      ejemplo: {
        t: 'De 5 arqueras y 4 defensoras se eligen 3 jugadoras. ¿Cuántos grupos tienen al menos una arquera?',
        pasos: [
          ['C(9; 3) = 84', 'Todos los grupos de 3 entre 9.'],
          ['C(4; 3) = 4', 'Los que no tienen arqueras: solo defensoras.'],
          ['84 − 4 = 80', 'Los que tienen al menos una.'],
          ['30 + 40 + 10 = 80', 'Control: con 1, 2 y 3 arqueras. Da lo mismo.']
        ]
      },
      cuidado: 'Elegir primero una arquera y después 2 de las que quedan cuenta varias veces el mismo grupo. Con dos arqueras, lo cuenta dos veces.',
      videos: [['al-menos-una', 'Al menos una de las dos']],
      ej: [
        {
          tipo: 'num', ini: [9, 4], rnd: () => { let a, k; do { k = azar(3, 5); a = azar(k + 2, 11); } while (a === 7 && k === 3); return [a, k]; },
          make: (a, k) => ({
            q: `De ${a} personas se elige un grupo de ${k}, y Lucía tiene que estar. ¿Cuántos grupos hay?`, r: comb(a - 1, k - 1),
            pistas: ['Lucía ya está. ¿Cuántas personas faltan?', `Faltan ${k - 1}, entre ${a - 1}.`],
            err: [[comb(a, k), 'Esos son todos los grupos, con Lucía o sin ella.'], [comb(a - 1, k), 'Esos son los grupos sin Lucía.'], [comb(a, k - 1), 'Lucía ya está elegida: quedan menos personas.']].filter((e, i, z) => e[0] !== comb(a - 1, k - 1) && !z.slice(0, i).some(q => q[0] === e[0])),
            por: m(`${Cc(a - 1, k - 1)} = ${comb(a - 1, k - 1)}`)
          })
        },
        {
          tipo: 'num', ini: [5, 6, 3], rnd: () => { let a, b, k; do { k = azar(2, 4); a = azar(2, 6); b = azar(k, 7); } while (a === 3 && b === 7 && k === 4 || a === 6 && b === 5); return [a, b, k]; },
          make: (a, b, k) => { const t = comb(a + b, k), s = comb(b, k); return {
            q: `En una caja hay ${a} chocolates con maní y ${b} sin maní, todos distintos. Se eligen ${k}. ¿Cuántos grupos tienen al menos uno con maní?`, r: t - s,
            pistas: ['¿Qué es lo contrario de "al menos uno"?', `Ninguno con maní: ${m(Cc(b, k))}. Restalo del total, ${m(Cc(a + b, k))}.`],
            err: [[t, 'Esos son todos los grupos.'], [s, 'Esos son los que no tienen ninguno.'], [a * comb(a + b - 1, k - 1), 'Esa cuenta repite grupos: los que tienen más de uno con maní salen varias veces.']].filter((e, i, z) => e[0] !== t - s && !z.slice(0, i).some(q => q[0] === e[0])),
            por: m(`${t} − ${s} = ${t - s}`) }; }
        },
        {
          tipo: 'num', ini: [6, 4, 2, 2], rnd: () => { const u = azar(1, 3), v = azar(1, 2); return [azar(u + 1, 7), azar(v + 1, 6), u, v]; },
          make: (a, b, u, v) => ({
            q: `De ${a} violines y ${b} flautas se eligen ${u} ${u > 1 ? 'violines' : 'violín'} y ${v} ${v > 1 ? 'flautas' : 'flauta'}. ¿Cuántos grupos hay?`, r: comb(a, u) * comb(b, v),
            pistas: ['Contá primero los violines y después las flautas.', `Violines: ${comb(a, u)}. Flautas: ${comb(b, v)}. ¿Se suman o se multiplican?`],
            err: [[comb(a, u) + comb(b, v), 'Cada elección de violines se combina con cada una de flautas: se multiplica.'], [comb(a + b, u + v), 'Esos son todos los grupos, sin fijarse cuántos hay de cada uno.']].filter((e, i, z) => e[0] !== comb(a, u) * comb(b, v) && !z.slice(0, i).some(q => q[0] === e[0])),
            por: m(`${comb(a, u)} · ${comb(b, v)} = ${comb(a, u) * comb(b, v)}`)
          })
        },
        {
          tipo: 'op', ini: [8, 3], rnd: () => { const k = azar(3, 4); return [azar(k + 3, 12), k]; },
          make: (a, k) => ({
            q: `De ${a} jugadores se eligen ${k}. Tiene que ir Tomás y no puede ir Pedro. ¿Qué cuenta sirve?`, ok: 1, ops: [m(Cc(a - 1, k - 1)), m(Cc(a - 2, k - 1)), m(Cc(a - 2, k))],
            pistas: ['¿Cuántos lugares faltan llenar?', '¿Entre cuántos jugadores se llenan? Ni Tomás ni Pedro cuentan.'],
            err: [[0, 'Falta sacar a Pedro.'], [2, `Tomás ya ocupa un lugar: faltan ${k - 1}.`]],
            por: `Faltan ${k - 1}, entre ${a - 2}.`
          })
        },
        {
          tipo: 'txt', q: 'Se eligen 2 de 3 perros y 3 gatos, con al menos un perro. Alguien cuenta 3 · 5 = 15: un perro y después cualquiera de los 5 que quedan. ¿Está bien?',
          modelo: 'No. Los grupos con dos perros salen dos veces: con uno primero y con el otro primero. Hay 3 de esos. La cuenta correcta es C(6; 2) − C(3; 2) = 15 − 3 = 12.',
          mirar: ['Dice qué grupos se repiten.', 'Llega a 12.']
        }
      ]
    },
    {
      id: 'caminos', t: 'Contar caminos', sec: 'Sección 2', pag: '147 y 148', antes: ['repetidos'],
      meta: 'Convertir un camino en una palabra y contar.',
      esencial: [
        ['En una cuadrícula se avanza solo a la derecha o hacia arriba.', 'Todos los caminos tienen el mismo largo.'],
        ['Cada camino es una palabra.', 'D por cada cuadra a la derecha y A por cada cuadra hacia arriba.'],
        ['Contar caminos es contar palabras con repetidos.', 'O elegir en qué lugares van las A.'],
        ['Si hay que pasar por un punto, se multiplica.', 'Caminos hasta el punto por caminos desde el punto.']
      ],
      fig: () => calles(5, 2, { ruta: 'DDADDAD', rot: 'Cuadrícula de 5 cuadras por 2 con el camino D D A D D A D marcado' }),
      ejemplo: {
        t: '¿Cuántos caminos hay en una cuadrícula de 5 cuadras por 2?',
        pasos: [
          ['DDADDAD', 'El camino del dibujo, escrito como palabra.'],
          ['5 D y 2 A', 'Todos los caminos tienen esas 7 letras.'],
          [`${fr('7!', '5! · 2!')} = ${fr('5.040', 240)}`, 'Ordenar con repetidos.'],
          ['21 caminos', 'También es C(7; 2): en qué 2 lugares van las A.']
        ]
      },
      cuidado: 'El primer número de C son las cuadras que se caminan en total, no las del lado más largo.',
      videos: [['caminos-y-palabras', 'Un camino es una palabra']],
      ej: [
        {
          tipo: 'num', ini: [6, 3], rnd: () => elegir([6, 3], [4, 2], [6, 2], [3, 3], [4, 4], [7, 2], [5, 4], [7, 3], [8, 2]),
          make: (a, b) => ({
            q: `¿Cuántos caminos hay de A a B en una cuadrícula de ${a} cuadras por ${b}, solo hacia la derecha o hacia arriba?` + calles(a, b, { rot: `Cuadrícula de ${a} por ${b}, con A abajo a la izquierda y B arriba a la derecha` }), r: comb(a + b, b),
            pistas: ['Escribí un camino con D y A. ¿Cuántas letras tiene?', `${a} D y ${b} A: ${m(Cc(a + b, b))}.`],
            err: [[a * b, 'Esas son las manzanas, no los caminos.'], [fac(a + b), 'Las D son iguales entre sí, y las A también: hay que dividir.'], [comb(a, b), `El primer número es el total de cuadras: ${a + b}.`]].filter((e, i, z) => e[0] !== comb(a + b, b) && !z.slice(0, i).some(q => q[0] === e[0])),
            por: m(`${Cc(a + b, b)} = ${comb(a + b, b)}`)
          })
        },
        {
          tipo: 'num', ini: [5, 3, 2, 2], rnd: () => { const a = azar(4, 6), b = azar(2, 4), c = azar(1, a - 1), d = azar(1, b - 1); return a === 4 && b === 3 ? [5, 3, c, d] : [a, b, c, d]; },
          make: (a, b, c, d) => { const u = comb(c + d, d), v = comb(a + b - c - d, b - d); return {
            q: `¿Cuántos caminos de A a B pasan por P?` + calles(a, b, { marca: [c, d], rot: `Cuadrícula de ${a} por ${b}. P está ${c} a la derecha y ${d} arriba de A` }), r: u * v,
            pistas: ['Separá en dos partes: de A a P y de P a B.', `De A a P hay ${u}.`],
            err: [[u + v, 'Cada camino hasta P sigue con cualquiera de los otros: se multiplica.'], [u, 'Falta la segunda parte.'], [v, 'Falta la primera parte.'], [comb(a + b, b), 'Esos son todos, pasen o no por P.']].filter((e, i, z) => e[0] !== u * v && !z.slice(0, i).some(q => q[0] === e[0])),
            por: m(`${u} · ${v} = ${u * v}`) }; }
        },
        {
          tipo: 'op', ini: [6, 2], rnd: () => { const b = azar(2, 4); return [azar(b + 1, 8), b]; },
          make: (a, b) => ({
            q: `¿Cuál cuenta los caminos en una cuadrícula de ${a} por ${b}?`, ok: 2, ops: [m(Cc(a, b)), m(fr(`${a + b}!`, `${a} · ${b}`)), m(fr(`${a + b}!`, `${a}! · ${b}!`))],
            pistas: ['¿Cuántas letras tiene cada palabra?', `${a} D y ${b} A: hay iguales.`],
            err: [[0, `Las cuadras en total son ${a + b}.`], [1, 'Se divide por los factoriales.']],
            por: 'Es ordenar letras con repetidas.'
          })
        },
        {
          tipo: 'num', ini: [5, 3], rnd: () => { let a, b; do { a = azar(1, 6); b = azar(1, 6); } while (a === b); return [a, b]; },
          make: (a, b) => ({
            q: `Un camino es ${m('D'.repeat(Math.ceil(a / 2)) + 'A'.repeat(b) + 'D'.repeat(Math.floor(a / 2)))}. Si salís del punto (0; 0), ¿a qué punto llegás?`, r: [a, b], rot: ['derecha', 'arriba'],
            pistas: ['¿Cuántas D tiene? ¿Y cuántas A?', 'Las D cuentan hacia la derecha y las A, hacia arriba.'],
            err: [[[b, a], 'Están cambiados: las D van primero, hacia la derecha.']],
            por: `Tiene ${a} D y ${b} A.`
          })
        },
        {
          tipo: 'txt', q: '¿Por qué hay los mismos caminos en una cuadrícula de 7 por 3 que en una de 3 por 7?',
          modelo: 'Una es la otra dada vuelta: si en cada palabra cambio las D por A y las A por D, paso de un camino de la primera a uno de la segunda. Con números, C(10; 3) = C(10; 7).',
          mirar: ['Relaciona las palabras de una y otra.', 'O usa que elegir 3 lugares es lo mismo que elegir los otros 7.']
        }
      ]
    },
    {
      id: 'pascal', t: 'El triángulo de Pascal', sec: 'Sección 3', pag: '149 y 150', antes: ['caminos'],
      meta: 'Construirlo y usarlo para no hacer cuentas largas.',
      esencial: [
        ['En los bordes van unos.', 'Hay una sola manera de no elegir a nadie y una de elegir a todos.'],
        ['Cada número de adentro es la suma de los dos de arriba.', 'Los grupos que tienen a una persona fija, más los que no la tienen.'],
        [`El lugar ${m('<i>k</i>')} de la fila ${m('<i>n</i>')} es C(<i>n</i>; <i>k</i>).`, 'Las filas y los lugares se cuentan desde 0.'],
        ['Es simétrico.', 'Elegir a los que van es lo mismo que elegir a los que se quedan: C(7; 2) = C(7; 5).'],
        ['Los caminos de una cuadrícula forman el mismo triángulo, girado.', 'A cada esquina se llega desde la izquierda o desde abajo.']
      ],
      fig: () => pascal(6),
      ejemplo: {
        t: 'Calcular C(7; 3) con la fila 6: 1, 6, 15, 20, 15, 6, 1',
        pasos: [
          ['C(7; 3) = C(6; 2) + C(6; 3)', 'La suma de los dos de arriba.'],
          ['C(6; 2) = 15', 'El lugar 2, contando desde 0.'],
          ['C(6; 3) = 20', 'El lugar 3.'],
          ['15 + 20 = 35', 'C(7; 3) = 35.']
        ]
      },
      cuidado: 'La fila que empieza con 1, 5 es la fila 5, aunque sea la sexta que se escribe. Se cuenta desde 0.',
      videos: [['numeros-en-las-esquinas', 'Un número en cada esquina']],
      ej: [
        {
          tipo: 'num', ini: [9, 4], rnd: () => { const a = azar(7, 11); return [a, azar(2, a - 2)]; },
          make: (a, k) => ({
            q: `${m(`${Cc(a - 1, k - 1)} = ${comb(a - 1, k - 1)}`)} y ${m(`${Cc(a - 1, k)} = ${comb(a - 1, k)}`)}. ¿Cuánto vale ${m(Cc(a, k))}?`, r: comb(a, k),
            pistas: ['¿En qué fila están los dos números que te dan?', 'En la fila de arriba, uno al lado del otro.'],
            err: [[comb(a - 1, k - 1) * comb(a - 1, k), 'Se suman, no se multiplican.']],
            por: m(`${comb(a - 1, k - 1)} + ${comb(a - 1, k)} = ${comb(a, k)}`)
          })
        },
        {
          tipo: 'num', ini: [9, 7], rnd: () => { const a = azar(7, 30), k = azar(1, 2); return [a, a - k]; },
          make: (a, k) => ({
            q: `Calculá ${m(Cc(a, k))} con pocas cuentas.`, r: comb(a, k),
            pistas: [`Elegir ${k} para que vayan es elegir a los que se quedan. ¿Cuántos son?`, m(`${Cc(a, k)} = ${Cc(a, a - k)}`)],
            err: [[a * k, `Usá que es igual a ${Cc(a, a - k)}.`], [a - k, `Eso es cuántos se quedan. Falta contar de cuántas maneras se los elige.`], [a * (a - 1), 'Falta dividir por 2.']].filter((e, i, z) => e[0] !== comb(a, k) && !z.slice(0, i).some(q => q[0] === e[0])),
            por: m(`${Cc(a, a - k)} = ${a - k === 1 ? a : `${fr(`${a} · ${a - 1}`, 2)} = ${comb(a, k)}`}`)
          })
        },
        {
          tipo: 'num', ini: [3, 2], rnd: () => elegir([3, 2], [2, 2], [4, 2], [3, 3], [2, 3], [4, 1]),
          make: (a, b) => ({
            q: `Cada número dice cuántos caminos llegan desde A. ¿Cuál falta?` + calles(5, 3, { nums: 1, tapa: [[a, b]], rot: 'Cuadrícula de 5 por 3 con la cantidad de caminos en cada esquina y un número tapado' }), r: comb(a + b, b),
            pistas: ['¿Desde qué esquinas se puede llegar a esa?', 'Desde la de la izquierda y la de abajo. Sumalas.'],
            err: [[comb(a + b - 1, b), 'Falta sumar la de abajo.'], [comb(a + b - 1, b - 1), 'Falta sumar la de la izquierda.'], [a * b, 'Se suman las dos esquinas anteriores.']].filter((e, i, z) => e[0] !== comb(a + b, b) && !z.slice(0, i).some(q => q[0] === e[0])),
            por: m(`${comb(a + b - 1, b)} + ${comb(a + b - 1, b - 1)} = ${comb(a + b, b)}`)
          })
        },
        {
          tipo: 'op', ini: [6, 2], rnd: () => { const a = azar(5, 10); return [a, azar(2, a - 2)]; },
          make: (a, k) => ({
            q: `¿Qué suma da ${m(Cc(a, k))}?`, ok: 0, ops: [m(`${Cc(a - 1, k - 1)} + ${Cc(a - 1, k)}`), m(`${Cc(a - 1, k)} + ${Cc(a - 1, k + 1)}`), m(`${Cc(a, k - 1)} + ${Cc(a, k + 1)}`)],
            pistas: ['Los dos de arriba están en la fila anterior.', 'Con una persona fija: falta elegir una menos. Sin ella: falta elegir las mismas.'],
            err: [[1, `Esos dos están arriba de ${Cc(a, k + 1)}.`], [2, 'Esos están en la misma fila, a los costados.']],
            por: 'Con una persona fija o sin ella.'
          })
        },
        {
          tipo: 'txt', q: '¿Por qué en el triángulo de Pascal cada número de adentro es la suma de los dos de arriba? Usá un grupo de personas.',
          modelo: 'Miro si una persona, por ejemplo Rita, está en el grupo. Si está, faltan elegir k − 1 entre las otras n − 1. Si no está, hay que elegir las k entre las otras n − 1. No hay más casos, así que se suman.',
          mirar: ['Separa en con esa persona y sin ella.', 'Dice qué cuenta cada número de arriba.']
        }
      ]
    },
    {
      id: 'binomio', t: 'Binomio de Newton', sec: 'Sección 5', pag: '151 y 152', antes: ['pascal'],
      meta: 'Desarrollar sin multiplicar paréntesis.',
      esencial: [
        ['Los coeficientes son una fila de Pascal.', `Para ${m('(<i>a</i> + <i>b</i>)<sup>4</sup>')}, la fila 4: 1, 4, 6, 4, 1.`],
        [`Los exponentes de ${m('<i>a</i>')} bajan y los de ${m('<i>b</i>')} suben.`, 'En cada término suman lo mismo.'],
        ['El coeficiente cuenta elecciones.', `En ${m('6<i>a</i><sup>2</sup><i>b</i><sup>2</sup>')}, el 6 dice de cuántas maneras se elige de qué dos paréntesis sale ${m('<i>b</i>')}.`],
        ['Si hay una resta, se piensa como sumar un negativo.', 'Los signos quedan alternados.'],
        ['Un término con coeficiente se eleva entero.', `${m(`(2${x})<sup>3</sup> = 8${x}<sup>3</sup>`)}`]
      ],
      ejemplo: {
        t: `Desarrollar ${m(`(${x} − 3)<sup>3</sup>`)}`,
        pasos: [
          ['1, 3, 3, 1', 'La fila 3 de Pascal.'],
          [`${x}<sup>3</sup> + 3${x}<sup>2</sup>(−3) + 3${x}(−3)<sup>2</sup> + (−3)<sup>3</sup>`, `Baja ${m(x)}, sube −3.`],
          ['3 · (−3) = −9', 'El segundo coeficiente.'],
          ['3 · 9 = 27 y (−3)<sup>3</sup> = −27', 'Los otros dos.'],
          [`${x}<sup>3</sup> − 9${x}<sup>2</sup> + 27${x} − 27`, 'El desarrollo.']
        ]
      },
      cuidado: `${m('(<i>a</i> + <i>b</i>)<sup>3</sup>')} no es ${m('<i>a</i><sup>3</sup> + <i>b</i><sup>3</sup>')}: faltan los términos del medio.`,
      videos: [['una-letra-de-cada-uno', 'Elegir una letra de cada uno']],
      ej: [
        {
          tipo: 'num', ini: [7, 2], rnd: () => { const a = azar(4, 9); return [a, azar(1, a - 1)]; },
          make: (a, k) => ({
            q: `¿Qué número multiplica a ${m(`<i>a</i>${a - k > 1 ? `<sup>${a - k}</sup>` : ''}<i>b</i>${k > 1 ? `<sup>${k}</sup>` : ''}`)} en el desarrollo de ${m(`(<i>a</i> + <i>b</i>)<sup>${a}</sup>`)}?`, r: comb(a, k),
            pistas: ['¿Qué fila de Pascal se usa?', m(Cc(a, k))],
            err: [[a, 'Ese es el del segundo término.'], [(a - k) * k, 'Hay que contar de cuántos paréntesis sale cada letra.']].filter((e, i, z) => e[0] !== comb(a, k) && !z.slice(0, i).some(q => q[0] === e[0])),
            por: m(`${Cc(a, k)} = ${comb(a, k)}`)
          })
        },
        {
          tipo: 'num', ini: [4], rnd: () => { let a; do a = azar(-6, 6); while (!a || a === 1); return [a]; },
          make: a => ({
            q: `${m(`(${x} ${a < 0 ? '−' : '+'} ${Math.abs(a)})<sup>3</sup> = ${x}<sup>3</sup> + ☐${x}<sup>2</sup> + ☐${x} + ☐`)}. ¿Qué números van en los lugares?`, r: [3 * a, 3 * a * a, a ** 3], rot: ['1.º', '2.º', '3.º'],
            pistas: ['¿Cuál es la fila 3 de Pascal?', `1, 3, 3, 1, y sube ${n(a)}: ${m(`3 · ${p(a)}`)}, ${m(`3 · ${p(a)}<sup>2</sup>`)}…`],
            err: [[[a, a * a, a ** 3], 'Faltan los coeficientes 3 de la fila de Pascal.'], [[3 * Math.abs(a), 3 * a * a, Math.abs(a) ** 3], 'Revisá los signos: se eleva un número negativo.']].filter(e => String(e[0]) !== String([3 * a, 3 * a * a, a ** 3])),
            por: `${m(`3 · ${p(a)} = ${n(3 * a)}`)}, ${m(`3 · ${a * a} = ${3 * a * a}`)} y ${m(`${p(a)}<sup>3</sup> = ${n(a ** 3)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [4, 3, 2], rnd: () => { let a, c, k; do { a = azar(3, 5); c = azar(2, 4); k = azar(1, a - 1); } while (a === 5 && c === 2 && k === 2 || comb(a, k) * c ** k > 999); return [a, c, k]; },
          make: (a, c, k) => ({
            q: `¿Qué número multiplica a ${m(`${x}${a - k > 1 ? `<sup>${a - k}</sup>` : ''}`)} en el desarrollo de ${m(`(${x} + ${c})<sup>${a}</sup>`)}?`, r: comb(a, k) * c ** k,
            pistas: [`Si ${m(x)} sale de ${a - k} ${a - k > 1 ? 'paréntesis' : 'paréntesis solo'}, ¿de cuántos sale ${c}?`, m(`${Cc(a, k)} · ${c}<sup>${k}</sup>`)],
            err: [[comb(a, k), `Falta multiplicar por ${c}${k > 1 ? ' elevado a ' + k : ''}.`], [c ** k, 'Falta el número de Pascal.'], [comb(a, k) * c * k, 'La potencia no es una multiplicación por el exponente.']].filter((e, i, z) => e[0] !== comb(a, k) * c ** k && !z.slice(0, i).some(q => q[0] === e[0])),
            por: m(`${comb(a, k)} · ${c ** k} = ${comb(a, k) * c ** k}`)
          })
        },
        {
          tipo: 'op', ini: [5], rnd: () => [azar(4, 9)],
          make: a => ({
            q: `¿Cuántos términos tiene ${m(`(<i>a</i> + <i>b</i>)<sup>${a}</sup>`)} desarrollado y con los semejantes juntos?`, ok: 1, ops: [`${a}`, `${a + 1}`, `${n(2 ** a)}`],
            pistas: [`¿Cuántos números tiene la fila ${a}?`, 'La fila 2 tiene 3: 1, 2, 1.'],
            err: [[0, 'Contá desde el lugar 0.'], [2, 'Eso es antes de juntar los semejantes.']],
            por: `La fila ${a} tiene ${a + 1} números.`
          })
        },
        {
          tipo: 'txt', q: `¿Cómo podés controlar el desarrollo de ${m(`(${x} + 2)<sup>4</sup>`)} con una cuenta rápida?`,
          modelo: 'Reemplazo x por 1. La potencia da 3⁴ = 81. La suma de los números del desarrollo, 1 + 8 + 24 + 32 + 16, también tiene que dar 81. Si no da, hay un error.',
          mirar: ['Reemplaza x por un número en los dos lados.', 'Compara los resultados.']
        }
      ]
    }
  ],

  diag: [
    { t: 'contar', q: 'De 6 personas se eligen 2 para hacer la misma tarea. ¿Cuántas parejas hay?', ok: 1, ops: ['30', '15', '12'], err: { 0: 'El orden no importa: cada pareja se contó dos veces.', 2: 'Son 6 · 5 listas, divididas por 2.' } },
    { t: 'contar', q: '¿En cuál importa el orden?', ok: 2, ops: ['Elegir 3 frutas para una ensalada', 'Elegir 4 cartas de un mazo', 'Repartir primer y segundo premio'], err: { 0: 'La ensalada es la misma en cualquier orden.', 1: 'Las cartas son las mismas en cualquier orden.' } },
    { t: 'repetidos', q: '¿Cuántas palabras se arman con las letras de OSO?', ok: 0, ops: ['3', '6', '2'], err: { 1: 'Las dos O son iguales: hay que dividir por 2.', 2: 'Son OSO, OOS y SOO.' } },
    { t: 'repetidos', q: 'Una palabra tiene una letra 4 veces. ¿Por cuánto se divide el factorial?', ok: 2, ops: ['4', '16', '24'], err: { 0: 'Se divide por 4!, no por 4.', 1: 'Las 4 iguales se ordenan de 4 · 3 · 2 · 1 maneras.' } },
    { t: 'condiciones', q: '¿Qué es lo contrario de "al menos un 6"?', ok: 1, ops: ['Un solo 6', 'Ningún 6', 'Todos 6'], err: { 0: 'Con un solo 6 se cumple "al menos uno".', 2: 'Con todos 6 también se cumple.' } },
    { t: 'condiciones', q: 'De 8 personas se eligen 3, y una ya está decidida. ¿Qué cuenta sirve?', ok: 0, ops: ['C(7; 2)', 'C(8; 3)', 'C(7; 3)'], err: { 1: 'Una ya está: faltan 2, entre 7.', 2: 'Faltan 2 personas, no 3.' } },
    { t: 'caminos', q: 'En una cuadrícula de 6 por 1, ¿cuántos caminos hay?', ok: 2, ops: ['6', '1', '7'], err: { 0: 'La A puede ir en cualquiera de los 7 lugares.', 1: 'Se puede subir en distintas calles.' } },
    { t: 'caminos', q: '¿Qué letras tiene un camino de 4 a la derecha y 5 arriba?', ok: 0, ops: ['4 D y 5 A', '5 D y 4 A', '20 letras'], err: { 1: 'D es derecha: son 4.', 2: 'Se caminan 4 + 5 cuadras.' } },
    { t: 'pascal', q: 'Dos números seguidos de una fila son 21 y 35. ¿Qué número va abajo, entre los dos?', ok: 1, ops: ['735', '56', '14'], err: { 0: 'Se suman, no se multiplican.', 2: 'Se suman, no se restan.' } },
    { t: 'pascal', q: '¿Cuál es igual a C(11; 3)?', ok: 2, ops: ['C(3; 11)', 'C(10; 3)', 'C(11; 8)'], err: { 0: 'No se pueden elegir 11 entre 3.', 1: 'Elegir 3 que van es elegir 8 que se quedan.' } },
    { t: 'binomio', q: `¿Cuáles son los coeficientes de ${m('(<i>a</i> + <i>b</i>)<sup>4</sup>')}?`, ok: 0, ops: ['1, 4, 6, 4, 1', '1, 4, 4, 1', '1, 0, 0, 0, 1'], err: { 1: 'La fila 4 tiene 5 números.', 2: 'Faltan los términos del medio.' } },
    { t: 'binomio', q: `¿Qué número multiplica a ${m(x)} en ${m(`(${x} + 5)<sup>2</sup>`)}?`, ok: 1, ops: ['5', '10', '25'], err: { 0: 'La fila 2 es 1, 2, 1: falta multiplicar por 2.', 2: 'Ese es el término sin x.' } }
  ],

  examen: [
    { temas: ['contar'], q: ['En un club hay 11 socios.', ['¿De cuántas maneras se eligen presidente, secretaria y tesorera?', '¿De cuántas maneras se eligen 3 para pintar una pared?', 'Explicá la diferencia.']],
      res: [`<b>a)</b> ${m('11 · 10 · 9 = 990')}.`, `<b>b)</b> ${m('990 ÷ 6 = 165')}.`, '<b>c)</b> En a los puestos son distintos y el orden importa. En b, las mismas 3 personas son un solo grupo, contado 3! = 6 veces.'],
      si: 'Dice si importa el orden.', no: 'Usar la misma cuenta en los dos.' },
    { temas: ['repetidos'], q: ['Con las letras de TERRENO:', ['¿cuántas palabras se arman?', '¿cuántas empiezan con T?']],
      res: [`<b>a)</b> Hay 2 E y 2 R: ${m(`${fr('5.040', 4)} = 1.260`)}.`, `<b>b)</b> Quedan 6 letras, con las mismas repetidas: ${m(`${fr(720, 4)} = 180`)}.`],
      si: 'Divide por 2! · 2!.', no: 'Contestar 7! = 5.040.' },
    { temas: ['condiciones'], q: ['De 6 médicas y 5 enfermeros se elige un equipo de 3.', ['¿Cuántos equipos tienen exactamente 2 médicas?', '¿Cuántos tienen al menos un enfermero?']],
      res: [`<b>a)</b> ${m('C(6; 2) · 5 = 15 · 5 = 75')}.`, `<b>b)</b> ${m('C(11; 3) − C(6; 3) = 165 − 20 = 145')}.`],
      si: 'Resta los equipos sin enfermeros.', no: 'Elegir un enfermero y después 2 cualesquiera: repite equipos.' },
    { temas: ['caminos', 'pascal'], q: ['Una hormiga va de A a B por una cuadrícula de 6 por 3, solo a la derecha o hacia arriba.', ['¿Cuántos caminos tiene?', '¿Cuántos pasan por el punto que está 4 a la derecha y 1 arriba?', '¿Cuántos no pasan por ese punto?']],
      res: [`<b>a)</b> ${m('C(9; 3) = 84')}.`, `<b>b)</b> ${m('C(5; 1) · C(4; 2) = 5 · 6 = 30')}.`, `<b>c)</b> ${m('84 − 30 = 54')}.`],
      si: 'Multiplica las dos partes en b.', no: 'Sumar 5 y 6.' },
    { temas: ['pascal'], q: ['La fila 8 del triángulo es 1, 8, 28, 56, 70, 56, 28, 8, 1.', ['Escribí la fila 9.', '¿Cuánto vale C(9; 4)?', '¿Qué otro C(9; ☐) vale lo mismo? ¿Por qué?']],
      res: ['<b>a)</b> 1, 9, 36, 84, 126, 126, 84, 36, 9, 1.', '<b>b)</b> 126.', '<b>c)</b> C(9; 5): elegir a los 4 que van es elegir a los 5 que se quedan.'],
      si: 'Cuenta los lugares desde 0.', no: 'Contestar 84, contando desde 1.' },
    { temas: ['binomio'], q: ['Desarrollá con la fila que corresponda.', [m(`(${x} + 3)<sup>4</sup>`), m(`(2${x} − 1)<sup>3</sup>`)]],
      res: [`<b>a)</b> ${m(`${x}<sup>4</sup> + 12${x}<sup>3</sup> + 54${x}<sup>2</sup> + 108${x} + 81`)}.`, `<b>b)</b> ${m(`8${x}<sup>3</sup> − 12${x}<sup>2</sup> + 6${x} − 1`)}.`],
      si: `Eleva ${m(`2${x}`)} entero y cuida los signos.`, no: `Escribir solo ${m(`${x}<sup>4</sup> + 81`)}.` }
  ]
};
})();

CAPS[13].resumen = {
  contar: [
    ['Cuando el orden importa', 'Contás las opciones de cada lugar y multiplicás. Si no se puede repetir, en cada lugar hay una opción menos.', '7 personas para 3 puestos distintos: {7 · 6 · 5 = 210}.', 'k lugares, n opciones, sin repetir: k factores que bajan de a uno desde n.<br>Con repetición: k factores iguales a n.', 'Se llaman variaciones. Si se ordenan todos, son permutaciones: n!.'],
    ['Cuando el orden no importa', 'Contás las listas ordenadas y dividís por las veces que se repite cada grupo.', 'Grupos de 3 entre 7: {210 ÷ 6 = 35}.', 'C(n; k) = {[n!/k! · (n − k)!]}', 'Se llaman combinaciones.']
  ],
  repetidos: [
    ['Ordenar cuando hay iguales', 'Contás como si todos fueran distintos y dividís por las maneras de cambiar entre sí a los iguales.', 'CASACA tiene 3 A y 2 C: {720 ÷ 12 = 60} palabras.', '{[n!/r! · s!]}', 'r y s son las veces que se repite cada uno. Si hay más grupos de iguales, van más factoriales.']
  ],
  condiciones: [
    ['Alguien tiene que estar', 'Lo das por elegido y elegís el resto.', 'De 9 personas se eligen 4 y Lucía va: faltan 3 entre 8, C(8; 3) = 56.', 'Con una persona fija: C(n − 1; k − 1).<br>Sin esa persona: C(n − 1; k).', ''],
    ['Al menos uno', 'Muchas veces es más corto contar todos los grupos y restar los que no tienen ninguno.', 'De 5 arqueras y 4 defensoras se eligen 3: {84 − 4 = 80} tienen al menos una arquera.', 'Los que cumplen = todos − los que no cumplen.', 'Si separás en casos, que ningún grupo quede en dos casos.']
  ],
  caminos: [
    ['Un camino es una palabra', 'Escribís D si vas a la derecha y A si subís. Contar caminos es contar esas palabras.', 'El camino del dibujo es DDADDAD. Con 5 D y 2 A hay {[7!/5! · 2!] = 21} palabras.', 'Cuadrícula de a por b: C(a + b; b) caminos.', 'Solo se avanza a la derecha o hacia arriba.'],
    ['Pasar por un punto', 'Contás los caminos hasta el punto y los que siguen desde ahí.', 'Si hay 5 hasta el punto y 6 desde el punto, son {5 · 6 = 30}.', 'caminos hasta el punto · caminos desde el punto', '']
  ],
  pascal: [
    ['Sumar los dos de arriba', 'En los bordes van unos. Cada número de adentro es la suma de los dos que tiene arriba.', 'En el dibujo, {3 + 3 = 6}.', 'C(n; k) = C(n − 1; k − 1) + C(n − 1; k), para 0 &lt; k &lt; n', 'Un grupo tiene a una persona fija o no la tiene: por eso se suman dos cantidades.'],
    ['Elegir a los que van o a los que se quedan', 'Es lo mismo. Por eso el triángulo es igual de los dos lados.', 'C(6; 2) = C(6; 4) = 15', 'C(n; k) = C(n; n − k)', '']
  ],
  binomio: [
    ['La potencia de una suma', 'Los números salen de una fila de Pascal. El exponente del primero baja y el del segundo sube.', '{(a + b)^{4} = a^{4} + 4a^{3}b + 6a^{2}b^{2} + 4ab^{3} + b^{4}}', 'En {(a + b)^{n}}, el número que multiplica a {a^{n − k} b^{k}} es C(n; k).', 'Si hay una resta, el segundo es negativo y los signos se alternan. Se llama binomio de Newton.']
  ]
};
CAPS[13].figs = { caminos: 0, pascal: 0 };
