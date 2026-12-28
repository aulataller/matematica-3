// Capítulo 1
CAPS[1] = (() => {
const v = s => `|${s}|`, INF = Infinity;
// Decimal cortado en k cifras (sin redondear), y decimal con puntos suspensivos
const corta = (z, k) => Math.floor(z * 10 ** k + 1e-9) / 10 ** k;
const largo = z => n(corta(z, 6)) + '…';
const fijo = (z, k) => z.toFixed(k).replace('.', ',');
return {
  num: 1, titulo: 'Números reales: intervalos, valor absoluto y operaciones', corto: 'números reales', neg: true,
  mapa: [['recta'], ['intervalos', 'cotas'], ['union', 'entre'], ['modulo']],
  fuera: `La desigualdad triangular (sección 3.1, página 12) y la irracionalidad de una suma de raíces (sección 4, página 14) no están en esta ruta: si entran, estudialas del libro.`,
  pregunta: 'entre 1,41 y 1,42 hay un racional y un irracional. ¿Hay más de uno de cada clase?',

  temas: [
    {
      id: 'recta', t: 'Los reales y su orden', sec: 'Sección 1', pag: '7 a 9', antes: [],
      meta: 'Ubicar y comparar números reales mirando su decimal.',
      esencial: [
        ['Los reales son todos los puntos de la recta.', 'Los racionales y los irracionales juntos. El conjunto se escribe ℝ.'],
        ['Un racional se puede escribir como fracción de enteros.', `Su decimal termina o se repite: ${m(`${fr(5, 8)} = 0,625`)} y ${m(`${fr(1, 3)} = 0,333…`)}`],
        ['Un irracional no se puede escribir así.', `Su decimal sigue sin fin y sin período, como ${m(`${raiz(7)} = 2,645751…`)}`],
        ['Cada cifra elige un tramo diez veces más chico.', 'Un solo punto está en todos esos tramos: es el número.'],
        ['Para comparar dos positivos, buscá la primera cifra distinta.', 'Vale si ninguno termina en nueves repetidos. El que tiene la cifra menor es el menor. Entre negativos, el orden se invierte.']
      ],
      fig: () => graduada({ a: 2, b: 3, paso: .1, marcas: [[2, '2'], [2.6, '2,6'], [2.7, '2,7'], [3, '3']], puntos: [[Math.sqrt(7), '√7']], rot: 'Raíz de 7 está entre 2,6 y 2,7' }),
      ejemplo: {
        t: `¿Cuál es menor, ${raiz(7)} o ${fr(37, 14)}?`,
        pasos: [
          [`${raiz(7)} = 2,64575…`, 'Escribimos su decimal.'],
          [`${fr(37, 14)} = 2,64285…`, 'Dividimos 37 por 14.'],
          ['2 , 6 , 4', 'Coinciden las unidades, los décimos y los centésimos.'],
          ['5 y 2', 'En los milésimos aparece la primera diferencia.'],
          [`${fr(37, 14)} &lt; ${raiz(7)}`, 'Es menor el que tiene la cifra menor.']
        ]
      },
      cuidado: 'Un número no es mayor por tener más cifras: 2,64999 es menor que 2,65. Decide la primera cifra distinta.',
      videos: [['cifra-por-cifra', 'Un punto, cifra por cifra']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: () => [azar(1, 5)],
          make: k => { const [a, por] = [[raiz(16), 'Es 4, un entero.'], ['0,272727…', 'Se repite 27: es racional.'], [raiz(11), '11 no es un cuadrado: su decimal no termina ni se repite.'], [fr(13, 7), 'Es una fracción de enteros.'], ['0,1010010001…, con un cero más cada vez', 'No hay un grupo de cifras que se repita siempre igual.'], ['−2,75', 'Termina: es racional.']][k], irr = k === 2 || k === 4; return {
            q: `¿Qué clase de número es ${a}?`, ok: irr ? 1 : 0, ops: ['Racional', 'Irracional', 'No es un número real'],
            pistas: ['¿Se puede escribir como una fracción de enteros?', '¿Su decimal termina o se repite?'],
            err: [[irr ? 0 : 1, irr ? 'Los racionales tienen un decimal que termina o se repite.' : 'Los irracionales tienen un decimal sin fin y sin período.'], [2, 'Tiene un punto en la recta: es real.']],
            por };
          }
        },
        {
          tipo: 'op', ini: [23, 4.796], rnd: () => { const k = elegir(6, 7, 11, 13, 17, 19, 23, 29); return [k, +(corta(Math.sqrt(k), 3) + elegir(0, .001, .002)).toFixed(3)]; },
          make: (k, d) => { const w = Math.sqrt(k) < d ? 0 : 1; return {
            q: `${m(`${raiz(k)} = ${largo(Math.sqrt(k))}`)} ¿Cuál es menor, ${raiz(k)} o ${fijo(d, 3)}?`, ok: w, ops: [raiz(k), fijo(d, 3), 'Son iguales'],
            pistas: ['Leé los dos decimales de izquierda a derecha.', 'Pará en la primera cifra distinta.'],
            err: [[1 - w, 'Buscá la primera cifra distinta y elegí la menor.'], [2, `${raiz(k)} sigue sin fin: no puede ser igual a un decimal que termina.`]],
            por: `${raiz(k)} empieza con ${n(corta(Math.sqrt(k), 5))} y el otro es ${fijo(d, 3)}.` };
          }
        },
        {
          tipo: 'num', ini: [30], rnd: () => { let k; do k = azar(5, 95); while (Number.isInteger(Math.sqrt(k))); return [k]; },
          make: k => { const a = Math.floor(Math.sqrt(k)); return {
            q: `¿Entre qué dos enteros seguidos está ${raiz(k)}?`, r: [a, a + 1], rot: ['Está después de', 'Está antes de'],
            pistas: ['Buscá cuadrados cercanos.', `${m(`${pot(a, 2)} = ${a * a}`)} y ${m(`${pot(a + 1, 2)} = ${(a + 1) ** 2}`)}.`],
            err: [[[a * a, (a + 1) ** 2], 'Esos son los cuadrados. Faltan los números que se elevaron.'], [[a + 1, a], 'Son esos, pero en el otro orden.']],
            por: `${k} está entre ${a * a} y ${(a + 1) ** 2}, así que su raíz está entre ${a} y ${a + 1}.` };
          }
        },
        {
          tipo: 'op', ini: [6, 2.45], rnd: () => { const k = elegir(6, 7, 11, 13, 17, 19); return [k, +(corta(Math.sqrt(k), 2) + .01).toFixed(2)]; },
          make: (k, d) => ({
            q: `${m(`${raiz(k)} = ${largo(Math.sqrt(k))}`)} ¿Cuál es menor, ${m(`−${raiz(k)}`)} o ${m('−' + fijo(d, 2))}?`, ok: 1, ops: [m(`−${raiz(k)}`), m('−' + fijo(d, 2)), 'No se pueden comparar'],
            pistas: [`Primero compará ${raiz(k)} y ${fijo(d, 2)}.`, 'Con los opuestos, el orden se da vuelta.'],
            err: [[0, 'Ese orden vale para los positivos. Al cambiar el signo se invierte.'], [2, 'Los dos tienen un punto en la recta: se comparan.']],
            por: `${raiz(k)} es menor que ${fijo(d, 2)}. Al reflejar en el 0, queda más a la izquierda ${m('−' + fijo(d, 2))}.`
          })
        },
        {
          tipo: 'txt', q: `Una compañera dice: "${raiz(7)} no está en la recta, porque nunca terminás de escribirlo". ¿Qué le contestás?`,
          modelo: 'Que lo que no termina es la escritura, no el punto. Cada cifra elige un tramo más chico: de 2,6 a 2,7, después de 2,64 a 2,65, y así sigue. Hay un solo punto que está en todos los tramos, y ese punto es raíz de 7.',
          mirar: ['Separa el número de su escritura.', 'Usa los tramos cada vez más chicos.']
        }
      ]
    },
    {
      id: 'intervalos', t: 'Intervalos', sec: 'Secciones 2 y 2.2', pag: '9 y 10', antes: ['recta'],
      meta: 'Escribir un tramo de la recta como intervalo y dibujarlo.',
      esencial: [
        ['Un intervalo es un tramo de la recta, sin huecos.', 'Contiene todos los números que están entre dos de los suyos.'],
        ['El corchete incluye el extremo. El paréntesis lo deja afuera.', `${m(iv(2, 6, 1, 0))} tiene al 2 y no tiene al 6.`],
        ['En el dibujo, círculo lleno es incluido y círculo vacío, excluido.', ''],
        ['Si el tramo no termina, se usa ∞.', `${m(`${x} > 5`)} es ${m(iv(5, INF))}. Junto a ∞ va siempre un paréntesis, porque no es un número.`]
      ],
      fig: () => tramos({ a: 0, b: 8, filas: [['', [[2, 6, 1, 0]]]], rot: 'El intervalo de 2 a 6, con el 2 incluido y el 6 excluido' }),
      ejemplo: {
        t: 'Un cine da descuento a quienes tienen al menos 4 años y menos de 13',
        pasos: [
          [`4 ≤ ${x}`, '"Al menos 4" incluye el 4.'],
          [`${x} &lt; 13`, '"Menos de 13" no incluye el 13.'],
          [`4 ≤ ${x} &lt; 13`, 'Las dos condiciones juntas.'],
          [iv(4, 13, 1, 0), 'Corchete en el 4 y paréntesis en el 13.']
        ]
      },
      cuidado: `En ${m(iv(5, INF))} no hay un número que sea el más chico. No es 5,1: 5,01 es más chico y también está.`,
      videos: [['inecuacion-y-orden', '¿Qué números cumplen?']],
      ej: [
        {
          tipo: 'op', ini: [-4, 2, 0, 1], rnd: () => { const a = azar(-6, 2), i = azar(0, 1); return [a, a + azar(2, 6), i, 1 - i]; },
          make: (a, b, i, d) => ({
            q: `¿Qué intervalo es ${m(`${n(a)} ${i ? '≤' : '&lt;'} ${x} ${d ? '≤' : '&lt;'} ${n(b)}`)}?`, ok: 2, ops: [m(iv(a, b, d, i)), m(iv(a, b, 1, 1)), m(iv(a, b, i, d))],
            pistas: ['¿Qué signo deja entrar al extremo?', `Con "≤", el extremo entra: va corchete.`],
            err: [[0, 'Los extremos están al revés: el que entra lleva corchete.'], [1, 'Uno de los dos extremos no entra.']],
            por: `Entra el ${n(i ? a : b)} y no entra el ${n(i ? b : a)}.`
          })
        },
        {
          tipo: 'op', ini: [-1, 4, 1, 0], rnd: () => { const a = azar(-3, 1), i = azar(0, 1); return [a, a + azar(2, 5), i, 1 - i]; },
          make: (a, b, i, d) => ({
            q: '¿Qué intervalo está dibujado?' + tramos({ a: -4, b: 7, filas: [['', [[a, b, i, d]]]], rot: 'Un tramo con un extremo lleno y otro vacío' }), ok: 0, ops: [m(iv(a, b, i, d)), m(iv(a, b, d, i)), m(iv(b, a, d, i))],
            pistas: ['¿Qué extremo tiene el círculo lleno?', 'El círculo lleno va con corchete.'],
            err: [[1, 'El círculo lleno es el extremo incluido: lleva corchete.'], [2, 'Primero se escribe el extremo de la izquierda.']],
            por: `Lleno en ${n(i ? a : b)}, vacío en ${n(i ? b : a)}.`
          })
        },
        {
          tipo: 'op', ini: [6, 0], rnd: () => [azar(-5, 12), azar(0, 3)],
          make: (a, k) => { const F = [['a lo sumo', -INF, a, 0, 1], ['más de', a, INF, 0, 0], ['al menos', a, INF, 1, 0], ['menos de', -INF, a, 0, 0]], f = F[k], o = F.map(g => m(iv(...g.slice(1)))); const otras = [[1, 3], [2, 0], [1, 0], [0, 2]][k];
            return {
              q: `¿Qué intervalo forman los números que valen ${f[0]} ${n(a)}?`, ok: 1, ops: [o[otras[1]], o[k], o[otras[0]]],
              pistas: ['¿El tramo va hacia la izquierda o hacia la derecha?', `¿El ${n(a)} cumple?`],
              err: [[0, 'Fijate si el extremo entra y hacia qué lado va el tramo.'], [2, 'Probá con un número de ese tramo: ¿cumple la frase? ¿Y el extremo?']],
              por: `"${f[0][0].toUpperCase() + f[0].slice(1)}" ${k === 0 || k === 2 ? 'incluye' : 'no incluye'} al ${n(a)}.`
            }; }
        },
        {
          tipo: 'num', ini: [3.7], rnd: () => [azar(11, 98) / 10],
          make: a => ({
            q: `Una tabla mide ${n(a)} m, redondeada al décimo. Los valores posibles van desde A, incluido, hasta B, excluido. ¿Cuáles son A y B?`, r: [+(a - .05).toFixed(2), +(a + .05).toFixed(2)], rot: ['A', 'B'],
            pistas: ['¿Desde qué valor se redondea hacia arriba?', 'La mitad de un décimo es 0,05.'],
            err: [[[+(a - .1).toFixed(2), +(a + .1).toFixed(2)], 'Eso es un décimo para cada lado. Al redondear, el error es a lo sumo medio décimo.'], [[a, +(a + .1).toFixed(2)], `También se redondean a ${n(a)} algunos valores más chicos.`]],
            por: `${m(iv(+(a - .05).toFixed(2), +(a + .05).toFixed(2), 1, 0))}. El de la derecha no entra: se redondearía al décimo siguiente.`
          })
        },
        {
          tipo: 'txt', q: `¿Cuál es el número más grande de ${m(iv(3, 8, 1, 1))}? ¿Y el de ${m(iv(3, 8, 1, 0))}?`,
          modelo: 'En el primero es el 8, porque está incluido. En el segundo no hay ninguno: si alguien propone uno, como 7,9, el promedio entre ese y 8, que es 7,95, es más grande y también está en el intervalo.',
          mirar: ['Dice que en el segundo no hay.', 'Muestra cómo encontrar siempre uno más grande.']
        }
      ]
    },
    {
      id: 'cotas', t: 'Calcular con cotas', sec: 'Sección 4', pag: '13 a 16', antes: ['recta'],
      meta: 'Acotar una suma o un producto de irracionales y saber qué cifras son seguras.',
      esencial: [
        ['Una cota es un valor que queda por debajo o por encima.', `${m(`2,64 &lt; ${raiz(7)} &lt; 2,65`)}`],
        ['Las cotas se suman.', 'Las de abajo entre sí y las de arriba entre sí.'],
        ['Si son positivas, también se multiplican.', ''],
        ['Son seguras las cifras en que coinciden las dos cotas, hasta la primera distinta.', 'Si necesitás más cifras, empezá con cotas más finas.'],
        ['El resultado exacto se escribe con las raíces.', `${m(`${raiz(7)} + ${raiz(11)}`)} es exacto. El decimal, no.`]
      ],
      ejemplo: {
        t: `Acotar ${raiz(7)} + ${raiz(11)} con dos decimales`,
        pasos: [
          [`2,64 &lt; ${raiz(7)} &lt; 2,65`, `${raiz(7)} = 2,645…`],
          [`3,31 &lt; ${raiz(11)} &lt; 3,32`, `${raiz(11)} = 3,316…`],
          ['2,64 + 3,31 = 5,95', 'Sumamos las cotas de abajo.'],
          ['2,65 + 3,32 = 5,97', 'Sumamos las de arriba.'],
          ['5,9', 'La suma está entre 5,95 y 5,97: estas cifras son seguras.']
        ]
      },
      cuidado: 'No alcanza con redondear cada sumando y sumar. Lo que se pierde en cada redondeo se junta y puede cambiar la última cifra.',
      videos: [['sumar-aproximaciones', 'La duda también se suma']],
      ej: [
        {
          tipo: 'num', ini: [13], rnd: () => [elegir(6, 7, 11, 13, 14, 15, 17, 19, 21, 23)],
          make: k => { const a = corta(Math.sqrt(k), 2), b = +(a + .01).toFixed(2); return {
            q: `${m(`${raiz(k)} = ${largo(Math.sqrt(k))}`)} Escribí sus dos cotas con dos decimales.`, r: [a, b], rot: ['De abajo', 'De arriba'],
            pistas: ['Para la de abajo, cortá el decimal en los centésimos.', 'Para la de arriba, sumale un centésimo.'],
            err: [[[b, a], 'Están al revés.']],
            por: `${m(`${fijo(a, 2)} &lt; ${raiz(k)} &lt; ${fijo(b, 2)}`)}.` };
          }
        },
        {
          tipo: 'num', ini: [2.44, 3.6], rnd: () => [azar(110, 480) / 100, azar(110, 480) / 100],
          make: (a, c) => { const r1 = +(a + c).toFixed(2), r2 = +(a + c + .02).toFixed(2); return {
            q: `Si ${m(`${n(a)} &lt; ${A} &lt; ${n(+(a + .01).toFixed(2))}`)} y ${m(`${n(c)} &lt; ${B} &lt; ${n(+(c + .01).toFixed(2))}`)}, ¿entre qué valores está ${m(`${A} + ${B}`)}?`, r: [r1, r2], rot: ['Más de', 'Menos de'],
            pistas: ['Sumá las dos cotas de abajo.', 'Sumá las dos de arriba.'],
            err: [[[r1, +(r1 + .01).toFixed(2)], 'El ancho también se suma: 0,01 de cada uno.']],
            por: `${m(`${n(a)} + ${n(c)} = ${n(r1)}`)} y ${m(`${n(+(a + .01).toFixed(2))} + ${n(+(c + .01).toFixed(2))} = ${n(r2)}`)}.` };
          }
        },
        {
          tipo: 'num', ini: [2.4, 3.6], rnd: () => [azar(11, 49) / 10, azar(11, 49) / 10],
          make: (a, c) => { const a2 = +(a + .1).toFixed(1), c2 = +(c + .1).toFixed(1), r1 = +(a * c).toFixed(2), r2 = +(a2 * c2).toFixed(2); return {
            q: `Los lados de un rectángulo están entre ${n(a)} y ${n(a2)} cm, y entre ${n(c)} y ${n(c2)} cm. ¿Entre qué valores está su área, en cm²?`, r: [r1, r2], rot: ['Más de', 'Menos de'],
            pistas: ['El área más chica sale de los lados más chicos.', m(`${n(a)} · ${n(c)} = ${n(r1)}`)],
            err: [[[+(a + c).toFixed(2), +(a2 + c2).toFixed(2)], 'Sumaste. El área es un producto.']],
            por: `${m(`${n(a)} · ${n(c)} = ${n(r1)}`)} y ${m(`${n(a2)} · ${n(c2)} = ${n(r2)}`)}.` };
          }
        },
        {
          tipo: 'op', ini: [4.73, 4.75], rnd: () => { const e = azar(2, 8), d = azar(2, 7); return [+(e + d / 10 + .03).toFixed(2), +(e + d / 10 + .05).toFixed(2)]; },
          make: (a, b) => ({
            q: `Un número está entre ${n(a)} y ${n(b)}. ¿Hasta dónde son seguras sus cifras?`, ok: 1, ops: [n(corta(a, 0)), n(corta(a, 1)), n(+(a + .01).toFixed(2))],
            pistas: ['Compará las dos cotas cifra por cifra.', '¿Coinciden en los centésimos?'],
            err: [[0, 'También coinciden en los décimos.'], [2, 'En los centésimos las cotas no coinciden: puede ser otra cifra.']],
            por: `Las dos cotas empiezan con ${n(corta(a, 1))}. Los centésimos todavía no se saben.`
          })
        },
        {
          tipo: 'txt', q: `Alguien redondea ${m(`${raiz(6)} ≈ 2,4`)} y ${m(`${raiz(11)} ≈ 3,3`)} y dice que la suma es 5,7. La calculadora da 5,766… ¿Qué pasó?`,
          modelo: 'Raíz de 6 es 2,449… y raíz de 11 es 3,316… En los dos se perdió una parte al redondear, casi 0,05 y casi 0,02. Juntas son más de 0,06, y eso cambia el décimo: la suma redondeada es 5,8.',
          mirar: ['Mira lo que se perdió en cada número.', 'Dice que esas pérdidas se juntan.']
        }
      ]
    },
    {
      id: 'union', t: 'Intersección y unión', sec: 'Sección 2.1', pag: '10', antes: ['intervalos'],
      meta: 'Encontrar los números que cumplen dos condiciones, o al menos una.',
      esencial: [
        ['La intersección ∩ son los que están en los dos.', 'La parte común.'],
        ['La unión ∪ son los que están en uno, en el otro o en los dos.', 'Se juntan los dos conjuntos.'],
        ['Un extremo entra en la intersección solo si está en los dos intervalos.', ''],
        ['Puede no haber parte común.', `${m(`${iv(0, 2)} ∩ ${iv(5, 7)}`)} no tiene ningún número.`]
      ],
      fig: () => tramos({ a: -2, b: 8, filas: [['A', [[-1, 4, 1, 0]]], ['B', [[2, 7, 0, 1]]], ['Intersección', [[2, 4, 0, 0]]], ['Unión', [[-1, 7, 1, 1]]]], rot: 'Dos intervalos, su intersección de 2 a 4 y su unión de menos 1 a 7' }),
      ejemplo: {
        t: `Calcular ${iv(-1, 4, 1, 0)} ∩ ${iv(2, 7, 0, 1)}`,
        pasos: [
          ['2', 'El extremo izquierdo que está más a la derecha.'],
          ['4', 'El extremo derecho que está más a la izquierda.'],
          ['El 2 no entra', `${iv(2, 7, 0, 1)} no lo incluye.`],
          ['El 4 no entra', `${iv(-1, 4, 1, 0)} no lo incluye.`],
          [iv(2, 4), 'La parte común.']
        ]
      },
      cuidado: 'Si hay un hueco entre los dos intervalos, la unión no es un solo tramo: se deja escrita con el signo ∪.',
      videos: [['en-los-dos-o-en-alguno', 'En los dos o en alguno']],
      ej: [
        {
          tipo: 'num', ini: [-2, 5, 1, 9], rnd: () => { const a = azar(-6, 0), c = a + azar(1, 4), b = c + azar(1, 4); return [a, b, c, b + azar(1, 4)]; },
          make: (a, b, c, d) => ({
            q: `${m(`${iv(a, b, 1, 1)} ∩ ${iv(c, d, 1, 1)}`)} es un intervalo cerrado. ¿Cuáles son sus extremos?`, r: [c, b], rot: ['Izquierdo', 'Derecho'],
            pistas: ['Dibujá los dos tramos, uno debajo del otro.', '¿Dónde empiezan a estar los dos? ¿Dónde deja de estar uno?'],
            err: [[[a, d], 'Esa es la unión. Buscá la parte común.'], [[b, c], 'El izquierdo es el menor.']],
            por: `Los dos están desde ${n(c)} hasta ${n(b)}.`
          })
        },
        {
          tipo: 'num', ini: [-3, 4, 2, 10], rnd: () => { const a = azar(-6, 0), c = a + azar(1, 4), b = c + azar(1, 4); return [a, b, c, b + azar(1, 4)]; },
          make: (a, b, c, d) => ({
            q: `${m(`${iv(a, b, 1, 1)} ∪ ${iv(c, d, 1, 1)}`)} es un intervalo cerrado. ¿Cuáles son sus extremos?`, r: [a, d], rot: ['Izquierdo', 'Derecho'],
            pistas: ['Dibujá los dos tramos.', 'Juntá todo lo que quedó marcado en alguno de los dos.'],
            err: [[[c, b], 'Esa es la intersección. La unión junta todo.']],
            por: `Los tramos se superponen: juntos van de ${n(a)} a ${n(d)}.`
          })
        },
        {
          tipo: 'op', ini: [-2, 3, 1, 6], rnd: () => { const a = azar(-5, 0), c = a + azar(1, 3), b = c + azar(1, 3); return [a, b, c, b + azar(1, 4)]; },
          make: (a, b, c, d) => ({
            q: `¿Cuánto da ${m(`${iv(a, b, 1, 0)} ∩ ${iv(c, d, 1, 0)}`)}?`, ok: 0, ops: [m(iv(c, b, 1, 0)), m(iv(c, b, 1, 1)), m(iv(c, b, 0, 0))],
            pistas: [`¿El ${n(c)} está en los dos?`, `¿El ${n(b)} está en los dos?`],
            err: [[1, `El ${n(b)} no está en ${m(iv(a, b, 1, 0))}.`], [2, `El ${n(c)} está en los dos: entra.`]],
            por: `El ${n(c)} está en los dos. El ${n(b)}, solo en el segundo.`
          })
        },
        {
          tipo: 'op', ini: [15, 25, 20], rnd: () => { const a = azar(10, 18), c = a + azar(2, 5); return [a, c + azar(2, 6), c]; },
          make: (a, b, c) => ({
            q: `Una planta crece bien entre ${a} °C y ${b} °C, incluidos. Otra, a ${c} °C o más. ¿A qué temperaturas crecen bien las dos?`, ok: 2, ops: [m(iv(a, INF, 1, 0)), m(iv(a, c, 1, 1)), m(iv(c, b, 1, 1))],
            pistas: ['¿Se piden las que sirven para las dos o para alguna?', 'Hacé la intersección.'],
            err: [[0, 'Esa es la unión: ahí crece bien por lo menos una.'], [1, 'Ahí la segunda planta no crece bien.']],
            por: `${m(`${iv(a, b, 1, 1)} ∩ ${iv(c, INF, 1, 0)} = ${iv(c, b, 1, 1)}`)}.`
          })
        },
        {
          tipo: 'txt', q: `¿${m(`${iv(1, 3)} ∪ ${iv(3, 5)}`)} es un intervalo?`,
          modelo: 'No. El 3 no está en ninguno de los dos, así que queda un hueco. El 2 y el 4 están en la unión, pero el 3, que está entre ellos, no. Un intervalo no puede tener huecos.',
          mirar: ['Dice que falta el 3.', 'Usa la idea de que un intervalo no tiene huecos.']
        }
      ]
    },
    {
      id: 'entre', t: 'Siempre hay otro en el medio', sec: 'Sección 4.1', pag: '16 a 18', antes: ['cotas'],
      meta: 'Encontrar un racional y un irracional entre dos números distintos.',
      esencial: [
        ['Entre dos reales distintos hay un racional y un irracional.', 'Se puede repetir con el número nuevo: hay infinitos de cada clase.'],
        ['Un racional entre dos racionales: su promedio.', `Entre 2 y 2,1 está ${m(`${fr('2 + 2,1', 2)} = 2,05`)}.`],
        ['Un irracional entre dos racionales: avanzar una parte irracional del tramo.', `${m(`${fr(raiz(2), 2)}`)} está entre 0 y 1, y es irracional. Con ${m(`${A} &lt; ${B}`)}, sirve ${m(`${A} + (${B} − ${A}) · ${fr(raiz(2), 2)}`)}.`],
        ['Si los datos son irracionales, primero buscá dos racionales entre ellos.', 'Cortando sus decimales.']
      ],
      ejemplo: {
        t: 'Escribir un irracional entre 5 y 5,2',
        pasos: [
          ['5,2 − 5 = 0,2', 'El largo del tramo.'],
          [`0,2 · ${fr(raiz(2), 2)} = 0,1 · ${raiz(2)}`, 'Una parte irracional de ese largo.'],
          [`5 + 0,1 · ${raiz(2)}`, 'Avanzamos esa parte desde el 5.'],
          ['5,1414…', 'Está entre los dos. Es irracional: si no, podríamos despejar √2 como racional.']
        ]
      },
      cuidado: `Sumar ${raiz(2)} entero puede pasarse: ${m(`5 + ${raiz(2)}`)} es más que 6. Hay que avanzar una parte del tramo.`,
      videos: [['un-irracional-en-medio', 'Siempre hay un irracional']],
      ej: [
        {
          tipo: 'num', ini: [4.6, 4.7], rnd: () => { const a = azar(11, 95) / 10; return [a, +(a + .1).toFixed(1)]; },
          make: (a, b) => ({
            q: `¿Qué número está justo en el medio de ${n(a)} y ${n(b)}?`, r: +((a + b) / 2).toFixed(2),
            pistas: ['Es el promedio.', m(fr(`${n(a)} + ${n(b)}`, 2))],
            err: [[+(a + b).toFixed(2), 'Falta dividir por 2.']],
            por: `${m(`${fr(`${n(a)} + ${n(b)}`, 2)} = ${n(+((a + b) / 2).toFixed(2))}`)}.`
          })
        },
        {
          tipo: 'op', ini: [3], rnd: () => [azar(2, 9)],
          make: a => ({
            q: `¿Cuál de estos números es irracional y está entre ${a} y ${a + 1}?`, ok: 1, ops: [m(`${a} + ${raiz(2)}`), m(`${a} + ${fr(raiz(2), 2)}`), m(`${a} + ${fr(1, 2)}`)],
            pistas: [`¿Cuánto se puede sumar sin pasarse de ${a + 1}?`, `${m(`${fr(raiz(2), 2)} = 0,707…`)}`],
            err: [[0, `Es irracional, pero ${raiz(2)} es más que 1: se pasa.`], [2, 'Está entre los dos, pero es racional.']],
            por: `Avanza 0,707… desde ${a}. Y si fuera racional, ${raiz(2)} también lo sería.`
          })
        },
        {
          tipo: 'num', ini: [1.3, 1.7], rnd: () => { const a = azar(11, 60) / 10; return [a, +(a + elegir(.2, .4, .6, .8)).toFixed(1)]; },
          make: (a, b) => { const k = +((b - a) / 2).toFixed(1); return {
            q: `La fórmula da este irracional entre ${n(a)} y ${n(b)}: ${m(`${n(a)} + k · ${raiz(2)}`)}. ¿Cuánto vale k?`, r: k,
            pistas: [`El largo del tramo es ${n(+(b - a).toFixed(1))}.`, `Se multiplica por ${m(fr(raiz(2), 2))}: el 2 divide al largo.`],
            err: [[+(b - a).toFixed(1), `Falta dividir por 2. Con ese k podrías pasarte de ${n(b)}.`]],
            por: `${m(`${n(+(b - a).toFixed(1))} · ${fr(raiz(2), 2)} = ${n(k)} · ${raiz(2)}`)}.` };
          }
        },
        {
          tipo: 'op', ini: [5, 7], rnd: () => elegir([5, 7], [7, 10], [10, 13], [11, 14], [13, 17], [17, 21], [6, 8]),
          make: (a, b) => { const k = +(corta(Math.sqrt(a), 1) + .1).toFixed(1); return {
            q: `${m(`${raiz(a)} = ${largo(Math.sqrt(a))}`)} y ${m(`${raiz(b)} = ${largo(Math.sqrt(b))}`)} ¿Cuál de estos racionales está entre los dos?`, ok: 2, ops: [n(corta(Math.sqrt(a), 1)), n(+(corta(Math.sqrt(b), 1) + .1).toFixed(1)), n(k)],
            pistas: ['Cortar un decimal da un número menor.', `Cortá ${raiz(a)} en los décimos y sumale un décimo.`],
            err: [[0, `Es menor que ${raiz(a)}: se cortó sin sumar.`], [1, `Ya pasó a ${raiz(b)}.`]],
            por: `${n(k)} es mayor que ${raiz(a)} y menor que ${raiz(b)}.` };
          }
        },
        {
          tipo: 'txt', q: '¿Hay un racional que sea el más cercano a 4, sin ser 4?',
          modelo: 'No. Si alguien propone uno, el promedio entre ese número y 4 también es racional, no es 4 y está más cerca. Siempre se puede repetir.',
          mirar: ['Contesta que no.', 'Muestra cómo conseguir otro más cercano a partir de cualquiera.']
        }
      ]
    },
    {
      id: 'modulo', t: 'Valor absoluto', sec: 'Secciones 3 y 3.2', pag: '11 a 13', antes: ['union'],
      meta: 'Leer el valor absoluto como una distancia y resolver con la recta.',
      esencial: [
        [`${m(v(A))} es la distancia de ${A} al 0.`, `${m(`${v('−6')} = 6`)} y ${m(`${v('6')} = 6`)}. Nunca es negativo.`],
        ['La distancia entre dos números es el valor absoluto de su diferencia.', `Entre −2 y 5: ${m(`${v('5 − (−2)')} = 7`)}.`],
        [`${m(`${v(`${x} − 4`)} &lt; 3`)} pide los números a menos de 3 del 4.`, `Es el intervalo ${m(iv(1, 7))}: centro 4 y radio 3.`],
        ['Con "más de", quedan dos tramos.', `${m(`${v(`${x} − 4`)} > 3`)} es ${m(`${iv(-INF, 1)} ∪ ${iv(7, INF)}`)}.`],
        [`Si ${m(`${pot(A, 2)} = ${pot(B, 2)}`)}, entonces ${m(`${A} = ${B}`)} o ${m(`${A} = −${B}`)}.`, 'Solo se sabe que tienen el mismo valor absoluto.']
      ],
      fig: () => tramos({ a: -1, b: 9, centro: 4, filas: [['A menos de 3 del 4', [[1, 7, 0, 0]]], ['A más de 3 del 4', [[-INF, 1, 0, 0], [7, INF, 0, 0]]]], rot: 'Arriba, el tramo de 1 a 7. Abajo, los dos tramos de afuera' }),
      ejemplo: {
        t: `Resolver ${v(`${x} + 2`)} ≤ 5`,
        pasos: [
          [`${x} + 2 = ${x} − (−2)`, 'Lo escribimos como una resta para ver el centro.'],
          ['Centro −2, radio 5', 'Se piden los números a 5 o menos del −2.'],
          ['−2 − 5 = −7', 'El extremo de la izquierda.'],
          ['−2 + 5 = 3', 'El de la derecha.'],
          [iv(-7, 3, 1, 1), 'Los extremos entran, porque dice "≤".']
        ]
      },
      cuidado: `En ${m(v(`${x} + 2`))}, el centro es −2 y no 2. Es el número que hace 0 lo de adentro.`,
      videos: [['distancia-al-centro', 'Cerca o lejos de un centro']],
      ej: [
        {
          tipo: 'num', ini: [-6, 3], rnd: () => { const a = azar(-9, 5); return [a, a + azar(2, 12)]; },
          make: (a, b) => ({
            q: `¿Cuál es la distancia entre ${n(a)} y ${n(b)}?`, r: b - a,
            pistas: ['¿Cuántas unidades hay de uno al otro en la recta?', m(v(`${n(b)} − ${p(a)}`))],
            err: [[a - b, 'Una distancia no es negativa: falta el valor absoluto.'], ...(a < 0 && Math.abs(a + b) !== b - a ? [[Math.abs(a + b), 'Hay que restar los dos números, no sumarlos.']] : [])],
            por: `${m(`${v(`${n(b)} − ${p(a)}`)} = ${b - a}`)}.`
          })
        },
        {
          tipo: 'num', ini: [6, 4], rnd: () => [azar(-7, 9), azar(1, 9)],
          make: (c, r) => ({
            q: `¿Cuáles son los extremos del intervalo ${m(`${v(c ? `${x}${mas(-c)}` : x)} &lt; ${r}`)}?`, r: [c - r, c + r], rot: ['Izquierdo', 'Derecho'],
            pistas: ['¿Qué número hace 0 lo de adentro? Ese es el centro.', `El centro es ${n(c)}. Andá ${r} para cada lado.`],
            err: [[[-c - r, -c + r], 'El centro tiene el signo contrario al que se ve.'], [[c + r, c - r], 'El izquierdo es el menor.']],
            por: `${m(`${n(c)} − ${r} = ${n(c - r)}`)} y ${m(`${n(c)} + ${r} = ${n(c + r)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [2, 7], rnd: () => [azar(-6, 9), azar(2, 9)],
          make: (c, r) => ({
            q: `Resolvé ${m(`${v(c ? `${x}${mas(-c)}` : x)} = ${r}`)}.`, r: [c - r, c + r], rot: ['La menor', 'La mayor'],
            pistas: [`Se piden los números que están a ${r} del centro.`, `El centro es ${n(c)}.`],
            err: [[[c + r, c - r], 'Primero va la menor.'], [[-c - r, -c + r], 'Revisá el signo del centro.']],
            por: `Hay uno a cada lado de ${n(c)}: ${n(c - r)} y ${n(c + r)}.`
          })
        },
        {
          tipo: 'op', ini: [3, 5], rnd: () => [azar(-4, 6), azar(1, 6)],
          make: (c, r) => ({
            q: `¿Qué conjunto es ${m(`${v(c ? `${x}${mas(-c)}` : x)} ≥ ${r}`)}?`, ok: 2, ops: [m(iv(c - r, c + r, 1, 1)), m(iv(c + r, INF, 1, 0)), m(`${iv(-INF, c - r, 0, 1)} ∪ ${iv(c + r, INF, 1, 0)}`)],
            pistas: [`¿El ${n(c)} cumple?`, 'Están lejos del centro: hay de los dos lados.'],
            err: [[0, `Esos están a ${r} o menos. Se piden los que están a ${r} o más.`], [1, 'Faltan los que están a la izquierda.']],
            por: `Son los que están a ${r} o más del ${n(c)}, para los dos lados.`
          })
        },
        {
          tipo: 'op', ini: [20, 0.5], rnd: () => [azar(10, 90), elegir(.2, .3, .4, .5)],
          make: (c, e) => ({
            q: `Una bolsa tiene que pesar ${c} kg, con un error de ${n(e)} kg como máximo. ¿Qué condición lo dice?`, ok: 0, ops: [m(`${v(`${x} − ${c}`)} ≤ ${n(e)}`), m(`${v(`${x} − ${n(e)}`)} ≤ ${c}`), m(`${v(`${x} + ${c}`)} ≤ ${n(e)}`)],
            pistas: ['¿Cuál es el centro? ¿Y el radio?', `El peso está a ${n(e)} o menos de ${c}.`],
            err: [[1, 'El centro y el radio están cambiados.'], [2, `Ahí el centro es −${c}.`]],
            por: `La distancia entre el peso y ${c} es ${n(e)} o menos: ${m(iv(+(c - e).toFixed(1), +(c + e).toFixed(1), 1, 1))}.`
          })
        },
        {
          tipo: 'txt', q: `Alguien resuelve ${m(`${pot(x, 2)} = 49`)} y contesta 7. ¿Está completo?`,
          modelo: 'No. Que el cuadrado sea 49 dice que x está a 7 del 0. Hay dos números así: 7 y −7. Los dos cumplen.',
          mirar: ['Encuentra también −7.', 'Lo explica con la distancia al 0 o probando.']
        }
      ]
    }
  ],

  diag: [
    { t: 'recta', q: `${m(`${raiz(19)} = 4,3588…`)} ¿Cuál es el orden correcto?`, ok: 1, ops: [m(`4,36 &lt; ${raiz(19)} &lt; 4,4`), m(`4,35 &lt; ${raiz(19)} &lt; 4,36`), m(`4,4 &lt; ${raiz(19)} &lt; 4,5`)], err: { 0: 'En los centésimos, 5 es menor que 6: la raíz queda antes de 4,36.', 2: 'En los décimos, 3 es menor que 4: la raíz queda antes de 4,4.' } },
    { t: 'recta', q: '¿Cuál de estos números es irracional?', ok: 2, ops: [raiz(81), '0,454545…', raiz(10)], err: { 0: 'Es 9: un entero.', 1: 'Se repite 45: se puede escribir como fracción.' } },
    { t: 'intervalos', q: `¿Qué intervalo es ${m(`−3 &lt; ${x} ≤ 2`)}?`, ok: 0, ops: [m(iv(-3, 2, 0, 1)), m(iv(-3, 2, 1, 0)), m(iv(-3, 2, 1, 1))], err: { 1: 'El 2 entra: lleva corchete. El −3 no.', 2: 'El −3 no entra: dice "menor", no "menor o igual".' } },
    { t: 'intervalos', q: `¿Qué números tiene ${m(iv(9, INF, 1, 0))}?`, ok: 1, ops: ['Los mayores que 9, sin el 9', 'El 9 y todos los mayores', 'Solo los enteros desde el 9'], err: { 0: 'El corchete incluye al 9.', 2: 'Un intervalo no tiene huecos: también está el 9,5.' } },
    { t: 'cotas', q: `Si ${m(`3,4 &lt; ${A} &lt; 3,5`)} y ${m(`1,2 &lt; ${B} &lt; 1,3`)}, ¿entre qué valores está ${m(`${A} + ${B}`)}?`, ok: 2, ops: ['4,6 y 4,7', '4,7 y 4,8', '4,6 y 4,8'], err: { 0: 'Las dos cotas de arriba suman 4,8.', 1: 'Las dos cotas de abajo suman 4,6.' } },
    { t: 'cotas', q: 'Un número está entre 8,31 y 8,34. ¿Qué cifras son seguras?', ok: 0, ops: ['8,3', '8,31', '8,34'], err: { 1: 'Los centésimos pueden ser otros: las cotas no coinciden ahí.', 2: 'Esa es la cota de arriba: el número es menor.' } },
    { t: 'union', q: `¿Cuánto da ${m(`${iv(0, 6, 1, 1)} ∩ ${iv(4, 9, 1, 1)}`)}?`, ok: 1, ops: [m(iv(0, 9, 1, 1)), m(iv(4, 6, 1, 1)), m(iv(6, 9, 1, 1))], err: { 0: 'Esa es la unión.', 2: 'El 8 no está en el primer intervalo.' } },
    { t: 'union', q: `¿Cuál de estos números está en ${m(`${iv(-INF, 1)} ∪ ${iv(5, INF)}`)}?`, ok: 2, ops: ['3', '1', '8'], err: { 0: 'El 3 queda en el hueco, entre 1 y 5.', 1: 'El paréntesis deja afuera al 1.' } },
    { t: 'entre', q: '¿Cuántos números racionales hay entre 6,1 y 6,2?', ok: 0, ops: ['Infinitos', 'Nueve', 'Ninguno'], err: { 1: 'Esos son 6,11 hasta 6,19. Entre 6,11 y 6,12 también hay.', 2: 'Por ejemplo, 6,15.' } },
    { t: 'entre', q: '¿Cuál de estos números es irracional y está entre 2 y 3?', ok: 1, ops: ['2,5', m(`2 + ${fr(raiz(2), 2)}`), m(`2 + ${raiz(2)}`)], err: { 0: 'Está entre los dos, pero es racional.', 2: `Es irracional, pero vale 3,41…: se pasa.` } },
    { t: 'modulo', q: `¿Qué conjunto es ${m(`${v(`${x} − 6`)} &lt; 2`)}?`, ok: 2, ops: [m(iv(-2, 2)), m(iv(-8, -4)), m(iv(4, 8))], err: { 0: 'Esos están a menos de 2 del 0. El centro es 6.', 1: 'El centro es 6, no −6.' } },
    { t: 'modulo', q: `Si ${m(`${pot(x, 2)} = 36`)}, ¿qué se puede asegurar?`, ok: 1, ops: [m(`${x} = 6`), m(`${x} = 6 o ${x} = −6`), m(`${x} = 18`)], err: { 0: '−6 también tiene cuadrado 36.', 2: 'Dividiste por 2. Elevar al cuadrado no es multiplicar por 2.' } }
  ],

  examen: [
    {
      temas: ['recta'], q: [`Tenés estos números: 3,31; ${raiz(11)}; ${m(fr(10, 3))}; 3,3166. Sabemos que ${m(`${raiz(11)} = 3,31662…`)}`, ['Ordenalos de menor a mayor.', '¿Cuáles son racionales?']],
      res: [`<b>a)</b> ${m('3,31 &lt; 3,3166')}; después ${raiz(11)}, que sigue con otro 2, y al final ${m(`${fr(10, 3)} = 3,333…`)}`, `<b>b)</b> 3,31; 3,3166 y ${m(fr(10, 3))}. ${raiz(11)} es irracional, porque 11 no es un cuadrado.`],
      si: 'Compara la primera cifra distinta.', no: `Decir que 3,3166 y ${raiz(11)} son iguales.`
    },
    {
      temas: ['intervalos', 'union'], q: [`Los conjuntos son ${m(`A = ${iv(-4, 3, 0, 1)}`)} y ${m(`B = ${iv(0, 5, 1, 0)}`)}.`, ['Dibujalos.', 'Calculá la intersección y la unión.', '¿Cuál es el número más grande de cada uno?']],
      res: ['<b>a)</b> A: círculo vacío en −4 y lleno en 3. B: lleno en 0 y vacío en 5.', `<b>b)</b> Intersección: ${m(iv(0, 3, 1, 1))}. Unión: ${m(iv(-4, 5, 0, 0))}.`, '<b>c)</b> En A es el 3. En B no hay: el 5 no está y siempre se puede encontrar uno más cercano a 5.'],
      si: 'Los corchetes de b están bien justificados.', no: 'En c, contestar 4,9.'
    },
    {
      temas: ['modulo', 'intervalos'], q: ['Una pileta tiene que estar a 27 °C, con una diferencia de 2 °C como máximo.', ['Escribí la condición con valor absoluto.', 'Escribila como intervalo.', '¿Qué temperaturas hacen sonar la alarma?']],
      res: [`<b>a)</b> ${m(`${v(`${x} − 27`)} ≤ 2`)}.`, `<b>b)</b> ${m(iv(25, 29, 1, 1))}.`, `<b>c)</b> Las que no cumplen: ${m(`${iv(-INF, 25)} ∪ ${iv(29, INF)}`)}.`],
      si: 'En c quedan dos tramos y los extremos no entran.', no: `En c, escribir solo ${m(iv(29, INF))}.`
    },
    {
      temas: ['modulo'], q: ['Resolvé y dibujá cada conjunto.', [m(`${v(`${x} + 4`)} &lt; 3`), m(`${v(`${x} − 2`)} = 6`), m(`${v(x)} ≥ 5`)]],
      res: [`<b>a)</b> Centro −4, radio 3: ${m(iv(-7, -1))}.`, '<b>b)</b> A 6 del 2: −4 y 8.', `<b>c)</b> A 5 o más del 0: ${m(`${iv(-INF, -5, 0, 1)} ∪ ${iv(5, INF, 1, 0)}`)}.`],
      si: 'Lee cada condición como una distancia.', no: 'En a, poner el centro en 4.'
    },
    {
      temas: ['cotas'], q: [`Los lados de un cantero rectangular miden ${m(`${raiz(13)} m`)} y ${m(`${raiz(17)} m`)}. Usá ${m('3,60 &lt; ' + raiz(13) + ' &lt; 3,61')} y ${m('4,12 &lt; ' + raiz(17) + ' &lt; 4,13')}.`, ['Acotá la suma de los dos lados.', 'Acotá el perímetro. ¿Qué cifras son seguras?']],
      res: [`<b>a)</b> ${m('3,60 + 4,12 = 7,72')} y ${m('3,61 + 4,13 = 7,74')}: está entre 7,72 y 7,74.`, `<b>b)</b> Es el doble: entre 15,44 y 15,48. Es seguro 15,4. El centésimo no se sabe.`],
      si: 'Suma por separado las cotas de abajo y las de arriba.', no: 'Dar un solo decimal como si fuera exacto.'
    },
    {
      temas: ['entre'], q: ['Trabajá entre 7,4 y 7,5.', ['Escribí un racional que esté en el medio.', 'Escribí un irracional y mostrá que está entre los dos.', '¿Se terminan los números entre 7,4 y 7,5?']],
      res: ['<b>a)</b> 7,45, el promedio.', `<b>b)</b> ${m(`7,4 + 0,1 · ${fr(raiz(2), 2)}`)}. Avanza menos de 0,1, porque ${m(fr(raiz(2), 2))} es menor que 1: vale 7,4707… Es irracional porque, si no, se podría despejar ${raiz(2)} como un racional.`, '<b>c)</b> No. Entre 7,4 y el número nuevo se puede repetir lo mismo, siempre.'],
      si: 'En b justifica que está entre los dos.', no: 'Dar 7,47 como irracional.'
    }
  ]
};
})();

CAPS[1].resumen = {
  recta: [
    ['Racional o irracional', 'Un racional se puede escribir como fracción: su decimal termina o se repite. Un irracional no: sus cifras siguen sin repetirse.', '0,625 termina y 0,333… se repite: son racionales.<br>{√(7) = 2,645751…} es irracional.', '', 'Todos juntos son los números reales.'],
    ['¿Cuál es mayor?', 'Leé los dos decimales de izquierda a derecha. En la primera cifra distinta, el que tiene la cifra más chica es el menor.', '2,642 y 2,645 son iguales hasta los centésimos. En los milésimos, 2 es menor que 5: {2,642 < 2,645}.', '', 'Entre negativos es al revés: {−2,645 < −2,642}.']
  ],
  intervalos: [
    ['Un tramo de la recta', 'Se escriben los dos extremos. El corchete deja entrar al extremo y el paréntesis lo deja afuera.', '[2; 6) son todos los números desde el 2, incluido, hasta el 6, sin el 6.', '[a; b]: {a ≤ x ≤ b}<br>(a; b): {a < x < b}<br>[a; b): {a ≤ x < b}', 'Entran todos, también los decimales. No solo los enteros.'],
    ['Un tramo que no termina', 'Se usa ∞ del lado que sigue para siempre.', 'Más de 5: (5; +∞).<br>A lo sumo 3: (−∞; 3].', '', '∞ no es un número: junto a él siempre va paréntesis.']
  ],
  cotas: [
    ['Encerrar un número', 'Cuando un decimal no termina, se dice entre qué valores está.', '{√(7) = 2,645…} está entre 2,64 y 2,65.', '', 'Esos dos valores se llaman cotas.'],
    ['Sumar y multiplicar cotas', 'Las de abajo van entre ellas y las de arriba también.', 'Si un número está entre 2,64 y 2,65 y otro entre 3,31 y 3,32, la suma está entre 5,95 y 5,97.', 'Si {a < x < b} y {c < y < d}:<br>{a + c < x + y < b + d}', 'Con positivos también vale para el producto.'],
    ['Qué cifras son seguras', 'Las que coinciden en las dos cotas.', 'Entre 5,95 y 5,97, es seguro 5,9.', '', '']
  ],
  union: [
    ['Los que están en los dos', 'Es la parte donde los tramos se superponen. Se llama intersección y se escribe ∩.', '[−1; 4) y (2; 7] coinciden de 2 a 4: {[−1; 4) ∩ (2; 7] = (2; 4)}.', '', 'Un extremo entra solo si está en los dos tramos.'],
    ['Los que están en alguno', 'Se junta todo lo marcado. Se llama unión y se escribe ∪.', '{[−1; 4) ∪ (2; 7] = [−1; 7]}', '', 'Si queda un hueco, se dejan los dos tramos separados por ∪.']
  ],
  entre: [
    ['Siempre hay otro', 'Entre dos números distintos hay infinitos racionales e infinitos irracionales, aunque estén muy cerca.', 'Entre 2 y 2,1 está 2,05. Entre 2 y 2,05 está 2,025. Y así sigue.', 'El del medio de {a} y {b} es {[a + b/2]}.', ''],
    ['Un irracional entre dos racionales', 'Desde el primero, avanzá una parte irracional del tramo.', 'Entre 5 y 5,2: {5 + 0,2 · [√(2)/2] = 5,1414…}', '{a + (b − a) · [√(2)/2]}', 'Se usa {[√(2)/2]} porque es irracional y está entre 0 y 1.']
  ],
  modulo: [
    ['El valor absoluto es una distancia', 'Dice cuánto le falta a un número para llegar al 0, sin importar de qué lado está.', '{|−6| = 6} y {|6| = 6}.', 'Si {a ≥ 0}, {|a| = a}.<br>Si {a < 0}, {|a| = −a}.', 'La distancia entre dos números es {|a − b|}.'],
    ['Cerca o lejos de un centro', 'Lo que se resta es el centro. Con "menos de" queda un tramo; con "más de", los dos de afuera.', '{|x − 4| < 3}: a menos de 3 del 4. Va de 1 a 7.<br>{|x − 4| > 3}: antes del 1 o después del 7.', '{|x − c| < r} es {(c − r; c + r)}.', 'En {|x + 2|} el centro es −2.'],
    ['Cuadrados iguales', 'Dos números con el mismo cuadrado son iguales u opuestos.', 'Si {x^2 = 49}, {x} es 7 o −7.', 'Si {a^2 = b^2}, entonces {a = b} o {a = −b}.', '']
  ]
};
CAPS[1].figs = { recta: 0, intervalos: 0, union: 0, modulo: 1 };
