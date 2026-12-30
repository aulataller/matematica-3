// Capítulo 7
CAPS[7] = (() => {
const y_ = '<i>y</i>', S_ = '<i>S</i>', P_ = '<i>P</i>', a_ = '<i>a</i>', b_ = '<i>b</i>', c_ = '<i>c</i>', k_ = '<i>k</i>', D_ = 'Δ';
const eq = (a, b, c, d = 0) => m(`${poli(a, b, c)} = ${n(d)}`);
const q2 = h => h ? `(${x}${mas(-h)})<sup>2</sup>` : xe(2);
const nz = (a, b) => { let v; do v = azar(a, b); while (!v); return v; };
const ROT = ['Menor', 'Mayor'];
const FORM = (b, r, d) => fr(`${b} ± ${r}`, d);
return {
  num: 7, titulo: 'Ecuaciones cuadráticas: fórmula resolvente y discriminante', corto: 'ecuaciones cuadráticas', neg: true,
  mapa: [['cuadrado', 'cero'], ['completar'], ['formula'], ['cuantas', 'problemas'], ['corte', 'soluciones'], ['inecuaciones']],
  fuera: 'De dónde sale la fórmula resolvente, paso por paso (sección 4, página 97), no está en esta ruta: si entra, estudiala del libro. La cuenta para encontrar dos números con su suma y su producto (sección 4.1, página 99) está en un video y en dos ejercicios.',
  previo: 'Este capítulo usa <a href="#3/factorizar">factorizar</a> y el <a href="#3/cero">producto cero</a> (capítulo 3), y la <a href="#6/canonica">forma canónica</a> (capítulo 6).',
  pregunta: 'el ancho de un cantero sale de una ecuación con dos soluciones. ¿Por qué el cantero tiene un solo ancho?',

  temas: [
    {
      id: 'cuadrado', t: 'Un cuadrado igual a un número', sec: 'Sección 1', pag: '92', antes: [],
      meta: `Resolver ecuaciones como ${m(`${xe(2)} = 25`)} sin perder soluciones.`,
      esencial: [
        ['Si el número es positivo, hay dos soluciones opuestas.', `${m(`${xe(2)} = 25`)}: 5 y −5. ${m(`${xe(2)} = 11`)}: ${m(raiz(11))} y ${m(`−${raiz(11)}`)}.`],
        ['Si es 0, hay una sola.', 'El 0.'],
        ['Si es negativo, no hay ninguna.', 'Un cuadrado nunca es negativo.'],
        ['Con un paréntesis al cuadrado, lo mismo.', 'Lo que está adentro vale la raíz o su opuesto: quedan dos ecuaciones.']
      ],
      fig: () => ejes({ ex: [-4, 4, 1], ey: [-3, 10, 1], alto: 220, curvas: [[t => t * t], [() => 6, -4, 4, 'eje'], [() => -2, -4, 4, 'eje']], puntos: [[-Math.sqrt(6), 6, '−√6', -8, -6], [Math.sqrt(6), 6, '√6', 8, -6], [0, 0, '']], rot: 'La parábola y = x² corta la altura 6 en dos puntos, toca la altura 0 en uno y no llega a la altura −2' }),
      ejemplo: {
        t: `Resolver 2(${x} − 3)<sup>2</sup> = 50`,
        pasos: [
          [`(${x} − 3)<sup>2</sup> = 25`, 'Dividimos por 2 para dejar solo el cuadrado.'],
          [`${x} − 3 = 5`, 'Una posibilidad.'],
          [`${x} − 3 = −5`, 'La otra: el cuadrado de −5 también es 25.'],
          [`${x} = 8 o ${x} = −2`, 'Sumamos 3 en las dos.']
        ],
        fin: 'Control: (8 − 3)² = 25 y (−2 − 3)² = 25.'
      },
      cuidado: `${m(`${raiz(25)}`)} es 5, un solo número. La ecuación ${m(`${xe(2)} = 25`)} es otra cosa: tiene dos soluciones, 5 y −5.`,
      videos: [['dos-numeros-un-cuadrado', 'Dos números, un cuadrado']],
      ej: [
        {
          tipo: 'num', ini: [4, 6], rnd: () => [azar(2, 9), azar(2, 12)],
          make: (a, r) => ({
            q: `Resolvé ${m(`${a}${xe(2)} = ${n(a * r * r)}`)}. Escribí primero la menor.`, r: [-r, r], rot: ROT,
            pistas: [`Dejá solo el ${xe(2)}.`, m(`${xe(2)} = ${r * r}`)],
            err: [[[-a * r * r / a, r * r], `Falta la raíz: ${m(`${xe(2)} = ${r * r}`)}.`], [[r, -r], 'Son esas, pero primero va la menor.']],
            por: `${m(`${xe(2)} = ${r * r}`)}: los números a distancia ${r} del 0.`
          })
        },
        {
          tipo: 'num', ini: [5, 3], rnd: () => { let h, r; do { h = nz(-9, 9); r = azar(1, 9); } while (Math.abs(h) === r); return [h, r]; },
          make: (h, r) => ({
            q: `Resolvé ${m(`${q2(h)} = ${r * r}`)}. Escribí primero la menor.`, r: [h - r, h + r], rot: ROT,
            pistas: [`¿Qué dos números tienen cuadrado ${r * r}?`, `${m(`${x}${mas(-h)} = ${r}`)} o ${m(`${x}${mas(-h)} = −${r}`)}`],
            err: [[[-h - r, -h + r], 'Revisá el signo al despejar.'], [[-r, r], `Esos son los valores del paréntesis. Falta despejar ${x}.`], [[h + r, h - r], 'Son esas, pero primero va la menor.']],
            por: `${m(`${n(h)} − ${r} = ${n(h - r)}`)} y ${m(`${n(h)} + ${r} = ${n(h + r)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [6, 2], rnd: () => [azar(1, 9), azar(0, 2)],
          make: (a, w) => ({
            q: `¿Cuántas soluciones tiene ${m(`${q2(-a)}${w === 0 ? mas(4 + a) : w === 1 ? ' − ' + (4 + a) : ''} = 0`)}?`, ok: [2, 0, 1][w], ops: ['Dos', 'Una', 'Ninguna'],
            pistas: ['Dejá solo el cuadrado.', m(`${q2(-a)} = ${[n(-4 - a), n(4 + a), 0][w]}`)],
            err: [[0, w === 0 ? 'Quedaría un cuadrado negativo.' : 'Solo 0 tiene cuadrado 0.'], [1, w === 0 ? 'Quedaría un cuadrado negativo.' : 'Hay dos números con ese cuadrado.'], [2, w === 1 ? 'Queda un cuadrado igual a un número positivo.' : `Con ${m(`${x} = −${a}`)} se cumple.`]].filter(e => e[0] !== [2, 0, 1][w]),
            por: ['Un cuadrado nunca es negativo.', 'Un número positivo tiene dos raíces opuestas.', 'El paréntesis tiene que valer 0.'][w]
          })
        },
        {
          tipo: 'op', ini: [7, 3], rnd: () => [elegir(2, 3, 5, 6, 7, 10, 11, 13), azar(2, 9)],
          make: (r, h) => ({
            q: `¿Cuáles son las soluciones de ${m(`${q2(h)} = ${r}`)}?`, ok: 1, ops: [`Solo ${m(`${h} + ${raiz(r)}`)}`, `${m(`${h} + ${raiz(r)}`)} y ${m(`${h} − ${raiz(r)}`)}`, `${m(`−${h} + ${raiz(r)}`)} y ${m(`−${h} − ${raiz(r)}`)}`],
            pistas: ['El paréntesis puede valer dos números.', `${m(`${x} − ${h} = ${raiz(r)}`)} o ${m(`${x} − ${h} = −${raiz(r)}`)}`],
            err: [[0, `Falta la otra: ${m(`−${raiz(r)}`)} también tiene cuadrado ${r}.`], [2, `Para despejar se suma ${h}, no se resta.`]],
            por: `Sumamos ${h} en las dos ecuaciones.`
          })
        },
        {
          tipo: 'txt', q: `Alguien resuelve ${m(`${xe(2)} = 64`)} y contesta 8. ¿Qué le falta y por qué?`,
          modelo: 'Le falta −8, porque (−8)² también es 64. La ecuación pregunta qué números tienen cuadrado 64, y son los dos que están a distancia 8 del 0.',
          mirar: ['Dice que falta −8.', 'Lo justifica con la cuenta o con la distancia.']
        }
      ]
    },
    {
      id: 'cero', t: 'Pasar todo y factorizar', sec: 'Sección 2', pag: '93', antes: [],
      meta: 'Resolver escribiendo un producto igual a 0.',
      esencial: [
        ['Pasamos todo a un miembro.', 'Del otro lado tiene que quedar 0.'],
        ['Factorizamos.', 'Con factor común, o con dos números que sumen y multipliquen lo pedido.'],
        ['Un producto es 0 si algún factor es 0.', 'Cada factor da una solución.'],
        [`No dividimos por una expresión que puede valer 0.`, `Al dividir por ${x} se pierde la solución 0.`]
      ],
      ejemplo: {
        t: `Resolver ${xe(2)} = 3${x} + 28`,
        pasos: [
          [`${xe(2)} − 3${x} − 28 = 0`, 'Pasamos todo a un miembro.'],
          ['−7 y 4', 'Suman −3 y multiplicados dan −28.'],
          [`(${x} − 7)(${x} + 4) = 0`, 'Factorizamos.'],
          [`${x} = 7 o ${x} = −4`, 'Buscamos qué anula cada factor.']
        ]
      },
      cuidado: 'Si el producto no está igualado a 0, no sirve mirar cada factor. Dos números pueden dar 12 de muchas maneras.',
      videos: [['solucion-perdida', 'La solución que se pierde']],
      ej: [
        {
          tipo: 'num', ini: [3, 24], rnd: () => { const a = azar(2, 7); return [a, a * azar(2, 9)]; },
          make: (a, b) => ({
            q: `Resolvé ${m(`${a}${xe(2)} = ${b}${x}`)}. Escribí primero la menor.`, r: [0, b / a], rot: ROT,
            pistas: ['Pasá todo a un miembro.', `Sacá factor común ${m(`${a}${x}`)}.`],
            err: [[[0, b], `El otro factor es ${m(`${x} − ${b / a}`)}.`], [[-b / a, 0], 'Revisá el signo.'], [[b / a, 0], 'Son esas, pero primero va la menor.']],
            por: m(`${a}${x}(${x} − ${b / a}) = 0`)
          })
        },
        {
          tipo: 'num', ini: [-9, 2], rnd: () => { let r, s; do { r = azar(-10, 8); s = azar(-8, 10); } while (r >= s || !r || !s || r === -s); return [r, s]; },
          make: (r, s) => ({
            q: `Resolvé ${eq(1, -r - s, r * s)}. Escribí primero la menor.`, r: [r, s], rot: ROT,
            pistas: [`Buscá dos números que sumen ${n(-r - s)} y multiplicados den ${n(r * s)}.`, `Son ${n(-r)} y ${n(-s)}. ¿Qué anula cada paréntesis?`],
            err: [[[-s, -r], 'Esos son los números de los paréntesis. Las soluciones son sus opuestos.'], [[s, r], 'Son esas, pero primero va la menor.']],
            por: m(`(${x}${mas(-r)})(${x}${mas(-s)}) = 0`)
          })
        },
        {
          tipo: 'op', ini: [3, 7], rnd: () => [azar(2, 9), azar(2, 9)],
          make: (a, b) => ({
            q: `En ${m(`${x}(${x} + ${a}) = ${b}(${x} + ${a})`)}, alguien divide los dos miembros por ${m(`${x} + ${a}`)} y contesta ${b}. ¿Qué pasó?`, ok: 0, ops: [`Perdió la solución −${a}`, `Perdió la solución 0`, 'Está completo'],
            pistas: [`¿Cuándo vale 0 ${m(`${x} + ${a}`)}?`, `Probá con ${m(`${x} = −${a}`)}.`],
            err: [[1, `Con 0 queda ${m(`0 = ${b * a}`)}: no es solución.`], [2, `Probá con −${a}: los dos miembros dan 0.`]],
            por: `Con −${a} los dos miembros valen 0. Al dividir por algo que puede ser 0, se pierde.`
          })
        },
        {
          tipo: 'num', ini: [2, 15], rnd: () => { const r = azar(1, 6), s = azar(2, 9); return r === s ? [3, r * (r + 3)] : [s - r, r * s]; },
          make: (a, P0) => { const d = Math.sqrt(a * a + 4 * P0), u = (-a + d) / 2, w = (-a - d) / 2; return a > 0 ? {
            q: `Resolvé ${m(`${x}(${x} + ${a}) = ${P0}`)}. Escribí primero la menor.`, r: [w, u], rot: ROT,
            pistas: ['No está igualado a 0. ¿Qué hay que hacer primero?', eq(1, a, -P0)],
            err: [[[-a, 0], `Eso valdría si el producto fuera 0, y es ${P0}.`], [[-u, -w], 'Los signos están al revés.'], [[u, w], 'Son esas, pero primero va la menor.']],
            por: m(`(${x}${mas(-u)})(${x}${mas(-w)}) = 0`) } : {
            q: `Resolvé ${m(`${x}(${x} − ${-a}) = ${P0}`)}. Escribí primero la menor.`, r: [w, u], rot: ROT,
            pistas: ['No está igualado a 0. ¿Qué hay que hacer primero?', eq(1, a, -P0)],
            err: [[[0, -a], `Eso valdría si el producto fuera 0, y es ${P0}.`], [[-u, -w], 'Los signos están al revés.']],
            por: m(`(${x}${mas(-u)})(${x}${mas(-w)}) = 0`) }; }
        },
        {
          tipo: 'txt', q: 'Escribí una ecuación cuadrática que tenga soluciones −5 y 8, y explicá cómo la armaste.',
          modelo: '(x + 5)(x − 8) = 0. Con −5 se anula el primer factor y con 8, el segundo. Si se desarrolla, queda x² − 3x − 40 = 0. También sirve cualquiera que salga de multiplicarla por un número distinto de 0.',
          mirar: ['Con −5 da 0.', 'Con 8 da 0.']
        }
      ]
    },
    {
      id: 'completar', t: 'Completar el cuadrado', sec: 'Sección 3', pag: '93 a 95', antes: ['cuadrado'],
      meta: 'Sumar lo que falta para tener el cuadrado de un binomio.',
      esencial: [
        ['Dejamos el término sin letra del otro lado.', ''],
        [`Buscamos la mitad del número que acompaña a ${x}.`, `En ${m(`${xe(2)} + 14${x}`)} es 7.`],
        ['Sumamos su cuadrado a los dos miembros.', `49: queda ${m(`(${x} + 7)<sup>2</sup>`)}. Es la esquina que le falta al dibujo.`],
        ['Resolvemos como un cuadrado igual a un número.', 'Dos ecuaciones.']
      ],
      fig: () => { const X0 = 96, k = 108, j = 40, y = 10; return svg(340, 172, R(X0, y, k, k, 'cl') + R(X0 + k, y, j, k, 'g') + R(X0, y + k, k, j, 'g') + `<rect x="${X0 + k}" y="${y + k}" width="${j}" height="${j}" class="b" style="stroke-dasharray:4 3"/>` + T(X0 + k / 2, y + k / 2 + 5, 'x²', 'f') + T(X0 + k + j / 2, y + k / 2 + 5, '7x', 'f') + T(X0 + k / 2, y + k + j / 2 + 5, '7x', 'f') + T(X0 + k + j / 2, y + k + j / 2 + 5, '49', 'f') + T(X0 - 8, y + k / 2 + 5, 'x', 'der') + T(X0 - 8, y + k + j / 2 + 5, '7', 'der'), 'Un cuadrado de lado x con dos franjas de 7 por x. En la esquina falta un cuadradito de 7 por 7'); },
      ejemplo: {
        t: `Resolver ${xe(2)} + 14${x} = 15`,
        pasos: [
          ['14 ÷ 2 = 7', 'La mitad del número que acompaña a la letra.'],
          [`${xe(2)} + 14${x} + 49 = 15 + 49`, 'Sumamos 49 a los dos miembros.'],
          [`(${x} + 7)<sup>2</sup> = 64`, 'Cuadrado de una suma.'],
          [`${x} + 7 = 8 o ${x} + 7 = −8`, 'Dos posibilidades.'],
          [`${x} = 1 o ${x} = −15`, 'Restamos 7.']
        ],
        fin: 'Las piezas muestran solo el 1, porque un lado no puede ser negativo. La cuenta da las dos.'
      },
      cuidado: 'Se suma en los dos miembros. Si se suma en uno solo, la ecuación cambia.',
      videos: [['completar-el-cuadrado', 'La esquina que falta'], ['quitar-dos-franjas', 'La esquina que se quitó dos veces']],
      ej: [
        {
          tipo: 'num', ini: [18], rnd: () => [2 * nz(-11, 11)],
          make: b => ({
            q: `¿Qué número hay que sumarle a ${m(suma([1, xe(2)], [b, x]))} para que sea el cuadrado de un binomio?`, r: (b / 2) ** 2,
            pistas: [`¿Cuál es la mitad de ${n(b)}?`, `Elevá ${n(b / 2)} al cuadrado.`],
            err: [[b / 2, 'Falta elevar al cuadrado.'], [b * b, 'Primero la mitad, después el cuadrado.'], [-((b / 2) ** 2), 'Un cuadrado es positivo.']].filter(e => e[0] !== (b / 2) ** 2),
            por: m(`${suma([1, xe(2)], [b, x])} + ${(b / 2) ** 2} = ${q2(-b / 2)}`)
          })
        },
        {
          tipo: 'num', ini: [4, 6], rnd: () => { let h, r; do { h = nz(-7, 7); r = azar(1, 10); } while (Math.abs(h) === r); return [h, r]; },
          make: (h, r) => ({
            q: `Al completar el cuadrado en ${m(`${suma([1, xe(2)], [2 * h, x])} = ${n(r * r - h * h)}`)} queda ${m(`${q2(-h)} = ${N}`)}. ¿Cuánto vale ${N}?`, r: r * r,
            pistas: [`¿Qué se sumó a los dos miembros?`, m(`${n(r * r - h * h)} + ${h * h}`)],
            err: [[r * r - h * h, 'Falta sumar también en el segundo miembro.'], [r * r - 2 * h * h, 'Se suma, no se resta.'], [r * r - h * h + Math.abs(h), `Se suma ${h * h}, que es el cuadrado de ${Math.abs(h)}.`]].filter(e => e[0] !== r * r),
            por: m(`${n(r * r - h * h)} + ${h * h} = ${r * r}`)
          })
        },
        {
          tipo: 'num', ini: [-5, 3], rnd: () => { let h, r; do { h = nz(-8, 8); r = azar(1, 9); } while (Math.abs(h) === r); return [h, r]; },
          make: (h, r) => ({
            q: `Resolvé completando el cuadrado: ${m(`${suma([1, xe(2)], [2 * h, x])} = ${n(r * r - h * h)}`)}. Escribí primero la menor.`, r: [-h - r, -h + r], rot: ROT,
            pistas: [`Sumá ${h * h} a los dos miembros.`, m(`${q2(-h)} = ${r * r}`)],
            err: [[[h - r, h + r], 'Revisá el signo al despejar.'], [[-h + r, -h - r], 'Son esas, pero primero va la menor.']],
            por: `${m(`${x}${mas(h)} = ${r}`)} o ${m(`${x}${mas(h)} = −${r}`)}.`
          })
        },
        {
          tipo: 'num', ini: [10, 32], rnd: () => { const h = nz(-7, 7); return [2 * h, h * h + nz(-9, 9)]; },
          make: (b, c) => ({
            q: `¿Cuál es el menor valor que toma ${m(poli(1, b, c))}?`, r: c - b * b / 4,
            pistas: ['Completá el cuadrado sin cambiar la expresión: sumá y restá lo mismo.', m(`${q2(-b / 2)} − ${b * b / 4}${mas(c)}`)],
            err: [[c, `Ese es el valor en 0. Completá el cuadrado.`], [-b / 2, 'Ahí se alcanza. Falta decir cuánto vale.'], [c + b * b / 4, `En una expresión se resta el ${b * b / 4} que se agregó.`]].filter(e => e[0] !== c - b * b / 4),
            por: `Es ${m(`${q2(-b / 2)}${mas(c - b * b / 4)}`)}, y el cuadrado vale 0 como mínimo.`
          })
        },
        {
          tipo: 'txt', q: `En ${m(`${xe(2)} + 20${x} = −100`)}, ¿cuántas soluciones hay? Contestá completando el cuadrado.`,
          modelo: 'La mitad de 20 es 10 y su cuadrado, 100. Sumando 100 queda (x + 10)² = 0. El paréntesis tiene que valer 0, así que hay una sola solución: −10.',
          mirar: ['Suma 100 en los dos miembros.', 'Concluye que hay una sola, −10.']
        }
      ]
    },
    {
      id: 'formula', t: 'La fórmula resolvente', sec: 'Sección 4', pag: '96 a 98', antes: ['completar'],
      meta: 'Resolver cualquier ecuación cuadrática con sus tres coeficientes.',
      esencial: [
        ['Escribimos la ecuación igualada a 0.', m(`${a_}${xe(2)} + ${b_}${x} + ${c_} = 0`)],
        [`Identificamos ${a_}, ${b_} y ${c_} con su signo.`, 'Si falta un término, ese coeficiente es 0.'],
        ['Reemplazamos en la fórmula.', m(`${x} = ${fr(`−${b_} ± ${raiz(`${b_}<sup>2</sup> − 4${a_}${c_}`)}`, `2${a_}`)}`)],
        ['El signo ± junta dos cuentas.', 'Una con + y otra con −.'],
        ['Los dos ceros están a la misma distancia del eje.', `${m(`−${fr(b_, `2${a_}`)}`)} es el eje; lo que se suma y se resta es esa distancia.`]
      ],
      ejemplo: {
        t: `Resolver 3${xe(2)} − 10${x} − 8 = 0`,
        pasos: [
          [`${a_} = 3, ${b_} = −10, ${c_} = −8`, 'Con su signo.'],
          ['(−10)<sup>2</sup> − 4 · 3 · (−8)', 'Lo que va debajo de la raíz.'],
          ['100 + 96 = 196', 'Su raíz es 14.'],
          [`${fr('10 + 14', 6)} = 4`, `El opuesto de −10 es 10. Con el signo +.`],
          [`${fr('10 − 14', 6)} = −${fr(2, 3)}`, 'Con el signo −.']
        ]
      },
      cuidado: `La raya de fracción va debajo de todo: se divide por ${m(`2${a_}`)} también el ${m(`−${b_}`)}.`,
      videos: [['eje-y-distancia', 'Leer la fórmula en el gráfico']],
      ej: [
        {
          tipo: 'op', ini: [2, -5, -3], rnd: () => { let a, b, c; do { a = nz(-5, 6); b = nz(-9, 9); c = nz(-9, 9); } while (a === b || b === c || a === c || a === 1); return [a, b, c]; },
          make: (a, b, c) => ({
            q: `Para resolver ${m(`${suma([a, xe(2)], [b, x])} = ${n(-c)}`)} con la fórmula, ¿cuánto valen ${m(`${a_}, ${b_} y ${c_}`)}?`, ok: 2, ops: [`${n(a)}, ${n(b)} y ${n(-c)}`, `${n(b)}, ${n(a)} y ${n(c)}`, `${n(a)}, ${n(b)} y ${n(c)}`],
            pistas: ['¿Está igualada a 0?', eq(a, b, c)],
            err: [[0, `Hay que pasar el ${n(-c)}: cambia de signo.`], [1, `${a_} es el que acompaña a ${xe(2)}.`]],
            por: eq(a, b, c)
          })
        },
        {
          tipo: 'num', ini: [1, 4, -45], rnd: () => { let r, s; do { r = azar(-9, 8); s = azar(-8, 9); } while (r >= s || !r || !s || r === -s); const a = elegir(1, 1, 2, 3); return [a, -a * (r + s), a * r * s]; },
          make: (a, b, c) => { const d = Math.sqrt(b * b - 4 * a * c), r = (-b - d) / 2 / a, s = (-b + d) / 2 / a; return {
            q: `Resolvé con la fórmula: ${eq(a, b, c)}. Escribí primero la menor.`, r: [r, s], rot: ROT,
            pistas: [`Debajo de la raíz va ${m(`${pot(b, 2)} − 4 · ${p(a)} · ${p(c)}`)}.`, `Da ${n(d * d)}, y su raíz es ${n(d)}.`],
            err: [[[-s, -r], `La fórmula empieza con el opuesto de ${b_}.`], [[s, r], 'Son esas, pero primero va la menor.']].concat(a > 1 ? [[[r * a, s * a], `Se divide por ${2 * a}, no por 2.`]] : []),
            por: `${m(FORM(n(-b), n(d), n(2 * a)))} da ${n(s)} y ${n(r)}.` }; }
        },
        {
          tipo: 'num', ini: [2, 1, 3], rnd: () => { const a = elegir(2, 3, 5); let q, s; do { q = nz(-7, 7); s = nz(-5, 5); } while (mcd(q, a) > 1 || q === s * a); return [a, q, s]; },
          make: (a, q, s) => { const b = -(a * s + q), c = q * s, d = Math.abs(a * s - q); return {
            q: `Una solución de ${eq(a, b, c)} es ${n(s)}. ¿Cuál es la otra? Podés escribir una fracción.`, r: F(q, a),
            pistas: [`Usá la fórmula: debajo de la raíz da ${n(d * d)}.`, `Las cuentas son ${m(FORM(n(-b), n(d), n(2 * a)))}.`],
            err: [[-q / a, 'Revisá el signo.'], [q, `Falta dividir por ${a}.`], [s, 'Esa es la que ya está.']],
            por: `Es ${m((q < 0 ? '−' : '') + fr(Math.abs(q), a))}.` }; }
        },
        {
          tipo: 'op', ini: [6, 2], rnd: () => { const h = azar(1, 6); let r; do r = azar(2, 13); while (Number.isInteger(Math.sqrt(r)) || r === 8 || r === 12); return [2 * h, h * h - r]; },
          make: (b, c) => { const r = b * b / 4 - c; return {
            q: `¿Cuáles son las soluciones de ${eq(1, b, c)}?`, ok: 0, ops: [`${m(`−${b / 2} + ${raiz(r)}`)} y ${m(`−${b / 2} − ${raiz(r)}`)}`, `${m(`${b / 2} + ${raiz(r)}`)} y ${m(`${b / 2} − ${raiz(r)}`)}`, 'No tiene, porque la raíz no es exacta'],
            pistas: [`Debajo de la raíz da ${4 * r}.`, `${m(`${raiz(4 * r)} = 2${raiz(r)}`)}`],
            err: [[1, `La fórmula empieza con el opuesto de ${b}.`], [2, `Que ${m(raiz(r))} no sea exacta no importa: es un número real.`]],
            por: m(`${fr(`−${b} ± 2${raiz(r)}`, 2)} = −${b / 2} ± ${raiz(r)}`) }; }
        },
        {
          tipo: 'txt', q: `Para ${m(`${xe(2)} − 9${x} = 0`)}, ¿usarías la fórmula? Explicá qué camino elegís.`,
          modelo: 'La fórmula sirve, con c = 0, pero es más corto sacar factor común: x(x − 9) = 0, y las soluciones son 0 y 9. Conviene mirar la ecuación antes de elegir.',
          mirar: ['Dice que la fórmula también sirve.', 'Muestra un camino más corto y encuentra 0 y 9.']
        }
      ]
    },
    {
      id: 'cuantas', t: 'Cuántas soluciones hay', sec: 'Sección 4', pag: '98 y 99', antes: ['formula'],
      meta: 'Saber cuántas soluciones tiene una ecuación sin resolverla.',
      esencial: [
        [`El discriminante es ${m(`${D_} = ${b_}<sup>2</sup> − 4${a_}${c_}`)}.`, 'Es el número que queda debajo de la raíz.'],
        ['Si es positivo, hay dos soluciones.', 'La parábola corta el eje en dos puntos.'],
        ['Si es 0, hay una.', 'La parábola toca el eje en el vértice.'],
        ['Si es negativo, no hay ninguna.', 'La parábola no toca el eje.']
      ],
      fig: () => { const W = 340, k = [[6, 24, 'Δ > 0', 'dos'], [122, 0, 'Δ = 0', 'una'], [238, -20, 'Δ < 0', 'ninguna']]; return svg(W, 138, k.map(([a, d, t, u]) => { const y0 = 72; let q = ''; for (let i = -28; i <= 28; i += 2) q += `${a + 48 + i},${(y0 + d - i * i / 12).toFixed(1)} `; return L(a, y0, a + 96, y0).replace('/>', ` ${PUNTA}/>`) + `<polyline class="nada gr" points="${q}"/>` + (d > 0 ? C(a + 48 - Math.sqrt(d * 12), y0, 4.2, 'n') + C(a + 48 + Math.sqrt(d * 12), y0, 4.2, 'n') : d === 0 ? C(a + 48, y0, 4.2, 'n') : '') + T(a + 48, 116, t.replace('<', '&lt;'), 'f') + T(a + 48, 133, u); }).join(''), 'Tres parábolas: una corta el eje en dos puntos, otra lo toca en uno y la tercera no lo toca'); },
      ejemplo: {
        t: `¿Para qué valores de ${k_} tiene dos soluciones ${xe(2)} − 10${x} + ${k_} = 0?`,
        pasos: [
          [`${D_} = (−10)<sup>2</sup> − 4 · 1 · ${k_}`, 'Escribimos el discriminante.'],
          [`100 − 4${k_} > 0`, 'Para que haya dos, tiene que ser positivo.'],
          [`−4${k_} > −100`, 'Restamos 100.'],
          [`${k_} &lt; 25`, 'Dividimos por −4 y damos vuelta el signo.']
        ],
        fin: 'Con 25 hay una sola, y con más de 25, ninguna.'
      },
      cuidado: 'Un discriminante negativo no es un error en la cuenta. Quiere decir que ningún número real cumple la ecuación.',
      videos: [['dos-cortes-uno-ninguno', 'Dos cortes, uno, ninguno']],
      ej: [
        {
          tipo: 'num', ini: [2, 7, -4], rnd: () => [nz(-4, 5), azar(-9, 9), nz(-6, 6)],
          make: (a, b, c) => ({
            q: `Calculá el discriminante de ${eq(a, b, c)}.`, r: b * b - 4 * a * c,
            pistas: [`Identificá ${a_}, ${b_} y ${c_}, con su signo.`, m(`${pot(b, 2)} − 4 · ${p(a)} · ${p(c)}`)],
            err: [[b * b + 4 * a * c, `Revisá los signos en ${m(`−4${a_}${c_}`)}.`], [2 * b - 4 * a * c, 'Elevar al cuadrado no es multiplicar por 2.'], [-b * b - 4 * a * c, `${b_} al cuadrado es positivo.`]].filter(e => e[0] !== b * b - 4 * a * c),
            por: m(`${b * b}${mas(-4 * a * c)} = ${n(b * b - 4 * a * c)}`)
          })
        },
        {
          tipo: 'op', ini: [3, 2, 5], rnd: () => { if (Math.random() < .3) { const h = nz(-5, 5); return [1, 2 * h, h * h]; } return [azar(1, 4), azar(-7, 7), nz(-6, 6)]; },
          make: (a, b, c) => { const d = b * b - 4 * a * c, k = d > 0 ? 0 : d === 0 ? 1 : 2; return {
            q: `¿Cuántas soluciones tiene ${eq(a, b, c)}?`, ok: k, ops: ['Dos', 'Una', 'Ninguna'],
            pistas: ['Calculá el discriminante.', m(`${pot(b, 2)} − 4 · ${a} · ${p(c)} = ${n(d)}`)],
            err: [0, 1, 2].filter(i => i !== k).map(i => [i, `El discriminante da ${n(d)}. ${['Para que haya dos, tiene que ser positivo.', 'Hay una sola cuando da 0.', 'No hay cuando da negativo.'][i]}`]),
            por: `${m(`${D_} = ${n(d)}`)}: ${['positivo', 'cero', 'negativo'][k]}.` }; }
        },
        {
          tipo: 'num', ini: [8], rnd: () => [2 * nz(-10, 10)],
          make: b => ({
            q: `¿Para qué valor de ${k_} tiene una sola solución ${m(`${suma([1, xe(2)], [b, x])} + ${k_} = 0`)}?`, r: b * b / 4,
            pistas: ['¿Cuánto tiene que valer el discriminante?', m(`${b * b} − 4${k_} = 0`)],
            err: [[b * b, 'Falta dividir por 4.'], [b / 2, `Es la mitad de ${n(b)}, pero al cuadrado.`], [0, `Con 0, ${m(suma([1, xe(2)], [b, x]))} tiene dos ceros.`]].filter(e => e[0] !== b * b / 4),
            por: m(`${b * b} ÷ 4 = ${b * b / 4}`)
          })
        },
        {
          tipo: 'op', ini: [4, 1, 1], rnd: () => { const w = azar(0, 2); return [azar(-2, 3), [1, 0, -1][w] * azar(1, 3), elegir(1, -1)]; },
          make: (h, k, a) => { const w = k === 0 ? 1 : a * k < 0 ? 0 : 2; return {
            q: '¿Qué se puede decir del discriminante de esta parábola?' + ejes({ ex: [-5, 6, 1], ey: [-5, 5, 1], alto: 190, curvas: [[t => a * (t - h) ** 2 + k]], rot: `Parábola que ${['corta el eje en dos puntos', 'toca el eje en un punto', 'no toca el eje'][w]}` }), ok: w, ops: ['Es positivo', 'Es 0', 'Es negativo'],
            pistas: ['¿Cuántas veces toca el eje horizontal?', 'Cada punto en el eje es una solución.'],
            err: [0, 1, 2].filter(i => i !== w).map(i => [i, ['Eso pasa si corta el eje en dos puntos.', 'Eso pasa si toca el eje solo en el vértice.', 'Eso pasa si no toca el eje.'][i]]),
            por: ['Corta el eje en dos puntos.', 'Toca el eje solo en el vértice.', 'No toca el eje.'][w] }; }
        },
        {
          tipo: 'txt', q: `Sin hacer cuentas, ¿por qué ${m(`5${xe(2)} + 3${x} − 7 = 0`)} tiene dos soluciones?`,
          modelo: 'Porque a es positivo y c es negativo. Entonces −4ac es positivo, y sumado a b², que nunca es negativo, da un discriminante positivo. También se ve en el gráfico: abre hacia arriba y pasa por (0; −7), que está debajo del eje.',
          mirar: ['Mira los signos de a y c, o el gráfico.', 'Concluye que el discriminante es positivo.']
        }
      ]
    },
    {
      id: 'problemas', t: 'Qué soluciones sirven', sec: 'Secciones 4.1 y 5', pag: '99, 101 y 102', antes: ['formula'],
      meta: 'Plantear la ecuación de un problema y quedarse con las soluciones que tienen sentido.',
      esencial: [
        ['Ponemos nombre a lo que buscamos.', 'Y escribimos qué valores puede tomar: es el dominio del problema.'],
        ['Escribimos la ecuación y la resolvemos.', 'Con el camino que convenga.'],
        ['Las soluciones son candidatas.', 'Sirven solo las que están en el dominio.'],
        ['Dos números con suma y producto dados.', `Son las soluciones de ${m(`${xe(2)} − ${S_}${x} + ${P_} = 0`)}, donde ${S_} es la suma y ${P_}, el producto.`]
      ],
      ejemplo: {
        t: 'Una alfombra rectangular tiene 3 m más de largo que de ancho y 40 m² de área. ¿Cuánto mide?',
        pasos: [
          [`${x} > 0`, 'El ancho. Tiene que ser positivo.'],
          [`${x}(${x} + 3) = 40`, 'Ancho por largo.'],
          [`${xe(2)} + 3${x} − 40 = 0`, 'Pasamos todo a un miembro.'],
          [`${fr('−3 ± 13', 2)}`, `Debajo de la raíz da 9 + 160 = 169.`],
          ['5 y −8', 'Las candidatas.'],
          ['5 m por 8 m', '−8 no puede ser un ancho.']
        ]
      },
      cuidado: 'Una solución positiva también puede no servir. Mirá todas las medidas del problema, no solo la letra.',
      videos: [['suma-y-producto', 'Suman 14 y multiplicados dan 33']],
      ej: [
        {
          tipo: 'num', ini: [6, 4], rnd: () => [azar(3, 14), azar(1, 9)],
          make: (a, d) => ({
            q: `Un patio rectangular tiene ${d} m más de largo que de ancho y ${a * (a + d)} m² de área. ¿Cuánto mide el ancho, en metros?`, r: a,
            pistas: [`Si el ancho es ${x}, el largo es ${m(`${x} + ${d}`)}.`, eq(1, d, -a * (a + d))],
            err: [[a + d, 'Ese es el largo.'], [-a - d, 'Es solución de la ecuación, pero no puede ser una medida.']],
            por: `La ecuación da ${a} y −${a + d}. Sirve ${a}.`
          })
        },
        {
          tipo: 'num', ini: [9, 4], rnd: () => { let u, v; do { u = azar(-6, 14); v = azar(-6, 14); } while (u < v || !u || !v); return [u, v]; },
          make: (u, v) => ({
            q: `Dos números suman ${n(u + v)} y multiplicados dan ${n(u * v)}. ¿Cuáles son? Primero el menor.`, r: [v, u], rot: ROT,
            pistas: [`Son las soluciones de una ecuación con la suma y el producto.`, eq(1, -u - v, u * v)],
            err: [[[-u, -v], 'La suma va con el signo cambiado en la ecuación.'], [[u, v], 'Son esos, pero primero va el menor.']].filter(e => String(e[0]) !== String([v, u])),
            por: `${m(`${p(v)} + ${p(u)} = ${n(u + v)}`)} y ${m(`${p(v)} · ${p(u)} = ${n(u * v)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [3], rnd: () => [azar(2, 7)],
          make: t => ({
            q: `Desde una terraza se lanza una pelota. Su altura en metros es ${m(`−5${xe(2)} + ${5 * (t - 1)}${x} + ${5 * t}`)}, con ${x} en segundos. ¿Cuándo llega al piso?`, r: t,
            pistas: ['En el piso, la altura es 0.', `Dividí por −5: ${eq(1, 1 - t, -t)}.`],
            err: [[-1, 'Es solución de la ecuación, pero el tiempo empieza en 0.'], [5 * t, 'Esa es la altura de la terraza.']],
            por: `La ecuación da ${t} y −1. El tiempo no puede ser negativo.`
          })
        },
        {
          tipo: 'op', ini: [14, 2], rnd: () => [2 * azar(6, 12), azar(1, 2)],
          make: (l, w) => ({
            q: `A una cartulina cuadrada de ${l} cm se le corta un cuadradito de lado ${x} en cada esquina. La ecuación da ${w} y ${l - w}. ¿Cuál sirve?`, ok: 1, ops: ['Las dos, porque son positivas', `Solo ${w}`, `Solo ${l - w}`],
            pistas: ['En cada lado se cortan dos cuadraditos.', `¿Cuánto queda de los ${l} cm si se corta dos veces ${l - w}?`],
            err: [[0, `Con ${l - w} habría que cortar ${2 * (l - w)} cm de un lado de ${l}.`], [2, `Con ${l - w} habría que cortar ${2 * (l - w)} cm de un lado de ${l}.`]],
            por: `Dos cortes tienen que entrar en ${l} cm: ${x} es menor que ${l / 2}.`
          })
        },
        {
          tipo: 'txt', q: 'Se buscan dos números enteros seguidos cuyo producto sea 72. La ecuación x(x + 1) = 72 da 8 y −9. ¿Cuántas respuestas tiene el problema?',
          modelo: 'Dos: 8 y 9, o −9 y −8. Las dos soluciones son enteras y el problema no pide que sean positivos. En los dos casos el producto es 72.',
          mirar: ['Da los dos pares.', 'Explica que nada en el problema descarta los negativos.']
        }
      ]
    },
    {
      id: 'corte', t: 'Recta y parábola', sec: 'Sección 5.1', pag: '102', antes: ['cuantas'],
      meta: 'Encontrar los puntos donde se cortan una recta y una parábola, y saber cuántos hay.',
      esencial: [
        ['En un punto de corte, las dos salidas son iguales.', 'Por eso igualamos las dos fórmulas.'],
        ['Queda una ecuación cuadrática.', 'Pasamos todo a un miembro y la resolvemos.'],
        [`Cada solución es la ${x} de un punto.`, 'La otra coordenada se calcula en la recta, que es más corta.'],
        ['El discriminante dice cuántos puntos hay.', 'Positivo: dos. Cero: uno. Negativo: ninguno.']
      ],
      fig: () => ejes({ ex: [-3, 5, 1], ey: [-4, 12, 2], alto: 250, curvas: [[t => t * t + 1], [t => 2 * t + 4, undefined, undefined, ''], [t => 2 * t, undefined, undefined, ''], [t => 2 * t - 3, undefined, undefined, '']], puntos: [[3, 10, ''], [-1, 2, ''], [1, 2, '']], fondo: (X, Y) => T(X(3.75), Y(10.6), 'dos', 'f izq') + T(X(4.1), Y(7), 'uno', 'f izq') + T(X(3.75), Y(2.8), 'ninguno', 'f izq'), rot: 'La parábola y = x² + 1 y tres rectas paralelas: y = 2x + 4 la corta en dos puntos, y = 2x la toca en uno e y = 2x − 3 no la corta' }),
      ejemplo: {
        t: `¿Dónde se cortan ${m(`${y_} = ${xe(2)} − 2${x}`)} e ${m(`${y_} = ${x} + 4`)}?`,
        pasos: [
          [`${xe(2)} − 2${x} = ${x} + 4`, 'La misma salida para la misma entrada.'],
          [`${xe(2)} − 3${x} − 4 = 0`, 'Pasamos todo a un miembro.'],
          ['9 + 16 = 25', 'El discriminante es positivo: hay dos puntos.'],
          [`${x} = 4 o ${x} = −1`, 'Fórmula resolvente.'],
          ['4 + 4 = 8 y −1 + 4 = 3', 'Las salidas, en la recta.'],
          ['(4; 8) y (−1; 3)', 'Los puntos de corte.']
        ],
        fin: 'Control en la parábola: 16 − 8 = 8 y 1 + 2 = 3.'
      },
      cuidado: `La respuesta son puntos. 4 y −1 no son un punto: son la ${x} de dos puntos distintos.`,
      videos: [['recta-y-parabola', 'La recta que baja']],
      ej: [
        {
          tipo: 'num', ini: [-2, 5, 1, 3], rnd: () => { let u, v; do { u = azar(-6, 6); v = azar(-5, 8); } while (u >= v); return [u, v, nz(-4, 5), nz(-6, 7)]; },
          make: (u, v, a, k) => { const b = a - u - v, c = k + u * v; return {
            q: `¿Para qué valores de ${x} se cortan ${m(`${y_} = ${poli(1, b, c)}`)} e ${m(`${y_} = ${recta1(a, k)}`)}? Escribí primero el menor.`, r: [u, v], rot: ROT,
            pistas: ['En un punto de corte, las dos salidas son iguales.', eq(1, -u - v, u * v)],
            err: [[[-v, -u], 'Revisá los signos al resolver.'], [[v, u], 'Son esos, pero primero va el menor.']].filter(e => String(e[0]) !== String([u, v])),
            por: `Igualando queda ${eq(1, -u - v, u * v)}.` }; }
        },
        {
          tipo: 'num', ini: [3, 2, -5], rnd: () => [nz(-4, 6), nz(-4, 5), nz(-7, 8)],
          make: (u, a, k) => ({
            q: `Una parábola corta a la recta ${m(`${y_} = ${recta1(a, k)}`)} en un punto con ${m(`${x} = ${n(u)}`)}. ¿Cuál es la ${y_} de ese punto?`, r: a * u + k,
            pistas: ['El punto está en las dos. ¿De cuál tenés la fórmula?', m(`${n(a)} · ${p(u)}${mas(k)}`)],
            err: [[k, `Esa es la salida en 0.`], [0, `${y_} sería 0 si cortara al eje horizontal. Reemplazá en la recta.`], [a * u, `Falta ${k > 0 ? 'sumar' : 'restar'} ${Math.abs(k)}.`]].filter(e => e[0] !== a * u + k),
            por: `El punto es ${m(par(u, a * u + k))}.`
          })
        },
        {
          tipo: 'op', ini: [1, 2, 3, 2], rnd: () => [nz(-4, 4), nz(-3, 4), nz(-5, 6), azar(0, 2)],
          make: (h, a, k, w) => { const d = [4, 0, -3][w], b = a - 2 * h, c = k + h * h - d; return {
            q: `¿En cuántos puntos se cortan ${m(`${y_} = ${poli(1, b, c)}`)} e ${m(`${y_} = ${recta1(a, k)}`)}?`, ok: w, ops: ['En dos', 'En uno', 'En ninguno'],
            pistas: ['Igualá y pasá todo a un miembro.', `Queda ${eq(1, -2 * h, h * h - d)}. Mirá su discriminante.`],
            err: [[0, `El discriminante da ${4 * d === 0 ? 0 : n(4 * d)}, no un número positivo.`], [1, `Sería uno si el discriminante fuera 0, y da ${n(4 * d)}.`], [2, `El discriminante da ${n(4 * d)}: no es negativo.`]].filter(e => e[0] !== w),
            por: `El discriminante es ${m(`${4 * h * h}${mas(-4 * (h * h - d)) === ' + 0' ? '' : mas(-4 * (h * h - d))} = ${n(4 * d)}`)}.` }; }
        },
        {
          tipo: 'num', ini: [3, 2], rnd: () => [elegir(-5, -4, -3, -2, 2, 3, 4, 5), azar(1, 8)],
          make: (h, c) => ({
            q: `¿Cuánto tiene que valer ${N} para que ${m(`${y_} = ${coef(2 * h, x)} + ${N}`)} y ${m(`${y_} = ${xe(2)} + ${c}`)} tengan un solo punto en común?`, r: c - h * h,
            pistas: ['¿Cuánto vale el discriminante cuando hay un solo punto?', `De ${m(`${xe(2)}${mas(-2 * h)}${x} + ${c} − ${N} = 0`)} sale ${m(`${4 * h * h} − 4(${c} − ${N}) = 0`)}.`],
            err: [[h * h - c, 'Revisá el signo al despejar.'], [c + h * h, `Tiene que quedar ${m(`${c} − ${N} = ${h * h}`)}.`], [h * h, `Ese es el valor de ${m(`${c} − ${N}`)}. Falta despejar ${N}.`]].filter(e => e[0] !== c - h * h),
            por: `${m(`${c} − ${N} = ${h * h}`)}. Se tocan en ${m(par(h, h * h + c))}.`
          })
        },
        {
          tipo: 'num', ini: [2, 9, 3], rnd: () => { const u = azar(1, 5); return [u, u + azar(3, 8), azar(1, 5)]; },
          make: (u, v, g) => ({
            q: `Un puesto vende ${x} remeras por día. En miles de pesos, cobra ${m(`${y_} = −${xe(2)} + ${u + v + g}${x}`)} y gasta ${m(`${y_} = ${coef(g, x)} + ${u * v}`)}. ¿Con qué cantidades no gana ni pierde? Escribí primero la menor.`, r: [u, v], rot: ROT,
            pistas: ['No gana ni pierde cuando cobra lo mismo que gasta.', eq(1, -u - v, u * v)],
            err: [[[v, u], 'Son esas, pero primero va la menor.'], [[-v, -u], 'Revisá los signos: una cantidad de remeras no es negativa.'], [[0, u + v + g], 'Ahí cobra 0, pero el gasto no es 0.']],
            por: `Con ${u} cobra y gasta ${m('$' + n((g * u + u * v) * 1000))}. Con ${v}, ${m('$' + n((g * v + u * v) * 1000))}.`
          })
        },
        {
          tipo: 'txt', q: `Alguien iguala ${m(`${y_} = ${xe(2)}`)} e ${m(`${y_} = 4${x} − 3`)}, obtiene 1 y 3, y contesta: "se cortan en (1; 3)". ¿Qué confundió? ¿Cuál es la respuesta?`,
          modelo: 'Juntó dos valores de x como si fueran un punto. Cada uno es la x de un punto distinto, y la y se calcula en la recta: 4 · 1 − 3 = 1 y 4 · 3 − 3 = 9. Se cortan en (1; 1) y en (3; 9).',
          mirar: ['Dice que 1 y 3 son valores de x.', 'Da los dos puntos: (1; 1) y (3; 9).']
        }
      ]
    },
    conMat({
      id: 'soluciones', t: 'Factorizar con las soluciones', sec: 'Sección 4.2', pag: '100', antes: ['cuantas'],
      meta: 'Escribir {ax^2 + bx + c} como producto, también cuando {a} no es 1.',
      esencial: [
        ['Las soluciones dan los factores.', 'Si son {x_1} y {x_2}: {ax^2 + bx + c = a(x − x_1)(x − x_2)}.'],
        ['El coeficiente {a} queda adelante.', 'Sin él, el término en {x^2} no coincide.'],
        ['La suma de las soluciones es {−[b/a]} y el producto, {[c/a]}.', 'Sirven para controlar sin desarrollar todo.'],
        ['Si hay una sola solución, el factor va al cuadrado.', ''],
        ['Si no hay soluciones reales, no se puede factorizar.', 'Cada factor de grado 1 daría una solución.']
      ],
      ejemplo: {
        t: 'Factorizar {2x^2 + 5x − 3}',
        pasos: [
          ['{Δ = 25 + 24 = 49}', 'Es positivo: hay dos soluciones.'],
          ['{[−5 + 7/4] = [1/2]} y {[−5 − 7/4] = −3}', 'La fórmula resolvente.'],
          ['{2(x − [1/2])(x + 3)}', 'El 2 adelante, y cada solución con el signo cambiado.'],
          ['{[1/2] · (−3) = −[3/2]}', 'Controlamos: el producto es {[c/a]}.']
        ]
      },
      cuidado: '{(x − [1/2])(x + 3)} tiene las mismas soluciones, pero al desarrollar empieza con {x^2}. Falta el 2.',
      videos: [['el-numero-de-adelante', 'El número que queda adelante']],
      ej: [
        {
          tipo: 'op', ini: [3, 2, -5], rnd: () => { let l; do l = [elegir(2, 3, 4, 5, -2), nz(-6, 6), nz(-6, 6)]; while (l[1] === l[2] || l[1] === -l[2]); return l; },
          make: (a, r, s) => ({
            q: `Una ecuación {ax^2 + bx + c = 0} tiene {a = ${n(a)}} y soluciones ${n(r)} y ${n(s)}. ¿Cómo se factoriza el primer miembro?`, ok: 2, ops: [`{(x${mas(-r)})(x${mas(-s)})}`, `{${n(a)}(x${mas(r)})(x${mas(s)})}`, `{${n(a)}(x${mas(-r)})(x${mas(-s)})}`],
            pistas: ['¿Con qué empieza al desarrollar?', `Con {x = ${n(r)}}, el factor tiene que dar 0.`],
            err: [[0, `Al desarrollar empieza con {x^2}, no con {${n(a)}x^2}.`], [1, `Con ${n(r)} no da 0: el signo se cambia.`]],
            por: `Con ${n(r)} y con ${n(s)} da 0, y empieza con {${n(a)}x^2}.`
          })
        },
        {
          tipo: 'num', ini: [2, -6, -20], rnd: () => { const a = azar(2, 5); return [a, a * nz(-8, 8), -a * azar(2, 15)]; },
          make: (a, b, c) => ({
            q: `Sin resolver, ¿cuánto dan la suma y el producto de las soluciones de {${poli(a, b, c)} = 0}?`, r: [-b / a, c / a], rot: ['Suma', 'Producto'],
            pistas: ['La suma es {−[b/a]} y el producto, {[c/a]}.', `{−[${n(b)}/${a}]} y {[${n(c)}/${a}]}`],
            err: [[[b / a, c / a], 'La suma lleva el signo cambiado.'], [[-b, c], `Falta dividir por ${a}.`], [[c / a, -b / a], 'Están al revés.']].filter(z => z[0].join() !== [-b / a, c / a].join()),
            por: `Suma ${n(-b / a)} y producto ${n(c / a)}.`
          })
        },
        {
          tipo: 'num', ini: [2, 4, -1], rnd: () => { let l; do l = [azar(2, 4), nz(-5, 5), nz(-5, 5)]; while (l[1] === l[2]); return l; },
          make: (a, r, s) => ({
            q: `Una solución de {${poli(a, -a * (r + s), a * r * s)} = 0} es ${n(r)}. ¿Cuál es la otra?`, r: s,
            pistas: ['¿Cuánto da el producto de las dos?', `{[${n(a * r * s)}/${a}] = ${n(r * s)}}: ¿por qué número hay que multiplicar a ${n(r)}?`],
            err: errs(s, [-s, 'Revisá el signo.'], [a * s, `Falta dividir por ${a}.`], [-r, 'El opuesto es solución solo si no hay término en {x}.']),
            por: `{${p(r)} · ${p(s)} = ${n(r * s)}}`
          })
        },
        {
          tipo: 'op', ini: [2, 3, 4], rnd: () => { if (Math.random() < .3) return elegir([1, 14, 49], [4, 12, 9], [9, -6, 1], [1, -16, 64]); return [azar(1, 4), azar(-7, 7), nz(-6, 6)]; },
          make: (a, b, c) => { const d = b * b - 4 * a * c, k = d > 0 ? 0 : d === 0 ? 1 : 2; return {
            q: `¿Se puede escribir {${poli(a, b, c)}} como producto de factores de grado 1?`, ok: k, ops: ['Sí, con dos factores distintos', 'Sí, con un factor al cuadrado', 'No'],
            pistas: ['Cada factor de grado 1 da una solución. ¿Cuántas hay?', `{Δ = ${b * b}${mas(-4 * a * c)}}`],
            err: [0, 1, 2].filter(i => i !== k).map(i => [i, `El discriminante da ${n(d)}: ${['hay dos soluciones', 'hay una sola solución', 'no hay soluciones reales'][k]}.`]),
            por: `{Δ = ${n(d)}}: ${['hay dos soluciones', 'hay una sola', 'no hay ninguna'][k]}.` }; }
        },
        {
          tipo: 'txt', q: 'Las soluciones de {4x^2 − 8x − 12 = 0} son 3 y −1. Alguien escribe {4x^2 − 8x − 12 = (x − 3)(x + 1)}. ¿Qué falta y cómo lo controlás?',
          modelo: 'Falta el 4 adelante: 4(x − 3)(x + 1). Al desarrollar (x − 3)(x + 1) queda x² − 2x − 3, que es la cuarta parte. También se ve con x = 0: el primer miembro da −12 y el producto, −3.',
          mirar: ['Pone el 4 como factor.', 'Controla desarrollando o con un número.']
        }
      ]
    }),
    conMat({
      id: 'inecuaciones', t: 'Inecuaciones cuadráticas', sec: 'Sección 5.2', pag: '103', antes: ['soluciones'],
      meta: 'Encontrar los tramos donde una parábola está arriba o abajo del eje.',
      esencial: [
        ['El signo solo cambia en un cero.', 'Por eso alcanza con los ceros y hacia dónde abre.'],
        ['Menor que 0 es debajo del eje. Mayor que 0, arriba.', ''],
        ['Si abre hacia arriba, es negativa entre los ceros.', 'Y positiva a los costados: son dos tramos.'],
        ['Si abre hacia abajo, es al revés.', ''],
        ['Con ≤ o ≥, los ceros también son solución.', 'Los intervalos llevan corchete en los ceros.']
      ],
      fig: () => ejes({ ex: [-4, 8, 1], ey: [-18, 18, 6], alto: 200, curvas: [[t => t * t - 4 * t - 12]], puntos: [[-2, 0, '−2', -9, -9, 1], [6, 0, '6', 9, -9, 1]], rot: 'Parábola que abre hacia arriba y corta el eje en −2 y en 6. Está debajo del eje entre esos dos números' }),
      ejemplo: {
        t: 'Resolver {x^2 − 4x − 12 > 0}',
        pasos: [
          ['{(x + 2)(x − 6) = 0}', 'Los ceros son −2 y 6.'],
          ['{a = 1}', 'Es positivo: abre hacia arriba.'],
          ['Arriba del eje', 'Mayor que 0. Eso pasa a los costados de los ceros.'],
          ['(−∞; −2) ∪ (6; +∞)', 'Dos tramos. Los ceros no entran, porque ahí da 0.']
        ],
        fin: 'Controlamos con 0, que está en el medio: da −12, y no es mayor que 0.'
      },
      cuidado: 'Un cuadrado mayor que un número tiene dos tramos. {x^2 > 49} vale en {x > 7} y también en {x < −7}.',
      videos: [['a-los-costados', 'Dos tramos, no uno']],
      ej: [
        {
          tipo: 'num', ini: [-2, 7], rnd: () => { let r, s; do { r = azar(-7, 5); s = r + azar(2, 9); } while (!r || r === -3 && s === 5 || !s || r === -s || r === -1 && s === 3 || r === 1 && s === 4 || r === -4 && s === 2); return [r, s]; },
          make: (r, s) => ({
            q: `La solución de {${poli(1, -(r + s), r * s)} < 0} es un intervalo. ¿Cuáles son sus extremos?`, r: [r, s], rot: ['Desde', 'Hasta'],
            pistas: ['Buscá los ceros.', `Dos números que suman ${n(r + s)} y multiplican ${n(r * s)}.`],
            err: [[[-s, -r], 'Los signos están cambiados: reemplazalos en la expresión.'], [[s, r], 'Son esos. Primero va el menor.']],
            por: `Los ceros son ${n(r)} y ${n(s)}, y la parábola abre hacia arriba: es negativa entre ellos.`
          })
        },
        {
          tipo: 'op', ini: [-2, 7, 1, 1], rnd: () => { const r = azar(-6, 3); return [r, r + azar(2, 8), elegir(1, -1), elegir(1, -1)]; },
          make: (r, s, a, g) => { const med = a * g < 0; return {
            q: `Una parábola abre hacia ${a > 0 ? 'arriba' : 'abajo'} y sus ceros son ${n(r)} y ${n(s)}. ¿Dónde es ${g > 0 ? 'mayor' : 'menor'} que 0?`, ok: med ? 0 : 1, ops: [`En (${n(r)}; ${n(s)})`, `En (−∞; ${n(r)}) y en (${n(s)}; +∞)`, `Solo en (${n(s)}; +∞)`],
            pistas: ['Dibujala con los ceros marcados.', `¿Qué parte queda ${g > 0 ? 'arriba' : 'debajo'} del eje?`],
            err: [[med ? 1 : 0, `Ahí está ${g > 0 ? 'debajo' : 'arriba'} del eje.`], [2, med ? `Ahí está ${g > 0 ? 'debajo' : 'arriba'} del eje.` : 'Falta el otro costado.']],
            por: `Queda ${g > 0 ? 'arriba' : 'debajo'} del eje ${med ? 'entre los ceros' : 'a los costados'}.` }; }
        },
        {
          tipo: 'num', ini: [-1, 4], rnd: () => { let r, s; do { r = azar(-6, 3); s = r + azar(3, 8); } while (!r || !s || r === -4 && s === 2 || r === 1 && s === 4); return [r, s]; },
          make: (r, s) => ({
            q: `¿Cuántos números enteros cumplen {(x${mas(-r)})(x${mas(-s)}) ≤ 0}?`, r: s - r + 1,
            pistas: ['¿Los ceros cumplen la condición?', `Contá los enteros desde ${n(r)} hasta ${n(s)}.`],
            err: errs(s - r + 1, [s - r - 1, 'Con ≤, los ceros también cumplen.'], [s - r, 'Falta contar uno de los extremos.']),
            por: `Van de ${n(r)} a ${n(s)}, con los dos incluidos.`
          })
        },
        {
          tipo: 'op', ini: [0, 6], rnd: () => [azar(0, 3), azar(2, 12)],
          make: (w, k) => { const ok = [0, 2, 2, 0][w]; return {
            q: `¿Qué números cumplen {${[`x^2 + ${k} > 0`, `x^2 + ${k} < 0`, `−x^2 − ${k} > 0`, `−x^2 − ${k} < 0`][w]}}?`, ok, ops: ['Todos', `Los que están entre −${k} y ${k}`, 'Ninguno'],
            pistas: ['¿Tiene ceros?', `Sin ceros, toda la parábola queda de un mismo lado del eje. Probá con {x = 0}.`],
            err: [[2 - ok, 'Probá con {x = 0} y mirá el signo.'], [1, 'No hay ceros: el signo no cambia nunca.']],
            por: `La parábola queda toda ${w < 2 ? 'arriba' : 'debajo'} del eje.` }; }
        },
        {
          tipo: 'txt', q: 'Para resolver {x^2 < 5x}, alguien divide por {x} y escribe {x < 5}. Probá con {x = −1}. ¿Cómo lo resolvés?',
          modelo: 'Con −1 da 1 < −5, que es falso: −1 no es solución. No se puede dividir por x sin conocer su signo. Se pasa todo: x² − 5x < 0. Los ceros son 0 y 5, la parábola abre hacia arriba, y la solución es (0; 5).',
          mirar: ['Muestra que −1 no cumple.', 'Pasa todo a un miembro y usa los ceros.']
        }
      ]
    })
  ],

  diag: [
    { t: 'cuadrado', q: `¿Qué soluciones tiene ${m(`${xe(2)} = 36`)}?`, ok: 2, ops: ['Solo 6', '18 y −18', '6 y −6'], err: { 0: '−6 al cuadrado también es 36.', 1: 'Se busca la raíz, no la mitad.' } },
    { t: 'cuadrado', q: `¿Cuántas soluciones tiene ${m(`${xe(2)} + 9 = 0`)}?`, ok: 0, ops: ['Ninguna', 'Una', 'Dos'], err: { 1: `Haría falta ${m(`${xe(2)} = −9`)}, y un cuadrado no es negativo.`, 2: `Haría falta ${m(`${xe(2)} = −9`)}, y un cuadrado no es negativo.` } },
    { t: 'cero', q: `¿Qué soluciones tiene ${m(`${xe(2)} = 6${x}`)}?`, ok: 1, ops: ['Solo 6', '0 y 6', '6 y −6'], err: { 0: 'Al dividir por x se pierde el 0.', 2: 'Con −6 queda 36 = −36.' } },
    { t: 'cero', q: `¿Qué soluciones tiene ${eq(1, -7, 10)}?`, ok: 0, ops: ['2 y 5', '−2 y −5', '−7 y 10'], err: { 1: 'Esos son los números de los paréntesis. Las soluciones son sus opuestos.', 2: 'Esos son los coeficientes.' } },
    { t: 'completar', q: `¿Qué hay que sumarle a ${m(`${xe(2)} + 16${x}`)} para tener un cuadrado?`, ok: 1, ops: ['8', '64', '256'], err: { 0: 'Falta elevar al cuadrado.', 2: 'Primero la mitad, después el cuadrado.' } },
    { t: 'completar', q: `${m(`${xe(2)} − 2${x} = 24`)} es lo mismo que...`, ok: 2, ops: [m(`(${x} − 1)<sup>2</sup> = 24`), m(`(${x} − 2)<sup>2</sup> = 28`), m(`(${x} − 1)<sup>2</sup> = 25`)], err: { 0: 'Falta sumar 1 en el segundo miembro.', 1: 'Va la mitad de 2.' } },
    { t: 'formula', q: `En ${m(`2${xe(2)} − ${x} = 5`)}, ¿cuánto vale ${c_}?`, ok: 0, ops: ['−5', '5', '−1'], err: { 1: 'Primero hay que igualar a 0.', 2: `Ese es ${b_}.` } },
    { t: 'formula', q: `¿Qué soluciones da ${m(fr('6 ± 4', 2))}?`, ok: 2, ops: ['Solo 5', '8 y 4', '5 y 1'], err: { 0: 'Falta la cuenta con el signo menos.', 1: 'La raya divide a todo: también al 6.' } },
    { t: 'cuantas', q: `El discriminante de una ecuación es −3. ¿Cuántas soluciones tiene?`, ok: 1, ops: ['Dos', 'Ninguna', 'Una, negativa'], err: { 0: 'Con discriminante negativo no hay raíz real.', 2: 'El discriminante no es la solución.' } },
    { t: 'cuantas', q: `¿Cuál es el discriminante de ${eq(1, 5, 2)}?`, ok: 0, ops: ['17', '33', '2'], err: { 1: 'Se resta 4 · 1 · 2.', 2: '5 al cuadrado es 25, no 10.' } },
    { t: 'problemas', q: 'El lado de un cuadrado sale de una ecuación con soluciones −7 y 4. ¿Cuánto mide?', ok: 1, ops: ['7 o 4', '4', 'Falta un dato'], err: { 0: '−7 no se puede cambiar por 7: 7 no es solución.', 2: '−7 no puede ser una medida, así que queda una sola.' } },
    { t: 'problemas', q: 'Dos números suman 3 y multiplicados dan −10. ¿De qué ecuación son soluciones?', ok: 2, ops: [eq(1, 3, -10), eq(1, -3, 10), eq(1, -3, -10)], err: { 0: 'La suma va con el signo cambiado.', 1: 'El producto va con su signo.' } },
    { t: 'corte', q: `¿Cómo se busca dónde se cortan ${m(`${y_} = ${xe(2)} + 1`)} e ${m(`${y_} = 3${x} − 1`)}?`, ok: 0, ops: [`Con ${m(`${xe(2)} + 1 = 3${x} − 1`)}`, `Con ${m(`${xe(2)} + 1 = 0`)}`, `Con ${m(`${xe(2)} + 3${x} = 0`)}`], err: { 1: 'Eso busca los ceros de la parábola.', 2: 'Las salidas se igualan, no se suman.' } },
    { t: 'corte', q: 'Al igualar una parábola y una recta queda una ecuación con discriminante 0. ¿Cuántos puntos tienen en común?', ok: 1, ops: ['Ninguno', 'Uno', 'Dos'], err: { 0: 'Ninguno sería con discriminante negativo.', 2: 'Dos sería con discriminante positivo.' } },
    ...conMat([
    { t: 'soluciones', q: 'Las soluciones de {3x^2 − 3x − 18 = 0} son 3 y −2. ¿Cómo se factoriza {3x^2 − 3x − 18}?', ok: 1, ops: ['{(x − 3)(x + 2)}', '{3(x − 3)(x + 2)}', '{3(x + 3)(x − 2)}'], err: { 0: 'Al desarrollar empieza con {x^2}, no con {3x^2}.', 2: 'Con 3 no da 0: los signos están cambiados.' } },
    { t: 'soluciones', q: '¿Por qué {x^2 + 16} no se puede escribir como producto de dos factores de grado 1?', ok: 0, ops: ['Porque no tiene soluciones reales', 'Porque le falta el término en {x}', 'Porque 16 es un cuadrado'], err: { 1: '{x^2 − 16} tampoco lo tiene, y se factoriza.', 2: '{x^2 − 16} también lleva un 16, y se factoriza.' } },
    { t: 'inecuaciones', q: '{x^2 − 81 < 0}: ¿qué números cumplen?', ok: 2, ops: ['{x < 9}', '{x < −9} o {x > 9}', 'Los que están entre −9 y 9'], err: { 0: 'Con −10 da 19, que no es menor que 0.', 1: 'Esos dan más que 0.' } },
    { t: 'inecuaciones', q: '{(x − 1)(x − 8) > 0}: ¿cuál de estos números cumple?', ok: 1, ops: ['5', '−3', '8'], err: { 0: 'Está entre los ceros: un factor es positivo y el otro, negativo.', 2: 'Con 8 da 0, que no es mayor que 0.' } }
    ])
  ],

  examen: [
    { temas: ['cuadrado', 'cero'], q: ['Resolvé cada ecuación con el camino más corto.', [m(`(${x} + 4)<sup>2</sup> = 81`), m(`5${xe(2)} = 35${x}`), m(`2${xe(2)} + 18 = 0`)]],
      res: [`<b>a)</b> ${m(`${x} + 4 = 9`)} o ${m(`${x} + 4 = −9`)}: 5 y −13.`, `<b>b)</b> ${m(`5${x}(${x} − 7) = 0`)}: 0 y 7.`, `<b>c)</b> ${m(`${xe(2)} = −9`)}. No tiene.`],
      si: 'En b conserva la solución 0.', no: 'En a, contestar solo 5.' },
    { temas: ['completar'], q: [`Resolvé ${m(`${xe(2)} − 12${x} = 13`)} completando el cuadrado.`, ['¿Qué se suma a los dos miembros?', 'Escribí el cuadrado y resolvé.']],
      res: ['<b>a)</b> 36, el cuadrado de 6.', `<b>b)</b> ${m(`(${x} − 6)<sup>2</sup> = 49`)}. ${m(`${x} − 6 = 7`)} o ${m(`${x} − 6 = −7`)}: 13 y −1.`],
      si: 'Suma 36 en los dos miembros.', no: `Escribir ${m(`(${x} − 12)<sup>2</sup>`)}.` },
    { temas: ['formula'], q: ['Resolvé con la fórmula.', [eq(2, 9, -5), eq(1, -8, 11)]],
      res: [`<b>a)</b> ${m('81 + 40 = 121')}. ${m(fr('−9 ± 11', 4))}: ${m(fr(1, 2))} y −5.`, `<b>b)</b> ${m('64 − 44 = 20')}, y ${m(`${raiz(20)} = 2${raiz(5)}`)}. Son ${m(`4 + ${raiz(5)}`)} y ${m(`4 − ${raiz(5)}`)}.`],
      si: 'En b deja la raíz, sin redondear.', no: 'Dividir por 2 solo una parte.' },
    { temas: ['cuantas'], q: [`Mirá ${m(`3${xe(2)} − 6${x} + ${k_} = 0`)}.`, [`¿Para qué valor de ${k_} tiene una sola solución?`, `¿Y para cuáles no tiene ninguna?`, 'Con ese valor de a), ¿cuál es la solución?']],
      res: [`<b>a)</b> ${m(`36 − 12${k_} = 0`)}: ${m(`${k_} = 3`)}.`, `<b>b)</b> ${m(`36 − 12${k_} &lt; 0`)}: ${m(`${k_} > 3`)}.`, `<b>c)</b> ${m(`${x} = ${fr(6, 6)} = 1`)}.`],
      si: 'Da vuelta el signo al dividir por −12.', no: `En b, contestar ${m(`${k_} &lt; 3`)}.` },
    { temas: ['problemas', 'formula'], q: ['Alrededor de una pileta de 6 m por 4 m se pone un borde de ancho uniforme. La pileta con el borde ocupa 48 m².', [`Si el ancho del borde es ${x}, ¿cuánto miden el largo y el ancho totales?`, 'Escribí la ecuación y resolvela.', '¿Cuánto mide el borde?']],
      res: [`<b>a)</b> ${m(`6 + 2${x}`)} y ${m(`4 + 2${x}`)}.`, `<b>b)</b> ${m(`(6 + 2${x})(4 + 2${x}) = 48`)} queda ${m(`4${xe(2)} + 20${x} − 24 = 0`)}. Dividimos por 4: ${eq(1, 5, -6)}. Da 1 y −6.`, '<b>c)</b> 1 m. −6 no puede ser un ancho. Control: 8 · 6 = 48.'],
      si: 'Suma dos veces el borde en cada lado.', no: `Usar ${m(`6 + ${x}`)} y ${m(`4 + ${x}`)}.` },
    { temas: ['problemas', 'cuantas', 'corte'], q: ['Contestá y explicá.', ['Encontrá dos números que sumen 15 y multiplicados den 54.', '¿Hay dos números reales que sumen 8 y multiplicados den 17?', `¿En qué puntos se cortan ${m(`${y_} = ${xe(2)} − 3${x}`)} e ${m(`${y_} = ${x} + 5`)}?`]],
      res: [`<b>a)</b> ${eq(1, -15, 54)}. El discriminante es ${m('225 − 216 = 9')}: son 9 y 6.`, `<b>b)</b> ${eq(1, -8, 17)}. El discriminante es ${m('64 − 68 = −4')}: no hay.`, `<b>c)</b> ${eq(1, -4, -5)} da 5 y −1. En la recta, 10 y 4: (5; 10) y (−1; 4).`],
      si: 'En b usa el discriminante y en c da los dos puntos.', no: 'En b, contestar que no porque no encontró enteros.' }
  ]
};
})();

CAPS[7].resumen = {
  cuadrado: [
    ['Dos números tienen el mismo cuadrado', 'Un número y su opuesto. Por eso suele haber dos soluciones.', '{x^{2} = 25} tiene dos: 5 y −5. En el dibujo, la altura 6 se alcanza en {√(6)} y en {−√(6)}.', 'Si {c} es positivo, {x^{2} = c} da {√(c)} y {−√(c)}.<br>Si {c} es 0, da solo 0.<br>Si {c} es negativo, no hay.', 'Si hay un paréntesis al cuadrado, lo de adentro vale la raíz o su opuesto.']
  ],
  cero: [
    ['Un producto que da 0', 'Pasás todo a un lado, factorizás y buscás qué anula cada factor.', '{x^{2} − 3x − 28 = 0} es {(x − 7)(x + 4) = 0}. Da 7 y −4.', 'Si {A · B = 0}, entonces {A = 0} o {B = 0}.', 'Vale solo si está igualado a 0.'],
    ['No dividir por la letra', 'La letra puede valer 0, y no se puede dividir por 0. Se pierde una solución.', '{x^{2} = 6x} tiene dos: 0 y 6. Al dividir por {x} queda solo 6.', '', 'En lugar de dividir, sacá factor común.']
  ],
  completar: [
    ['Agregar la esquina que falta', 'Tomás la mitad del número que acompaña a {x}, la elevás al cuadrado y la sumás a los dos lados.', 'En {x^{2} + 14x}, la mitad de 14 es 7, y falta 49. Queda {(x + 7)^{2}}.', '{x^{2} + bx + ([b/2])^{2} = (x + [b/2])^{2}}', 'Si es una expresión sola, sumás y restás lo mismo para no cambiarla.']
  ],
  formula: [
    ['Una cuenta que sirve siempre', 'Con los tres números de la ecuación igualada a 0, la fórmula da las soluciones.', 'En {3x^{2} − 10x − 8 = 0}: {[10 ± 14/6]} da 4 y {−[2/3]}.', 'Si {ax^{2} + bx + c = 0}, con {a} distinto de 0:<br>{x = [−b ± √(b^{2} − 4ac)/2a]}', 'El signo ± son dos cuentas: una con + y otra con −. Se llama fórmula resolvente.']
  ],
  cuantas: [
    ['Saber cuántas hay sin resolver', 'Mirás el número que va debajo de la raíz. Se llama discriminante.', '{x^{2} + 5x + 2 = 0} da {25 − 8 = 17}, positivo: hay dos.', '{Δ = b^{2} − 4ac}<br>Positivo: dos.<br>Cero: una.<br>Negativo: ninguna.', 'Cada solución es un punto donde la parábola toca el eje horizontal.']
  ],
  problemas: [
    ['La ecuación propone, el problema decide', 'No toda solución de la ecuación sirve. Fijate si tiene sentido.', 'Para el ancho de una alfombra salen 5 y −8. Sirve 5: un ancho no puede ser negativo.', '', 'Una positiva tampoco sirve si alguna otra medida queda negativa.'],
    ['Dos números con su suma y su producto', 'Son las soluciones de una ecuación que se arma con esos dos datos.', 'Suman 15 y multiplicados dan 54: {x^{2} − 15x + 54 = 0}. Son 9 y 6.', 'Si {u + v = S} y {u · v = P}, son las soluciones de {x^{2} − Sx + P = 0}.', 'La suma va con el signo cambiado.']
  ],
  corte: [
    ['Donde valen lo mismo', 'En un punto de corte, la recta y la parábola dan la misma salida. Igualás las dos fórmulas y resolvés.', '{x^{2} − 2x = x + 4} da 4 y −1. En la recta: (4; 8) y (−1; 3).', 'Si {ax^{2} + bx + c = mx + n}, entonces {ax^{2} + (b − m)x + (c − n) = 0}.', 'La segunda coordenada se calcula en la recta.'],
    ['Cuántos puntos hay', 'Lo dice el discriminante de esa ecuación.', 'En el dibujo, {y = x^{2} + 1}: con {y = 2x + 4} hay dos, con {y = 2x} hay uno y con {y = 2x − 3}, ninguno.', 'Positivo: dos.<br>Cero: uno.<br>Negativo: ninguno.', '']
  ],
  soluciones: [
    ['De las soluciones a los factores', 'Cada solución da un factor, con el signo cambiado. Adelante va el coeficiente de {x^{2}}.', '{2x^{2} + 5x − 3} tiene soluciones {[1/2]} y −3: es {2(x − [1/2])(x + 3)}.', '{ax^{2} + bx + c = a(x − p)(x − q)}, con {p} y {q} las soluciones.', 'Sin soluciones reales, no se puede factorizar.'],
    ['Suma y producto', 'Se conocen sin resolver la ecuación.', 'En {2x^{2} + 5x − 3 = 0} suman {−[5/2]} y multiplican {−[3/2]}.', 'La suma es {−[b/a]} y el producto, {[c/a]}.', 'Sirven para controlar.']
  ],
  inecuaciones: [
    ['Arriba o abajo del eje', 'Buscá los ceros y mirá hacia dónde abre. Menor que 0 es debajo; mayor que 0, arriba.', '{x^{2} − 4x − 12 > 0} tiene ceros −2 y 6 y abre hacia arriba: (−∞; −2) ∪ (6; +∞).', '', 'Con ≤ o ≥, los ceros también son solución.']
  ]
};
CAPS[7].figs = { cuadrado: 0, completar: 0, cuantas: 0, corte: 1, inecuaciones: 0 };
