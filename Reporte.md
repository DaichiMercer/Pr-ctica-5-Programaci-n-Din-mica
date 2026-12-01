# Práctica 5. Programación dinámica

**Análisis y Diseño de Algoritmos**

Las 12 implementaciones alcanzaron el óptimo esperado en los 24 casos de prueba. Para reproducir el experimento, desde la carpeta del repositorio ejecuta `node pruebas.js` con Node.js. Cada módulo exporta las funciones `ingenua`, `memoizacion` y `tabulacion`.

## Problemas y optimalidad

- **[Mochila 0/1](mochila.js).** Recibe listas correspondientes de pesos enteros positivos y valores, y una capacidad entera no negativa. Devuelve el mayor valor alcanzable. Para cada objeto se compara excluirlo con incluirlo si cabe. Al incluirlo se suma su valor al óptimo de los objetos anteriores con la capacidad restante. Estas opciones cubren todas las selecciones legales y pasar al objeto anterior impide usarlo dos veces. Con cero objetos se obtiene cero.
- **[Cambio](cambio.js).** Recibe monedas de denominación entera positiva y un monto entero no negativo. Cada moneda puede repetirse. Se prueba cada denominación que cabe como última pieza y se escoge el menor costo del resto más una moneda. Toda solución positiva tiene una última pieza, así que este mínimo contempla la mejor solución. El monto cero requiere cero piezas. Un monto imposible devuelve `Infinity`.
- **[Subsecuencia común más larga, LCSq](lcsq.js).** Devuelve la longitud óptima permitiendo saltos. Si coinciden los últimos caracteres de los prefijos, una solución óptima puede usar esa pareja y extender en uno el óptimo de los prefijos anteriores. Si difieren, cualquier solución omite al menos uno de esos extremos. Se toma el máximo de las dos opciones. Un prefijo vacío da cero.
- **[Subcadena común más larga, LCS](lcs.js).** Devuelve la longitud óptima de un segmento continuo. Cada estado guarda la longitud de la racha que termina en dos posiciones concretas. Una coincidencia prolonga la diagonal anterior y una diferencia deja la racha en cero. El máximo de todos los finales cubre todas las subcadenas posibles, incluso una que termine en medio de ambos textos.

## Casos de prueba

| Casos | Entrada | Justificación del resultado esperado |
|---|---|---|
| M1 | Pesos 10, 20 y 30, valores 60, 100 y 120, capacidad 50 | Tomar los últimos dos da 220. Las otras parejas dan 160 y 180 y los tres juntos exceden la capacidad |
| M2 y M3 | Un objeto de peso 3 y valor 7 con capacidad 6. Luego uno de peso 1 y valor 9 con capacidad 0 | M2 debe dar 7 porque solo existe una pieza. M3 da 0 |
| C1 | Monedas 1, 3 y 4, monto 6 | Elegir primero 4 lleva a 4+1+1. Con 3+3 bastan dos y ninguna pieza vale 6 |
| C2 y C3 | Monedas 4 y 6 para monto 7. Monedas 2 y 5 para monto 0 | Una suma de pares jamás da 7. Para cero hacen falta cero piezas |
| Q1 y L1 | AXBYC y ABC | ABC aparece en orden. X e Y interrumpen ambas parejas consecutivas, por eso LCSq da 3 y LCS da 1 |
| Q2 y L2 | Cadena vacía y ABC | Longitud 0 en ambos problemas |
| Q3 y L3 | ABC y XYZ para Q3. xABCy y zABCw para L3 | Q3 carece de letras comunes. La mejor subcadena de L3 es ABC y termina antes del final |
| M-n | n objetos de peso y valor 1, capacidad n/2 | Caben exactamente n/2 objetos |
| C-n | Monedas 1, 2 y 4 para montos 12, 18 y 24 | Cada pieza aporta hasta 4. Para 18 bastan cuatro monedas de 4 y una de 2. Los otros montos son múltiplos de 4 |
| Q-n | n letras A frente a n letras B | El óptimo es 0. Cada desacuerdo abre dos ramas en la versión ingenua |
| L-n | Dos cadenas de n letras A | La mejor racha ocupa toda la cadena y las diagonales largas provocan trabajo repetido |

## Resultados

