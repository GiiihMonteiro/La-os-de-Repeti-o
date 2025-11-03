// LAÇOS DE REPETÇÕES

/*Os laços de repetição são comandos utilizados para executar instruções mais de uma vez, ou seja, cria loops de repetição de uma ou mais instruções com um número limitado de vezes. */

/*CUIDADO PARA NÃO CRIAR UM LOOPING INFINITO


OPERADORES E COMPARAÇÃO:

==
!=
<
>
<=
>=

OPERADORES LÓGICOS:

&& = e, || = ou, ! = não

1º FOR = (usado quando sabemos quantas vezes queremos repetir algo)

2º WHILE = (usado quando não sabemos exatamente a quantidade de vezes, mas sabemos a condição.)
*/


console.log("1")
console.log("2")
console.log("3")
console.log("4")
console.log("5") 


for(let i = 1; i <=50 ; i++ ){
    console.log(`contando o numero pedido é ${i}`);
}


console.clear()

for(fatia = 1; fatia <= 4; fatia++){
    console.log(`Comendo ${fatia} de pizza`)
}




/*

for(inicio, condição, incremento){
    // código a ser repetido
}

*/

console.clear()


for(let tempo = 60; tempo > 0; tempo--){
    console.log(`TEMPO RESTANTE ${tempo} 💀`)
}



// Trabalhando com while | while = (usado quando não sabemos exatamente a quantidade de vezes, mas sabemos a condição)

/* sintaxe

(while = enquanto)

while (condição){
    // continua executando "enquanto" for verdade
}

*/

let contador = 1

while (contador <= 10){
    console.log(`${contador}`)
    contador++
}

console.clear()

let numeroSecreto = 43;
let tentativas = 0
let chute;

while (chute != numeroSecreto && tentativas < 3){
    chute = Number(prompt(`Tente adivinhar o número secreto entre (1 a 100):`))
    tentativas++
}

    if (chute === numeroSecreto){
        alert(`Você ganhou o jogo`)
    } else if (tentativas < 3){
        alert(`Tente novamente`)
    }

if (chute != numeroSecreto){
    alert(`Suas tentativas acabaram, o número secreto era ${numeroSecreto}`)
}

