function mostrarRecuerdos() {

    const musica = document.getElementById("musica");

    musica.play();

    document.getElementById("inicio").classList.add("oculto");
    document.getElementById("recuerdos").classList.remove("oculto");

    window.scrollTo(0, 0);
}

function mostrarCarta() {

    document.getElementById("recuerdos").classList.add("oculto");
    document.getElementById("carta").classList.remove("oculto");

    window.scrollTo(0, 0);
}

function mostrarFinal() {

    document.getElementById("carta").classList.add("oculto");
    document.getElementById("final").classList.remove("oculto");

    const fechaInicio = new Date("2026-03-22");
    const hoy = new Date();

    const diferencia = hoy - fechaInicio;

    const dias = Math.floor(
        diferencia / (1000 * 60 * 60 * 24)
    );

    const horas = Math.floor(
        diferencia / (1000 * 60 * 60)
    );

    const minutos = Math.floor(
        diferencia / (1000 * 60)
    );

    document.getElementById("dias").textContent = dias;
    document.getElementById("horas").textContent = horas;
    document.getElementById("minutos").textContent = minutos;

    window.scrollTo(0, 0);
}

function mostrarTeAmo(){

    document
    .getElementById("teAmoFinal")
    .classList.remove("oculto");

    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
    });
}