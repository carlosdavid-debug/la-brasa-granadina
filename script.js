
const formulario = document.getElementById("formulario-reserva");

formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const personas = document.getElementById("personas").value;

    document.getElementById("mensaje-reserva").textContent =
        "¡Gracias, " + nombre +
        "! Has completado una solicitud de prueba para " +
        personas + " personas. No es una reserva real.";

    formulario.reset();

});
