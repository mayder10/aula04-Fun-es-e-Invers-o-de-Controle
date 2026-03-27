// ===============================
// Aula 04 - Funções em JavaScript
// ===============================


// 1) Uso básico de funções
console.log("\n== 1) Uso básico de funções ==\n");

// função tradicional
function subtrai1(a, b) {
    return a - b;
}

// arrow function
const subtrai2 = (a, b) => {
    return a - b;
}

// arrow function reduzida (retorno implícito)
const subtrai3 = (a, b) => a - b;

const resultado1 = subtrai1(10, 5);
const resultado2 = subtrai2(20, 10);
const resultado3 = subtrai3(8, 4);

console.log("Resultados das subtrações:", resultado1, ",", resultado2, ",", resultado3);


// 2) Função com parâmetros e retorno
console.log("\n== 2) Função com parâmetros e retorno ==\n");

function soma(x, y) {
    return x + y;
}

const result_soma = soma(8, 10);

console.log("Resultado da soma:", result_soma);


// 3) Função como valor em constante
console.log("\n== 3) Função como valor em constante ==\n");

const multiplicar = function(a, b) {
    return a * b;
};

console.log("Multiplicação:", multiplicar(3, 4));


// 4) Função retornando outra função
console.log("\n== 4) Função retornando outra função ==\n");

function criar_funcao() {
    return function() {
        console.log("Função criada e retornada por outra função!");
    }
}

const funcao_gerada = criar_funcao();
funcao_gerada();


// 5) Função em objeto (método)
console.log("\n== 5) Função como método em objeto ==\n");

const cavalo = {
    nome: "Frodo",
    trotar: function () {
        console.log("O cavalo está trotando.");
    }
};

cavalo.trotar();


// 6) Callback (setTimeout)
console.log("\n== 6) Callback com setTimeout ==\n");

setTimeout(() => {
    console.log("Executou após 5 segundos!");
}, 5000);