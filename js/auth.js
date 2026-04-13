document.addEventListener("DOMContentLoaded", function () {
    const registroForm = document.getElementById("registro-form");
    const loginForm = document.getElementById("login-form");

    if (registroForm) {
        registroForm.addEventListener("submit", function (e) {
            e.preventDefault();
            
            const nombre = document.getElementById("nombre");
            const email = document.getElementById("email");
            const password = document.getElementById("password");

            let valido = true;
            if (!window.valleArriba.validarCampo(nombre, "Ingresa tu nombre.")) valido = false;
            if (!window.valleArriba.validarCampo(password, "Ingresa una contraseña.")) valido = false;
            if (!window.valleArriba.validarEmail(email)) valido = false;

            if (valido) {
                
                let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

                const existe = usuarios.find(u => u.email === email.value.trim());

                if (existe) {
                    window.valleArriba.mostrarMensaje("mensaje-error", "mensaje-error");
                    document.getElementById("mensaje-error").textContent = "El correo ya está registrado.";
                } else {
                    usuarios.push({
                        nombre: nombre.value.trim(),
                        email: email.value.trim(),
                        password: password.value 
                    });
                    localStorage.setItem("usuarios", JSON.stringify(usuarios));
                    
                    window.valleArriba.mostrarMensaje("mensaje-exito", "mensaje-exito");
                    registroForm.reset();

                    setTimeout(() => {
                        window.location.href = "login.html";
                    }, 2000);
                }
            }
        });
    }

    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            
            const email = document.getElementById("email-login");
            const password = document.getElementById("password-login");

            let valido = true;
            if (!window.valleArriba.validarEmail(email)) valido = false;
            if (!window.valleArriba.validarCampo(password, "Ingresa tu contraseña.")) valido = false;

            if (valido) {
                let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
                
                const usuario = usuarios.find(u => u.email === email.value.trim() && u.password === password.value);
                
                if (usuario) {
                    localStorage.setItem("sesionActiva", JSON.stringify(usuario));
                    window.location.href = "pedido-domicilio.html";
                } else {
                    window.valleArriba.mostrarMensaje("mensaje-error", "mensaje-error");
                    document.getElementById("mensaje-error").textContent = "Credenciales incorrectas.";
                }
            }
        });
    }

    const btnCerrarSesion = document.getElementById("btn-cerrar-sesion");
    if (btnCerrarSesion) {
        btnCerrarSesion.addEventListener("click", function(e) {
            e.preventDefault();
            localStorage.removeItem("sesionActiva");
            window.location.href = "login.html";
        });
    }

    actualizarNavSesion();
});

function actualizarNavSesion() {
    const navUl = document.querySelector("header nav ul");
    if(!navUl) return;

    let sesion = localStorage.getItem("sesionActiva");
    let objSesion = sesion ? JSON.parse(sesion) : null;
    
    const navItems = Array.from(navUl.querySelectorAll("li"));

    if (objSesion) {
        navItems.forEach(li => {
            const a = li.querySelector("a");
            if(a.textContent === "Login" || a.textContent === "Registro") {
                li.style.display = "none";
            }
        });

        if (!document.getElementById("nav-logout")) {
            let liLogout = document.createElement("li");
            liLogout.id = "nav-logout";
            liLogout.innerHTML = `<a href="#" id="btn-cerrar-sesion-nav" style="color:#FFA500;">Salir (${objSesion.nombre})</a>`;
            navUl.appendChild(liLogout);

            document.getElementById("btn-cerrar-sesion-nav").addEventListener("click", function(e) {
                e.preventDefault();
                localStorage.removeItem("sesionActiva");
                window.location.reload();
            });
        }
    }
}
