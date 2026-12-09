
// =====================================================
// 1. MODO CLARO Y OSCURO
// =====================================================

const botonTema = document.getElementById("themeToggle");
const body = document.body;

// Recuperar el tema guardado
const temaGuardado = localStorage.getItem("tema-macro");

// Aplicar el tema guardado al cargar la página
if (temaGuardado === "oscuro") {
    body.classList.add("dark-mode");
}

// Actualizar el icono del botón
function actualizarIconoTema() {

    if (!botonTema) return;

    const icono = botonTema.querySelector("i");

    if (body.classList.contains("dark-mode")) {
        icono.className = "bi bi-sun-fill";
        botonTema.title = "Cambiar a modo claro";
    } else {
        icono.className = "bi bi-moon-stars-fill";
        botonTema.title = "Cambiar a modo oscuro";
    }
}

// Cambiar entre los dos temas
if (botonTema) {

    actualizarIconoTema();

    botonTema.addEventListener("click", function () {

        body.classList.toggle("dark-mode");

        // Guardar preferencia
        if (body.classList.contains("dark-mode")) {
            localStorage.setItem("tema-macro", "oscuro");
        } else {
            localStorage.setItem("tema-macro", "claro");
        }

        actualizarIconoTema();

    });

}


// =====================================================
// 2. MOSTRAR Y OCULTAR INFORMACIÓN DE HOSPEDAJES
// =====================================================

function toggleCard(btn) {

    const card = btn.closest(".carta-hospedaje");

    const info = card.querySelector(".informacion-extra");

    if (info.style.display === "block") {

        info.style.display = "none";

        btn.textContent = "Mostrar información";

    } else {

        info.style.display = "block";

        btn.textContent = "Ocultar información";

    }

}


// =====================================================
// 3. MOSTRAR Y OCULTAR INGREDIENTES
// =====================================================

function toggleingredientes(btn) {

    const card = btn.parentElement;

    card.classList.toggle("active");

    if (card.classList.contains("active")) {

        btn.textContent = "Mostrar menos";

    } else {

        btn.textContent = "Ver ingredientes";

    }

}


// =====================================================
// 4. ANIMACIONES AL DESPLAZARSE
// =====================================================

const elementos = document.querySelectorAll(
    ".anim-scroll, .anim-left, .anim-right"
);

const observer = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.15
    }

);

// Observar cada elemento
elementos.forEach(elemento => {

    observer.observe(elemento);

});


// =====================================================
// 5. VISOR DE IMÁGENES
// =====================================================

function abrirImagen(imagen) {

    const visor = document.getElementById("visor-imagen");

    const grande = document.getElementById("imagen-grande");

    grande.src = imagen.src;

    grande.alt = imagen.alt;

    visor.classList.add("mostrar");

    document.body.style.overflow = "hidden";

}


// Cerrar visor
function cerrarImagen() {

    const visor = document.getElementById("visor-imagen");

    visor.classList.remove("mostrar");

    document.body.style.overflow = "";

}


// Cerrar al presionar Escape
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        cerrarImagen();

    }

});


// Evitar que un clic sobre la imagen cierre el visor
const imagenGrande = document.getElementById("imagen-grande");

if (imagenGrande) {

    imagenGrande.addEventListener("click", function (event) {

        event.stopPropagation();

    });

}


// =====================================================
// 6. CERRAR MENÚ DESPUÉS DE SELECCIONAR UNA SECCIÓN
// =====================================================

const enlacesMenu = document.querySelectorAll(
    "#menuNavegacion .nav-link"
);

const menuNavegacion = document.getElementById("menuNavegacion");

enlacesMenu.forEach(enlace => {

    enlace.addEventListener("click", function () {

        if (
            menuNavegacion &&
            menuNavegacion.classList.contains("show")
        ) {

            const menu = bootstrap.Collapse.getOrCreateInstance(
                menuNavegacion
            );

            menu.hide();

        }

    });

});


// =====================================================
// 7. AÑO AUTOMÁTICO DEL FOOTER
// =====================================================

const footerTexto = document.querySelector(".footer-bottom p");

if (footerTexto) {

    footerTexto.textContent =
        "© " + new Date().getFullYear() +
        " MACRO CAMPING. Todos los derechos reservados.";

}


