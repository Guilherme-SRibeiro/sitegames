const themeBtn = document.getElementById("themeBtn")

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode")

    if(document.body.classList.contains("dark-mode")){
        localStorage.setItem("theme","dark")
    }else{
        localStorage.setItem("theme","light")
    }

});

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark-mode");
}

const form = document.getElementById("contactForm")

form.addEventListener("submit", function(e){

    e.preventDefault();

    const nome = document.getElementById("nome").value.trim()
    const email = document.getElementById("email").value.trim()
    const mensagem = document.getElementById("mensagem").value.trim()

    if(nome === "" || email === "" || mensagem === ""){
        alert("Preencha todos os campos!");
        return;
    }

    alert("Mensagem enviada com sucesso!")

    form.reset();
});

const hamburger = document.getElementById("hamburger")
const navLinks = document.getElementById("navLinks")

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active")
})

function filtrarJogos(categoria){

    const jogos = document.querySelectorAll(".jogo");

    jogos.forEach(jogo => {

        if(categoria === "todos"){
            jogo.style.display = "block";
        }

        else if(jogo.classList.contains(categoria)){
            jogo.style.display = "block";
        }

        else{
            jogo.style.display = "none";
        }

    });

}