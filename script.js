function Calcular() {
    let distancia = parseFloat(document.getElementById("distancia").value)
    let consumo = parseFloat(document.getElementById("consumo").value)
    let preco = parseFloat(document.getElementById("preco").value)
    let passageiros = parseInt(document.getElementById("passageiros").value)
    let litros = distancia / consumo;
    let custoLitros = preco * litros;
    let custoPessoas = custoLitros / passageiros;
    document.getElementById("resultado_gasolina_litros").innerText = litros.toFixed(2);
    document.getElementById("resultado_custo").innerText = custoLitros.toFixed(2);
    document.getElementById("resultado_custo_pessoa").innerText = custoPessoas.toFixed(2);
}
