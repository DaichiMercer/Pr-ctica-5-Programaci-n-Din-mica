const assert = require("node:assert/strict")
const mochila = require("./mochila")
const cambio = require("./cambio")
const lcsq = require("./lcsq")
const lcs = require("./lcs")

const casos = [
    ["M1", mochila, [[10, 20, 30], [60, 100, 120], 50], 220],
    ["M2", mochila, [[3], [7], 6], 7],
    ["M3", mochila, [[1], [9], 0], 0],
    ["C1", cambio, [[1, 3, 4], 6], 2],
    ["C2", cambio, [[4, 6], 7], Infinity],
    ["C3", cambio, [[2, 5], 0], 0],
    ["Q1", lcsq, ["AXBYC", "ABC"], 3],
    ["L1", lcs, ["AXBYC", "ABC"], 1],
    ["Q2", lcsq, ["", "ABC"], 0],
    ["L2", lcs, ["", "ABC"], 0],
    ["Q3", lcsq, ["ABC", "XYZ"], 0],
    ["L3", lcs, ["xABCy", "zABCw"], 3]
]

for (const D of [10, 14, 18]) {
    const unos = Array(D).fill(1)
    casos.push(["M-" + D, mochila, [unos, unos, D / 2], D / 2])
}
for (const D of [12, 18, 24]) {
    casos.push(["C-" + D, cambio, [[1, 2, 4], D], Math.ceil(D / 4)])
}
for (const D of [6, 8, 10]) {
    casos.push(["Q-" + D, lcsq, ["A".repeat(D), "B".repeat(D)], 0])
}
for (const D of [12, 24, 48]) {
    casos.push(["L-" + D, lcs, ["A".repeat(D), "A".repeat(D)], D])
}

function medir(funcion, argumentos, esperado, caso) {
    assert.equal(funcion(...argumentos), esperado, caso)
    const muestras = []
    for (let D = 0; D < 7; D++) {
        const inicio = process.hrtime.bigint()
        const resultado = funcion(...argumentos)
        muestras.push(Number(process.hrtime.bigint() - inicio) / 1000)
        assert.equal(resultado, esperado, caso)
    }
    muestras.sort((a, b) => a - b)
    return muestras[3].toFixed(1)
}

console.log("| Caso | Optimo | Ingenua | Memoizacion | Tabulacion |")
console.log("|---|---:|---:|---:|---:|")
for (const D of casos) {
    const [nombre, problema, argumentos, esperado] = D
    const tiempos = []
    for (const DM of [problema.ingenua, problema.memoizacion, problema.tabulacion]) {
        tiempos.push(medir(DM, argumentos, esperado, nombre))
    }
    const valor = esperado === Infinity ? "imposible" : esperado
    console.log([nombre, valor, ...tiempos].join(" | ").replace(/^/, "| ") + " |")
}
