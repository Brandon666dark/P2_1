// Arreglo de ciudades
const ciudades = ["Ciudad de México", "Guadalajara", "Monterrey", "Puebla", "Mérida"];

// Mostrar ciudades en consola usando forEach
ciudades.forEach(ciudad => {
    console.log(ciudad);
});

// Referencias al DOM
const boton = document.getElementById("btnMostrar");
const lista = document.getElementById("listaCiudades");

// Evento del botón
boton.addEventListener("click", () => {
    lista.innerHTML = ""; // Limpiar lista antes de mostrar

    ciudades.forEach(ciudad => {
        const li = document.createElement("li");
        li.textContent = ciudad;
        lista.appendChild(li);
    });
});
