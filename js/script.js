document.getElementById('verificar').addEventListener('click', function() {
    let edad = document.getElementById('edad').value;
    let resultado = document.getElementById('resultado');

    if (edad >= 18) {
        resultado.textContent = "Eres mayor de edad";
        resultado.style.color = "rgba(18, 255, 117, 0.36)";
    } else {
        resultado.textContent = "Eres menor de edad";
        resultado.style.color = "rgba(180, 62, 117, 0.36)";
    }
});
