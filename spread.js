//1️⃣Copiando um Array
const arrayTeste = [1, 2, 3, 4, 5];
const copiaArrayTeste = [...arrayTeste];

console.log(copiaArrayTeste);


//2️⃣Adicionando um Item sem Alterar o Original
const frutas = ["🍎 Maçã", "🍌 Banana"];
const novasFrutas = [...frutas, "🍇 Uva"];

console.log(novasFrutas);


//3️⃣Combinando Dois Arrays
const lista1 = [1, 2, 3];
const lista2 = [4, 5, 6];
const listasCombinadas = [...lista1, ...lista2];

console.log(listasCombinadas);

//4️⃣Cópia Segura
const usuario = { nome: "Ana", idade: 25 };
const usuarioAtualizado = { ...usuario, idade: 26 };

console.log(usuarioAtualizado);


//5️⃣Atualizando Dados de um Objeto
const chave = "tamanho";
const valor = "G";
const produto = { cor: "Azul" };
const produtoCompleto = { ...produto, [chave]: valor };

console.log(produtoCompleto);


//7️⃣Carrinho de Compras
const carrinho = [{ nome: "Teclado", preco: 200 }];
const novoProduto = { nome: "Mouse", preco: 150 };
const carrinhoAtualizado = [...carrinho, { ...novoProduto }];

console.log(carrinhoAtualizado);


//8️⃣Mesclando Listas
const carnes = ["🥩"];
const massas = ["🍝"];
const sobremesas = ["🍰"];
const menuCompleto = [...carnes, ...massas, ...sobremesas];

console.log(menuCompleto);


//9️⃣Spread em Funções
const somar = (a, b, c) => a + b + c;
const numerosSoma = [10, 20, 30];

console.log(somar(...numerosSoma));


//1️⃣1 Atualização de Perfil
const perfilAntigo = { nome: "Carlos", email: "c@c.com" };
const novosDados = { email: "carlos@novo.com" };
const perfilFinal = { ...perfilAntigo, ...novosDados };

console.log(perfilFinal);

//1️⃣2️ Configurações do Sistema

const padrao = { tema: "claro", som: true };
const userPref = { tema: "escuro" };
const configFinal = { ...padrao, ...userPref };

console.log(configFinal);


//1️⃣3️ Jogo da Velha (Lógica)
const tabuleiro = ["", "", "", "", "", "", "", "", ""];
const posicao = 4;
const simbolo = "X";

const novoTabuleiro = [...tabuleiro];
novoTabuleiro[posicao] = simbolo;

console.log(novoTabuleiro);

//1️⃣4️ Pergunta Discursiva
/*Explique, com suas próprias palavras:
Por que o uso do Spread Operator é fundamental em frameworks como React?*/

/* Resposta:

O React só percebe que algo mudou se você entregar um objeto novo para ele. Quando você usa o Spread Operator, você cria uma cópia atualizada em um novo "endereço", o que força o React a atualizar a tela na mesma hora. Sem ele, você apenas mexe no original e o React ignora a mudança porque a "etiqueta" do objeto continua parecendo a mesma, fazendo o site não reagir aos comandos.
*/