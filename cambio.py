from functools import cache
from math import inf
 

def ingenua(monedas, monto):
    def resolver(restante):
        if restante == 0:
            return 0
        mejor = inf
        for D in monedas:
            if D <= restante:
                mejor = min(mejor, 1 + resolver(restante - D))
        return mejor

    minimo = resolver(monto)
    return None if minimo == inf else minimo


def memoizacion(monedas, monto):
    @cache
    def resolver(restante):
        if restante == 0:
            return 0
        mejor = inf
        for D in monedas:
            if D <= restante:
                mejor = min(mejor, 1 + resolver(restante - D))
        return mejor

    minimo = resolver(monto)
    return None if minimo == inf else minimo


def tabulacion(monedas, monto):
    tabla = [0] + [inf] * monto
    for D in range(1, monto + 1):
        for DM in monedas:
            if DM <= D:
                tabla[D] = min(tabla[D], 1 + tabla[D - DM])
    return None if tabla[monto] == inf else tabla[monto]
