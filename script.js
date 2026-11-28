const inputPeso = document.getElementById('peso');
const inputAltura = document.getElementById('altura');
const btnCalcular = document.getElementById('btnCalcular');
const divResultado = document.getElementById('resultado');
const textoResultado = document.getElementById('textoResultado');

// Função JavaScript que faz o calculo de IMC
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

// Evento de clique no botão
btnCalcular.addEventListener('click', function() {
    // Variáveis pegando os valores digitados
    let peso = parseFloat(inputPeso.value);
    let altura = parseFloat(inputAltura.value);

    // Validação básica
    if (!peso || !altura || peso <= 0 || altura <= 0) {
        alert("Por favor, preencha o peso e a altura corretamente!");
        return;
    }

    // Chamando a função de cálculo
    let imc = calcularIMC(peso, altura);
    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else {
        classificacao = "Obesidade";
    }

    // Alterando o conteúdo da página dinamicamente (DOM)
    divResultado.classList.remove('hidden');
    textoResultado.innerHTML = `Seu IMC é <strong>${imc.toFixed(2)}</strong> (${classificacao}).`;
});