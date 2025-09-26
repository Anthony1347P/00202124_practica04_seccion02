const boton = document.getElementById("salida");
const labores = document.getElementById("labores");

boton.addEventListener("click", function(){
    const diaSeleccionado = document.querySelector("#diaInput");
    const respuestaContainer = document.getElementById("respuesta");

    switch(diaSeleccionado.value.trim().toLowerCase()){
        case "lunes":
            labores.innerHTML = "Lunes toca atender a un cliente en especifico."; 
            respuestaContainer.style.backgroundColor = "rgba(4, 138, 37, 1)"; 
            break;
        case "martes":
            labores.innerHTML = "Martes se visita una agencia fuera de la ciudad."; 
            respuestaContainer.style.backgroundColor = "rgba(4, 138, 37, 1)";
            break;
        case "miercoles":
            labores.innerHTML = "Miercoles es para llevar a mi hija al ballet."; 
            respuestaContainer.style.backgroundColor = "rgba(4, 138, 37, 1)";
            break;
        case "jueves":
            labores.innerHTML = "Jueves se priorizan entregas de desarrollo."; 
            respuestaContainer.style.backgroundColor = "rgba(4, 138, 37, 1)";
            break;
        case "viernes":
            labores.innerHTML = "Viernes atiendo problemas a distancia."; 
            respuestaContainer.style.backgroundColor = "rgba(4, 138, 37, 1)";
            break;
        case "sabado":
            labores.innerHTML = "Sabado hago lo que mi esposa decida."; 
            respuestaContainer.style.backgroundColor = "rgba(4, 138, 37, 1)";
            break;
        default:
            labores.innerHTML = "Ese dia/caracter no es valido, intenta de nuevo."; 
            respuestaContainer.style.backgroundColor = "rgba(200, 0, 0, 1)";
            break;
    }
});
