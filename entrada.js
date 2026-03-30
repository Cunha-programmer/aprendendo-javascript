
const readline =
require("readline");

const rl =
readline.createInterface({
input: process.stdin,
output: process.stdout
});

rl.question("Qual é o seu nome?", function(nome) {
console.log("Olá, " + nome + " Seja bem-vinda!");

rl.question("Quantos anos você tem? ", function(idade) {
console.log("Você tem " + idade + " anos.");


if (idade >= 18) {
console.log("Você é adulta!");
} else {
console.log("Você é jovem!");
}

rl.close();
 });
});
