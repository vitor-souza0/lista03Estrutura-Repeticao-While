// 4) Leia 5 números inteiros usando while e exiba a média aritmética
let acumuladora = 0;
let contadora = 0;

while (contadora < 5) {
    const input = prompt(`Digite o ${contadora + 1}º número (inteiro):`);
    const numero = parseInt(input, 10);

    if (isNaN(numero)) {
        alert('Entrada inválida. Digite um número inteiro.');
        continue;
    }

    acumuladora += numero;
    contadora++;
}

const media = acumuladora / 5;
console.log('A média dos números digitados é: ' + media);