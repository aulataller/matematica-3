// Los 14 capítulos: nombre, qué capítulos anteriores usa cada uno y de qué trata (como en el índice del libro).
const LIBRO = {
  n: 3, titulo: 'Matemática 3',
  bloques: [['Bloque I', 'Números reales y álgebra', [1, 2, 3]], ['Bloque II', 'Funciones y ecuaciones', [4, 5, 6, 7]], ['Bloque III', 'Geometría', [8, 9, 10, 11]], ['Bloque IV', 'Datos y azar', [12, 13, 14]]],
  caps: {
    1: ['Números reales', [], 'Intervalos, valor absoluto y operaciones'],
    2: ['Radicales y exponente fraccionario', [1]],
    3: ['Expresiones algebraicas', [], 'Factorización, patrones y demostraciones'],
    4: ['Estudio de funciones', [1], 'Dominio, ceros y crecimiento'],
    5: ['Sistemas e inecuaciones con dos variables', []],
    6: ['Función cuadrática', [3, 4], 'La parábola y su vértice'],
    7: ['Ecuaciones cuadráticas', [3, 6], 'Fórmula resolvente y discriminante'],
    8: ['Isometrías', [], 'Traslación, simetría y rotación'],
    9: ['Circunferencia', [8], 'Ángulos, puntos notables y tangentes'],
    10: ['Homotecia y semejanza', [8], 'Áreas y volúmenes'],
    11: ['Trigonometría', [2, 10], 'Seno, coseno y tangente'],
    12: ['Estadística', [], 'Cuartiles y diagramas de caja'],
    13: ['Combinatoria y binomio de Newton', [3]],
    14: ['Probabilidad condicional e independencia', [13]]
  }
};
