const CODIGO = "Crisley";

function entrar() {

    const senha = document.getElementById("senha").value;

    if (senha === CODIGO) {

        document.getElementById("login").style.display = "none";
        document.getElementById("site").style.display = "block";

        const musica = document.getElementById("bgMusic");

        musica.play().catch(() => {
            console.log("Autoplay bloqueado.");
        });

    } else {

        alert("Código incorreto ❤️");

    }
}

function mostrar(numero) {

    const paginas = document.querySelectorAll(".pagina");

    paginas.forEach(pagina => {
        pagina.classList.remove("ativa");
    });

    document
        .getElementById("p" + numero)
        .classList.add("ativa");
}

function tocarMusica() {

    const musica = document.getElementById("bgMusic");

    musica.play();

}
function pausarMusica() {

    const musica =
    document.getElementById("bgMusic");

    musica.pause();

}