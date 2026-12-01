from functools import cache
 
 
def ingenua(pesos, valores, capacidad):
    def resolver(cantidad, libre):
        if cantidad == 0:
            return 0
        indice = cantidad - 1
        mejor = resolver(indice, libre)
        if pesos[indice] <= libre:
            incluir = valores[indice] + resolver(indice, libre - pesos[indice])
            mejor = max(mejor, incluir)
        return mejor

    return resolver(len(pesos), capacidad)


def memoizacion(pesos, valores, capacidad):
    @cache
    def resolver(cantidad, libre):
        if cantidad == 0:
            return 0
        indice = cantidad - 1
        mejor = resolver(indice, libre)
        if pesos[indice] <= libre:
            incluir = valores[indice] + resolver(indice, libre - pesos[indice])
            mejor = max(mejor, incluir)
        return mejor

    return resolver(len(pesos), capacidad)


def tabulacion(pesos, valores, capacidad):
    tabla = [[0] * (capacidad + 1) for D in range(len(pesos) + 1)]
    for D in range(1, len(pesos) + 1):
        peso = pesos[D - 1]
        valor = valores[D - 1]
        for DM in range(capacidad + 1):
            tabla[D][DM] = tabla[D - 1][DM]
            if peso <= DM:
                incluir = valor + tabla[D - 1][DM - peso]
                tabla[D][DM] = max(tabla[D][DM], incluir)
    return tabla[-1][-1]
