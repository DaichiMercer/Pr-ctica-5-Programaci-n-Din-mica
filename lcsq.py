from functools import cache
 
 
def ingenua(primera, segunda):
    def resolver(filas, columnas):
        if filas == 0 or columnas == 0:
            return 0
        if primera[filas - 1] == segunda[columnas - 1]:
            return 1 + resolver(filas - 1, columnas - 1)
        return max(resolver(filas - 1, columnas), resolver(filas, columnas - 1))

    return resolver(len(primera), len(segunda))


def memoizacion(primera, segunda):
    @cache
    def resolver(filas, columnas):
        if filas == 0 or columnas == 0:
            return 0
        if primera[filas - 1] == segunda[columnas - 1]:
            return 1 + resolver(filas - 1, columnas - 1)
        return max(resolver(filas - 1, columnas), resolver(filas, columnas - 1))

    return resolver(len(primera), len(segunda))


def tabulacion(primera, segunda):
    tabla = [[0] * (len(segunda) + 1) for D in range(len(primera) + 1)]
    for D in range(1, len(primera) + 1):
        for DM in range(1, len(segunda) + 1):
            if primera[D - 1] == segunda[DM - 1]:
                tabla[D][DM] = 1 + tabla[D - 1][DM - 1]
            else:
                tabla[D][DM] = max(tabla[D - 1][DM], tabla[D][DM - 1])
    return tabla[-1][-1]
