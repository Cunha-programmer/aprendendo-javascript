const readline =
require("readline");

const rl =
readline.createInterface({
input: process.stdin,
output: process.stdout
});

let pessoas = [ ];

function cadastrar ( ) { 
rl.question("Nome: " ,
function(nome) {
rl.question("Idade: ",
function(idade) {
rl.question("Cidade: ",
function(cidade) {

let pessoa = {
nome: nome,
idade: Number(idade),
cidade: cidade
};

pessoas.push(pessoa);
console.log("Cadastrado com sucesso!");

rl.question("Cadastrar outra pessoa? (s/n) ",
function(resposta) {
if (resposta === "s") {
cadastrar( );
} else {
mostrarTodos( );
}
});

});
});
});
}

function mostrarTodos( ) {
console.log("\n=== LISTA DE CADASTROS ===");
for (let i = 0; i < pessoas.length; i++) {
console.log("\nPessoa " + (i + 1));
console.log("Nome: " + pessoas[i].nome);
console.log("Idade: " + pessoas[i].idade);
console.log("Cidade: " + pessoas[i].cidade);
}
console.log("\nTotal cadastrados: " + pessoas.length);
rl.close( );
}

cadastrar( )
