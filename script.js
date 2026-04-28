document.getElementById("loginform").addEventListener("submit", function (e) {
    e.preventDefault();
    
    let usuario = document.getElementById("usuario").value;
    let contraseña = document.getElementById("password").value;
    let error = document.getElementById("error");

    // Credenciales definidas
    let usuarioCorrecto = "admin";
    let contraseñaCorrecta = "1234";

    if (usuario === usuarioCorrecto && contraseña === contraseñaCorrecta) {
        window.location.href = "home.html"; 
     } else {
        error.textContent = "Usuario o contraseña incorrectos";
    }
});