El [programa de pruebas](pruebas.js) hizo una llamada de calentamiento y siete mediciones por caso y método, en Windows con Node.js v24.21.0. Los tiempos son medianas en microsegundos (µs), medidos con `process.hrtime.bigint()`. Cada ejecución empezó con memoria o tabla nueva. La verificación y la impresión quedaron fuera del intervalo medido.

| Caso | Optimo | Ingenua | Memoizacion | Tabulacion |
|---|---:|---:|---:|---:|
| M1 | 220 | 1.5 | 3.8 | 10.7 |
| M2 | 7 | 0.2 | 0.5 | 1.3 |
| M3 | 0 | 0.2 | 0.3 | 1.0 |
| C1 | 2 | 3.6 | 2.8 | 2.1 |
| C2 | imposible | 0.5 | 0.7 | 1.5 |
| C3 | 0 | 0.1 | 0.2 | 0.2 |
| Q1 | 3 | 1.1 | 2.3 | 3.2 |
| L1 | 1 | 1.5 | 3.0 | 2.3 |
| Q2 | 0 | 0.2 | 0.3 | 0.7 |
| L2 | 0 | 0.1 | 0.2 | 0.9 |
| Q3 | 0 | 1.2 | 1.8 | 1.9 |
| L3 | 3 | 1.5 | 3.6 | 2.2 |
| M-10 | 5 | 17.1 | 7.3 | 2.4 |
| M-14 | 7 | 156.6 | 10.4 | 3.4 |
| M-18 | 9 | 2503.2 | 14.1 | 5.3 |
| C-12 | 3 | 130.2 | 3.9 | 2.7 |
| C-18 | 5 | 318.3 | 5.7 | 3.9 |
| C-24 | 6 | 7510.9 | 2.9 | 1.3 |
| Q-6 | 0 | 14.2 | 6.8 | 3.9 |
| Q-8 | 0 | 203.7 | 7.7 | 5.7 |
| Q-10 | 0 | 2396.7 | 6.2 | 2.9 |
| L-12 | 12 | 23.9 | 28.7 | 11.4 |
| L-24 | 24 | 47.7 | 53.3 | 11.1 |
| L-48 | 48 | 372.3 | 194.4 | 71.9 |

## Complejidad en el peor caso

Cada celda indica tiempo y espacio auxiliar, en ese orden. En mochila, n es el número de objetos y W la capacidad. En cambio, k es el número de denominaciones, M el monto y h el cociente entero entre M y la moneda menor. Para las cadenas, m y n son sus longitudes. Se incluye la pila de llamadas y se supone costo promedio constante por acceso al mapa. Las expresiones de la tabla consideran tamaños positivos y k ≥ 2.

| Problema | Ingenua | Memoización | Tabulación |
|---|---|---|---|
| Mochila | O(2ⁿ) / O(n) | O(nW) / O(nW) | O(nW) / O(nW) |
| Cambio | O(k^(h+1)) / O(h+1) | O(kM) / O(M) | O(kM) / O(M) |
| LCSq | O(2^(m+n)) / O(m+n) | O(mn) / O(mn) | O(mn) / O(mn) |
| LCS | O(mn·min(m,n)) / O(min(m,n)) | O(mn) / O(mn) | O(mn) / O(mn) |

En cambio ingenuo la profundidad máxima es h y cada llamada revisa hasta k monedas. En LCS ingenua se prueban mn finales y cada uno puede retroceder hasta min(m,n) posiciones por la diagonal. En mochila y cambio el costo de la tabla depende del valor numérico de W o M, por eso se habla de tiempo seudopolinomial.

## Conclusiones

En M1, con solo tres objetos, la recursión ingenua tardó 1.5 µs y la tabulación 10.7 µs. Construir una tabla completa cuesta tiempo aun cuando haya pocas decisiones. En M-18 se invirtió el resultado. La ingenua tardó 2503.2 µs y la tabla 5.3 µs porque muchas selecciones dejaban la misma capacidad y los mismos objetos pendientes.

En Q-10 no habia un solo caracter común, pero la ingenua dedicó 2396.7 µs a explorar prefijos repetidos. En L-48, donde las dos cadenas eran idénticas, guardar las rachas redujo la mediana de 372.3 a 194.4 µs y llenar la tabla tomó 71.9 µs. La respuesta óptima se conservó en todos los casos. Los tiempos concretos pueden variar con el equipo y el calentamiento del motor de JavaScript.
