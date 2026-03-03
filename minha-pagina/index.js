let button = document.getElementById("button")
let text = document.getElementsByClassName("title")

button.addEventListener("click", function() {
    for(let index = 0; index < text.length; index++) {
        if (text [index].tagName === "H3") {
            text[index].textContent = "Esse texto é um H3"
        } else if (text[index].tagName === "H1") {
            text[index].textContent = "Esse texto é um H1"
        } else {
            text[index].textContent = "texto alterado"
        }
    }
})