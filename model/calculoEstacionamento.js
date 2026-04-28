function calcularValorPorCarro(horas = []) {

    const VALOR_PRIMEIRA_HORA = 10
    const VALOR_ADICIONAL = 5
    let faturamentoTotal = 0

    horas.forEach(function (horaDentroArray) {
        // console.log(horaDentroArray)
        if (horaDentroArray <= 0) {
            return
        }
        let valorCarro = VALOR_PRIMEIRA_HORA

        if (horaDentroArray > 1) {
            valorCarro += (horaDentroArray - 1) * VALOR_ADICIONAL
        }
        faturamentoTotal += valorCarro
    })
    console.log(`Fechamento total do caixa: ${faturamentoTotal}`)

}
calcularValorPorCarro([1, 5, 6, 8, 9, 10, 10, 3, 5, 6, 2, 8])