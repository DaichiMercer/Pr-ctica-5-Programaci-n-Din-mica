# Práctica 5. Programación dinámica

**Análisis y Diseño de Algoritmos**

Las 12 implementaciones alcanzaron el óptimo esperado en los 24 casos de prueba. Para reproducir el experimento, desde la carpeta del repositorio ejecuta `python pruebas.py` con Python 3.9 o posterior. Cada módulo exporta las funciones `ingenua`, `memoizacion` y `tabulacion`.

## Problemas y optimalidad

- **[Mochila 0/1](mochila.py).** Recibe listas correspondientes de pesos enteros positivos y valores, y una capacidad entera no negativa. Devuelve el mayor valor alcanzable. Para cada objeto se compara excluirlo con incluirlo si cabe. Al incluirlo se suma su valor al óptimo de los objetos anteriores con la capacidad restante. Estas opciones cubren todas las selecciones legales y pasar al objeto anterior impide usarlo dos veces. Con cero objetos se obtiene cero.
- **[Cambio](cambio.py).** Recibe monedas de denominación entera positiva y un monto entero no negativo. Cada moneda puede repetirse. Se prueba cada denominación que cabe como última pieza y se escoge el menor costo del resto más una moneda. Toda solución positiva tiene una última pieza, así que este mínimo contempla la mejor solución. El monto cero requiere cero piezas. Un monto imposible devuelve `None`.
- **[Subsecuencia común más larga, LCSq](lcsq.py).** Devuelve la longitud óptima permitiendo saltos. Si coinciden los últimos caracteres de los prefijos, una solución óptima puede usar esa pareja y extender en uno el óptimo de los prefijos anteriores. Si difieren, cualquier solución omite al menos uno de esos extremos. Se toma el máximo de las dos opciones. Un prefijo vacío da cero.
- **[Subcadena común más larga, LCS](lcs.py).** Devuelve la longitud óptima de un segmento continuo. Cada estado guarda la longitud de la racha que termina en dos posiciones concretas. Una coincidencia prolonga la diagonal anterior y una diferencia deja la racha en cero. El máximo de todos los finales cubre todas las subcadenas posibles, incluso una que termine en medio de ambos textos.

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

El [programa de pruebas](pruebas.py) ejecutó siete veces cada combinación de caso y método con Python 3.12.14 en Windows. La tabla presenta la mediana en microsegundos (µs), medida con `perf_counter_ns()`. Cada llamada construye su propia memoria o tabla. La comparación con el óptimo y la impresión quedan fuera del tiempo medido.

| Caso | Optimo | Ingenua | Memoizacion | Tabulacion |
|---|---:|---:|---:|---:|
| M1 | 220 | 3.2 | 5.4 | 18.9 |
| M2 | 7 | 0.5 | 2.8 | 1.4 |
| M3 | 0 | 0.4 | 2.0 | 0.6 |
| C1 | 2 | 4.7 | 4.9 | 2.3 |
| C2 | imposible | 0.8 | 2.9 | 1.6 |
| C3 | 0 | 0.3 | 1.6 | 0.4 |
| Q1 | 3 | 1.9 | 4.1 | 3.6 |
| L1 | 1 | 3.8 | 7.0 | 2.5 |
| Q2 | 0 | 0.2 | 1.7 | 0.4 |
| L2 | 0 | 0.4 | 1.7 | 0.4 |
| Q3 | 0 | 4.6 | 5.5 | 2.4 |
| L3 | 3 | 6.0 | 9.6 | 2.9 |
| M-10 | 5 | 159.0 | 17.3 | 11.2 |
| M-14 | 7 | 2461.5 | 29.4 | 19.9 |
| M-18 | 9 | 39951.9 | 105.8 | 54.7 |
| C-12 | 3 | 365.9 | 14.0 | 8.1 |
| C-18 | 5 | 8092.9 | 20.2 | 12.2 |
| C-24 | 6 | 189079.8 | 16.6 | 8.9 |
| Q-6 | 0 | 197.6 | 16.5 | 7.3 |
| Q-8 | 0 | 2990.0 | 29.8 | 12.0 |
| Q-10 | 0 | 42261.5 | 36.8 | 18.9 |
| L-12 | 12 | 156.1 | 95.4 | 26.1 |
| L-24 | 24 | 577.3 | 211.9 | 98.2 |
| L-48 | 48 | 4291.4 | 944.3 | 373.0 |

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

En M1, con tres objetos, la recursión ingenua tardó 3.2 µs y la tabulación 18.9 µs. Para M-18 las tres versiones obtuvieron un valor de 9, pero repetir los mismos subproblemas elevó el tiempo de la ingenua a 39 951.9 µs. La memoización tardó 105.8 µs y la tabulación 54.7 µs.

En Q-10 no habia letras comunes. La ingenua recorrió ambas ramas de cada desacuerdo y tardó 42 261.5 µs, mientras que guardar los resultados de los prefijos redujo la mediana a 36.8 µs. En L-48 sí hubo coincidencias largas. La tabla calculó cada racha una sola vez y obtuvo longitud 48 en 373.0 µs. Los tiempos dependen del equipo, pero los valores esperados se pueden verificar en cualquier ejecución.
