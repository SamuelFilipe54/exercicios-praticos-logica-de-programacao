function compararNumeros(num1, num2) {
    if(num1 < num2) {
        return "numero 2 é maior"
    } else if(num1 == num2 ) {
        return "os numeros são iguais"
    }
    else {
        return "numero 1 é maior"
    }
}

console.log(compararNumeros(20, 20))

function numberCherck(numero) {
    if(numero > 0) {
        return "numero positivo"
    } else if(numero < 0) {
        return "numero negativo"
    } else {
        return "numero zero"
    }
}

console.log(numberCherck(-2))

function dayOfWeek(dia) {
    switch (dia) {
        case 1:
            return "sunday"
        case 2:
            return "monday"
        case 3:
            return "tuesday"
        case 4:
            return "wednesday"
        case 5:
            return "thursday"
        case 6:
            return "friday"
        case 7:
            return "saturday"
        default:
            return "dia da semana nao encontrado!"
    }
}

console.log(dayOfWeek(9))