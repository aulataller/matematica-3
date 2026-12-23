// Los 14 capítulos: título, bloque y qué capítulos anteriores usa cada uno.
const LIBRO = {
  n: 3, titulo: 'Matemática 3',
  bloques: [['Bloque I', 'Números reales y álgebra', [1, 2, 3]], ['Bloque II', 'Funciones y ecuaciones', [4, 5, 6, 7]], ['Bloque III', 'Geometría', [8, 9, 10, 11]], ['Bloque IV', 'Datos y azar', [12, 13, 14]]],
  caps: {
    1: ['Números reales', []], 2: ['Radicales y exponente fraccionario', [1]], 3: ['Expresiones algebraicas', []],
    4: ['Estudio de funciones', [1]], 5: ['Sistemas e inecuaciones', []], 6: ['Función cuadrática', [3, 4]], 7: ['Ecuaciones cuadráticas', [3, 6]],
    8: ['Isometrías', []], 9: ['Circunferencia', [8]], 10: ['Homotecia y semejanza', [8]], 11: ['Trigonometría', [2, 10]],
    12: ['Cuartiles y diagramas de caja', []], 13: ['Combinatoria', [3]], 14: ['Probabilidad condicional', [13]]
  }
};
