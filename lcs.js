function ingenua(primera, segunda) {
    function resolver(fila, columna) {
        if (fila === 0 || columna === 0) return 0
        if (primera[fila - 1] !== segunda[columna - 1]) return 0
        return 1 + resolver(fila - 1, columna - 1)
    }

    let mejor = 0
    for (let D = 1; D <= primera.length; D++) {
        for (let DM = 1; DM <= segunda.length; DM++) {
            mejor = Math.max(mejor, resolver(D, DM))
        }
    }
    return mejor
}

function memoizacion(primera, segunda) {
    const memoria = new Map()

    function resolver(fila, columna) {
        const clave = fila * (segunda.length + 1) + columna
        if (!memoria.has(clave)) memoria.set(clave, calcular(fila, columna))
        return memoria.get(clave)
    }

    function calcular(fila, columna) {
        if (fila === 0 || columna === 0) return 0
        if (primera[fila - 1] !== segunda[columna - 1]) return 0
        return 1 + resolver(fila - 1, columna - 1)
    }

    let mejor = 0
    for (let D = 1; D <= primera.length; D++) {
        for (let DM = 1; DM <= segunda.length; DM++) {
            mejor = Math.max(mejor, resolver(D, DM))
        }
    }
    return mejor
}

function tabulacion(primera, segunda) {
    const tabla = Array.from({ length: primera.length + 1 }, () => Array(segunda.length + 1).fill(0))
    let mejor = 0
    for (let D = 1; D <= primera.length; D++) {
        for (let DM = 1; DM <= segunda.length; DM++) {
            if (primera[D - 1] === segunda[DM - 1]) {
                tabla[D][DM] = 1 + tabla[D - 1][DM - 1]
                mejor = Math.max(mejor, tabla[D][DM])
            }
        }
    }
    return mejor
}

module.exports = { ingenua, memoizacion, tabulacion }
