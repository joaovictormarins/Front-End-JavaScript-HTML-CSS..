// //Declaração de Tipagem 
// let mensagem: string = "Boas Vindas à aula 17 de TypeScript!";
// console.log(mensagem);

// //Função Tipada 
// function dobro(valor: number): number {
//     return valor * 2;
// }

// console.log("Dobro de 5 é:", dobro(5));
// Variável do tipo string 
let aluno: string = "Victor";
// Função Tipada 
function apresentarAluno(nome: string): void {
    console.log(`Olá, eu sou ${nome} e estou aprendendo TypeScript!`);
}
//Testando com string 
apresentarAluno(aluno);

//testar com número colocando uma variável number