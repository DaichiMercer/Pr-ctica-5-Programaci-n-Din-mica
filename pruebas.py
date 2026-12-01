from statistics import median
from time import perf_counter_ns
 
import cambio
import lcs
import lcsq
import mochila


def casos():
    yield "M1", mochila, ([10, 20, 30], [60, 100, 120], 50), 220
    yield "M2", mochila, ([3], [7], 6), 7
    yield "M3", mochila, ([1], [9], 0), 0
    yield "C1", cambio, ([1, 3, 4], 6), 2
    yield "C2", cambio, ([4, 6], 7), None
    yield "C3", cambio, ([2, 5], 0), 0
    yield "Q1", lcsq, ("AXBYC", "ABC"), 3
    yield "L1", lcs, ("AXBYC", "ABC"), 1
    yield "Q2", lcsq, ("", "ABC"), 0
    yield "L2", lcs, ("", "ABC"), 0
    yield "Q3", lcsq, ("ABC", "XYZ"), 0
    yield "L3", lcs, ("xABCy", "zABCw"), 3
    for D in (10, 14, 18):
        yield f"M-{D}", mochila, ([1] * D, [1] * D, D // 2), D // 2
    for D in (12, 18, 24):
        yield f"C-{D}", cambio, ([1, 2, 4], D), D // 4 + (D % 4) // 2
    for D in (6, 8, 10):
        yield f"Q-{D}", lcsq, ("A" * D, "B" * D), 0
    for D in (12, 24, 48):
        yield f"L-{D}", lcs, ("A" * D, "A" * D), D


def medir(funcion, argumentos, esperado):
    muestras = []
    for D in range(7):
        inicio = perf_counter_ns()
        resultado = funcion(*argumentos)
        muestras.append((perf_counter_ns() - inicio) / 1000)
        if resultado != esperado:
            raise AssertionError((funcion.__module__, argumentos, esperado, resultado))
    return median(muestras)


if __name__ == "__main__":
    print("| Caso | Optimo | Ingenua | Memoizacion | Tabulacion |")
    print("|---|---:|---:|---:|---:|")
    for D in casos():
        nombre, problema, argumentos, esperado = D
        tiempos = []
        for DM in (problema.ingenua, problema.memoizacion, problema.tabulacion):
            tiempos.append(medir(DM, argumentos, esperado))
        valor = "imposible" if esperado is None else esperado
        print(f"| {nombre} | {valor} | {tiempos[0]:.1f} | {tiempos[1]:.1f} | {tiempos[2]:.1f} |")
