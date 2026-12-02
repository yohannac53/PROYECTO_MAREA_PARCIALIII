alert("JavaScript conectado correctamente");
slides[numeroSlide - 1].style.display = "block";
    dots[numeroSlide - 1].classList.add("active-dot");
}

function cambiarSlide(direccion) {
    numeroSlide += direccion;
    mostrarSlide(numeroSlide);
    iniciarCarrusel();
}

function iniciarCarrusel() {
    clearInterval(temporizador);

    temporizador = setInterval(function() {
        numeroSlide++;
        mostrarSlide(numeroSlide);
    }, 4000);
}

mostrarSlide(numeroSlide);
iniciarCarrusel();
