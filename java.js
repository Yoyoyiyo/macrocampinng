
function toggleCard(btn) {

    const card = btn.closest(".carta-hospedaje");
    const info= card.querySelector(".informacion-extra");

    if(info.style.display==="block"){
        info.style.display="none";
        btn.textContent="Mostrar informacion"
    }
    else{
        info.style.display="block";
        btn.textContent="Ocultar informacion"
    }
}



function toggleingredientes(btn) {

    const card = btn.parentElement;

    card.classList.toggle("active");

    if (card.classList.contains("active")) {

        btn.textContent = "Mostrar menos";

    } else {

        btn.textContent = "Ver ingredientes";

    }

}


// ================= ANIMACIONES AL HACER SCROLL =================

const elementos = document.querySelectorAll(
    ".anim-scroll, .anim-left, .anim-right"
);

const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });
  },{threshold:0.3
});

elementos.forEach(elemento => {

    observer.observe(elemento);

});

function abrirImagen(imagen){
    const visor=document.getElementById("visor-imagen");
    const grande=document.getElementById("imagen-grande");

    grande.src=imagen.src;
    visor.classList.add("mostrar")
}
function cerrarImagen(){
    const vis=document.getElementById("visor-imagen");
      vis.classList.remove("mostrar")  
}