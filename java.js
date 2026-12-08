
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
