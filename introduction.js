const tombol = document.getElementById("tombolHello")
const intro = document.getElementById("introduction")

const sayHello = function() {
    intro.textContent = "Hello! Thanks for visiting my page"
}

tombol.addEventListener("click", sayHello)