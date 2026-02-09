//exercício 1
let produto = 'notebook'
let quantidade = 3
let preco = 2.945

//console.log(`Vendemos ${produto} por R$${preco}. Nosso estoque atual é ${quantidade}.` )

//exercício 2
function produtoDisponivel(quantidade) {
if(quantidade > 0) {
    return 'Produto disponível'
} else {
    return 'Produto esgotado'
  }
} console.log(produtoDisponivel(quantidade))

//exercício 3
function verificarIdade(idade) {
if(idade >= 18){
     return 'Cadastro aprovado'
} else if(idade >= 13) {
     return 'Cadastro permitido com responsável'
} else {
     return 'Cadastro não é permitido'
 }
} //console.log(verificarIdade(19)) 

//exercício 4
let compras = 50 + 30 + 20
let desconto = 10
let valorFinal = compras * desconto /100
//console.log(valorFinal = compras - valorFinal)
