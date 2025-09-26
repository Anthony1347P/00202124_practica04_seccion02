function ordenar(lista) {
    const copia = [...lista]
    for (let i = 0; i < copia.length; i++) {
        for (let j = 0; j < copia.length - i - 1; j++) {
            if (copia[j] > copia[j + 1]) {
                let aux = copia[j]
                copia[j] = copia[j + 1]
                copia[j + 1] = aux
            }
        }
    }
    return copia
}

console.log(ordenar([14,23,99,874,93,12]))

function esPar(num) {
    return num % 2 === 0
}

console.log(esPar(7))

function calcularDiasCrecimiento(crece, disminuye, meta){
    let nivel = 0
    let dias = 0
    while(nivel < meta){
        nivel += crece
        dias++
        if(nivel >= meta) {return dias}
        nivel -= disminuye
    }
    return dias
}

console.log(calcularDiasCrecimiento(5,3,20))