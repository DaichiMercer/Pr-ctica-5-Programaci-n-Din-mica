function ingenua(pesos, valores, capacidad) {
    function resolver(cantidad, libre) {
        if (cantidad === 0) return 0
        const indice = cantidad - 1
        const excluir = resolver(indice, libre)
        if (pesos[indice] > libre) return excluir
        const incluir = valores[indice] + resolver(indice, libre - pesos[indice])
        return Math.max(incluir, excluir)
    }

    return resolver(pesos.length, capacidad)
}

function memoizacion(pesos, valores, capacidad) {
    const memoria = new Map()

    function resolver(cantidad, libre) {
        const clave = cantidad * (capacidad + 1) + libre
        if (!memoria.has(clave)) memoria.set(clave, calcular(cantidad, libre))
        return memoria.get(clave)
    }

    function calcular(cantidad, libre) {
        if (cantidad === 0) return 0
        const indice = cantidad - 1
        const excluir = resolver(indice, libre)
        if (pesos[indice] > libre) return excluir
        const incluir = valores[indice] + resolver(indice, libre - pesos[indice])
        return Math.max(incluir, excluir)
    }

    return resolver(pesos.length, capacidad)
}

function tabulacion(pesos, valores, capacidad) {
    const tabla = Array.from({ length: pesos.length + 1 }, () => Array(capacidad + 1).fill(0))
    for (let D = 1; D <= pesos.length; D++) {
        const peso = pesos[D - 1]
        for (let DM = 0; DM <= capacidad; DM++) {
            tabla[D][DM] = tabla[D - 1][DM]
            if (peso <= DM) {
                const incluir = valores[D - 1] + tabla[D - 1][DM - peso]
                tabla[D][DM] = Math.max(tabla[D][DM], incluir)
            }
        }
    }
    return tabla[pesos.length][capacidad]
}

module.exports = { ingenua, memoizacion, tabulacion }