// =====================================================
// 8. PREVENIR ERRORES SI UNA IMAGEN NO EXISTE
// =====================================================

document.querySelectorAll("img").forEach(imagen => {

    imagen.addEventListener("error", function () {

        console.warn(
            "No se pudo cargar la imagen: " + imagen.src
        );

    });

});





/* GALERÍA AUTOMÁTICA */

const galeria = document.querySelector(".gallery-grid");
const btnAnterior = document.querySelector(".gallery-prev");
const btnSiguiente = document.querySelector(".gallery-next");

if (galeria && btnAnterior && btnSiguiente) {

    let intervaloGaleria;

    function moverGaleria(direccion) {

        const tarjeta = galeria.querySelector(".gallery-item");

        if (!tarjeta) return;

        const espacio = 18;
        const distancia = tarjeta.offsetWidth + espacio;

        if (direccion === "siguiente") {

            if (galeria.scrollLeft + galeria.clientWidth >= galeria.scrollWidth - 5) {
                galeria.scrollTo({
                    left: 0,
                    behavior: "smooth"
                });
            } else {
                galeria.scrollBy({
                    left: distancia,
                    behavior: "smooth"
                });
            }

        } else {

            if (galeria.scrollLeft <= 5) {
                galeria.scrollTo({
                    left: galeria.scrollWidth,
                    behavior: "smooth"
                });
            } else {
                galeria.scrollBy({
                    left: -distancia,
                    behavior: "smooth"
                });
            }

        }
    }

    btnSiguiente.addEventListener("click", () => {
        moverGaleria("siguiente");
    });

    btnAnterior.addEventListener("click", () => {
        moverGaleria("anterior");
    });

    function iniciarAutoplay() {
        detenerAutoplay();

        intervaloGaleria = setInterval(() => {
            moverGaleria("siguiente");
        }, 4000);
    }

    function detenerAutoplay() {
        clearInterval(intervaloGaleria);
    }

    galeria.addEventListener("mouseenter", detenerAutoplay);
    galeria.addEventListener("mouseleave", iniciarAutoplay);

    galeria.addEventListener("touchstart", detenerAutoplay);
    galeria.addEventListener("touchend", iniciarAutoplay);

    iniciarAutoplay();

}





/* GALERÍA INFINITA INTERACTIVA */

document.querySelectorAll(".gallery-track").forEach(track => {

    const contenido = track.innerHTML;

    // Duplicar imágenes para el movimiento infinito
    track.innerHTML = contenido + contenido;

    let posicion = 0;
    let velocidad = 0.35;
    let pausado = false;
    let temporizador;

    const mitad = () => track.scrollWidth / 2;

    function animar() {

        if (!pausado) {

            posicion += velocidad;

            if (posicion >= mitad()) {
                posicion = 0;
            }

            track.style.transform = `translateX(${-posicion}px)`;
        }

        requestAnimationFrame(animar);
    }

    animar();

    // Pausar y reanudar
    function pausar() {
        pausado = true;
        clearTimeout(temporizador);
    }

    function reanudar() {
        clearTimeout(temporizador);

        temporizador = setTimeout(() => {
            pausado = false;
        }, 3000);
    }

    // Arrastrar con mouse o dedo
    let inicioX = 0;
    let posicionInicial = 0;
    let arrastrando = false;

    track.addEventListener("pointerdown", e => {

        pausado = true;
        clearTimeout(temporizador);

        arrastrando = true;
        inicioX = e.clientX;
        posicionInicial = posicion;

        track.setPointerCapture(e.pointerId);

    });

    track.addEventListener("pointermove", e => {

        if (!arrastrando) return;

        const movimiento = e.clientX - inicioX;

        posicion = posicionInicial - movimiento;

        const limite = mitad();

        posicion = ((posicion % limite) + limite) % limite;

        track.style.transform = `translateX(${-posicion}px)`;

    });

    function terminarArrastre() {

        if (!arrastrando) return;

        arrastrando = false;
        reanudar();

    }

    track.addEventListener("pointerup", terminarArrastre);
    track.addEventListener("pointercancel", terminarArrastre);

    track.addEventListener("mouseenter", pausar);
    track.addEventListener("mouseleave", reanudar);

});
