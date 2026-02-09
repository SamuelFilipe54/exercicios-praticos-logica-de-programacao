let array = [10, 11, 12, 13, 14, 15, 16, true, 'manga com sal']
//defini uma variavel chamada array e criei uma array com alguns dados dentro
let x = 0
//aqui eu criei a variavel x igual a 0 para fazer a contagem dentro da array
while (x < array.length) {
    console.log(array[x])
    x = x + 1
}
/*no while, ele vai exibir o numero de x que vai ser a posição do dado especifico dentro a array e então exibir ela.
por ex: x = 0, posição 0 na array = 10, exibe 10*/

let array2 = ['azul', 'roxo', 'preto', 'rosa','amarelo']
//criei uma array com alguns valores
for(let index = 0; index < array2.length; index++) {
    console.log(array2[index])
//fiz um loop com for, defini index = 0, se ele for menor que array2.lenght, soma mais 1, isso até contar todos os dados da array
}