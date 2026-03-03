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


//exercício 5
let pares = [2,4,6,8,10,12,14,16,18,20] 
for (let index=0; index < pares.length; index ++ ) { 
//console.log(pares[index])
}

//exercício 6
function busca(produtos) {
     switch(produtos){
      case 'camiseta':
        return 'produto encontrado'
      case 'notebook':
        return 'produto encontrado'
      case 'mouse':
        return 'produto encontrado'
      case 'cadeira':
        return 'produto encontrado'
     default: 
        return 'produto não encontrado'
  }
} //console.log(busca('teclado'))


//exercício 7
function numeros(num1,num2,num3,num4,num5) {
     if (num1 > num2 && num1 > num3 && num1 >num4 && num1>num5) {
          return `${num1} é maior`
     } else if (num2 > num1 && num2 > num3 && num2 >num4 && num2>num5) {
          return `${num2} é maior`
     } else if (num3 > num1 && num3 > num2 && num3 >num4 && num3>num5) {
          return `${num3} é maior`
     } else if (num4 > num1 && num4 > num2 && num4 >num3 && num4>num5) {
          return `${num4} é maior`
     } else   {
          return `${num5} é maior`
     } 
}  //console.log(numeros(10, 50, 30, 80, 20))


//exercício 8
let array = ['x','y','z']
function media(x,y,z) {
     return ((x + y + z) / array.length).toFixed(2)
     
}  //console.log(media(10,10,12))


//exercício 9
function validacaoEmail(email) {
     if (email.includes('@')) {
          return 'email válido' 
     } else {
          return 'email inválido'
     }
} //console.log(validacaoEmail('teste@gmail.com'))


//exercício 10
let decrescente = [10,9,8,7,6,5,4,3,2,1,0]
for (let index=0; index < decrescente.length; index++) {
 //console.log(decrescente[index])
} 


//exercício 11
let crescente = [35,10,90,22,5]
for (let index=0; index < crescente.length; index++) {
   for (let index2= index+1; index2 < crescente.length; index2++) {
     if (crescente[index] > crescente[index2]) {
          let temp = crescente[index]
          crescente[index] = crescente[index2]
          crescente[index2] = temp
     }
}
} //console.log(crescente)


//exercicio 12
let soma = 0
for (let i=1; i<=100; i++ ) {
     soma=soma +i
} //console.log(soma)


//exercicio 13
function primo(x) {
     if (x <= 1) {
          return 'Não é primo'
     } for(let i=2; i<x; i++) {
          if(x % i === 0) {
               return 'Não é primo'
          }
     }
     return 'É primo'
} //console.log(primo(3))


//exercício 14
function vogal(palavra) {
     let vogais = ['a', 'e', 'i', 'o', 'u']
     let contador = 0
     for (let i = 0; i < palavra.length; i++) {
          let letra = palavra[i]
          if (vogais.includes(letra)) {
               contador++
     }
  }  return `A palavra tem ${contador} vogais`
    
}  //console.log(vogal('samuel'))


//exercício 15
function par(x) {
     if(x % 2 === 0) {
          return 'numero par'
     }else {
          return 'numero impar'
     }
} //console.log(par(7))

