// lista de nomes
let nomes = ["Elexandra", "maria", "Ana", "João", "Meu Mundo"];
// Acessando os números da posição (começa do zero!)
console.log(nomes[0]); //Elexandra
console.log(nomes[1]); //Maria
console.log(nomes[3]); //João
console.log(nomes[4]); //Mundo

//Quantos itens na lista?
console.log("Total de nomes:", nomes.length);

//Percorrer a lista com for
for (let i = 0; i < nomes.length; i++) {
console.log("Olá," , nomes [i]);
}

//Adicionando um nome no final
nomes.push("Cacau");
console.log("Depois de adicionar:", nomes);

//Remover o último
nomes.pop( );
console.log("Depois de remover:", nomes);

nomes.push("Cacau");
console.log("Depois de adicionar:", nomes);
