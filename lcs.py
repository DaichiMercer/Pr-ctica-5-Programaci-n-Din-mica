from functools import cache
 
 
def ingenua(primera, segunda):
    def resolver(filas, columnas):
        if filas == 0 or columnas == 0:
            return 0
        if primera[filas - 1] != segunda[columnas - 1]:
            return 0
        return 1 + resolver(filas - 1, columnas - 1)

    mejor = 0
    for D in range(1, len(primera) + 1):
        for DM in range(1, len(segunda) + 1):
            mejor = max(mejor, resolver(D, DM))
    return mejor


def memoizacion(primera, segunda):
    @cache
    def resolver(filas, columnas):
        if filas == 0 or columnas == 0:
            return 0
        if primera[filas - 1] != segunda[columnas - 1]:
            return 0
        return 1 + resolver(filas - 1, columnas - 1)

    mejor = 0
    for D in range(1, len(primera) + 1):
        for DM in range(1, len(segunda) + 1):
            mejor = max(mejor, resolver(D, DM))
    return mejor


def tabulacion(primera, segunda):
    tabla = [[0] * (len(segunda) + 1) for D in range(len(primera) + 1)]
    mejor = 0
    for D in range(1, len(primera) + 1):
        for DM in range(1, len(segunda) + 1):
            if primera[D - 1] == segunda[DM - 1]:
                tabla[D][DM] = 1 + tabla[D - 1][DM - 1]
                mejor = max(mejor, tabla[D][DM])
    return mejor
