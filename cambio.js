function ingenua(monedas, monto) {
    function resolver(restante) {
        if (restante === 0) return 0
        let mejor = Infinity
        for (const D of monedas) {
            if (D <= restante) mejor = Math.min(mejor, 1 + resolver(restante - D))
        }
        return mejor
    }

    return resolver(monto)
}

function memoizacion(monedas, monto) {
    const memoria = new Map()

    function resolver(restante) {
        const clave = restante
        if (!memoria.has(clave)) memoria.set(clave, calcular(restante))
        return memoria.get(clave)
    }

    function calcular(restante) {
        if (restante === 0) return 0
        let mejor = Infinity
        for (const D of monedas) {
            if (D <= restante) mejor = Math.min(mejor, 1 + resolver(restante - D))
        }
        return mejor
    }

    return resolver(monto)
}

function tabulacion(monedas, monto) {
    const tabla = Array(monto + 1).fill(Infinity)
    tabla[0] = 0
    for (let D = 1; D <= monto; D++) {
        for (const DM of monedas) {
            if (DM <= D) tabla[D] = Math.min(tabla[D], 1 + tabla[D - DM])
        }
    }
    return tabla[monto]
}

module.exports = { ingenua, memoizacion, tabulacion }
