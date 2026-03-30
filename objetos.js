// Um objeto representa algo com caracteriscas
let pessoa = {
nome: "Elexandra",
idade: 26,
estuda: true
};

// acessando as informações
console.log(pessoa.nome);
console.log(pessoa.idade);
console.log("estuda?", pessoa.estuda);

// Mudando um valor
pessoa.idade = 27;
console.log("Novo valor de idade:", pessoa.idade);

// adicionando uma informação nova

pessoa.cidade = "Brasil";
console.log("Cidade:", pessoa.cidade);

// Objeto dentro de array (muito usado no mundo real!)

let alunos = [
{ nome: "Elexandra", nota: 10 },
{ nome: "Maria", nota: 8 },
{ nome: "João", nota: 7 },
{ nome: "Meu Mundo", nota: 10 }
];

for(let i = 0; i <alunos.length; i++) {
 console.log(alunos[i].nome + " tirou nota " + alunos[i].nota);
}

