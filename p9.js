document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formRegistro");
  const nombre = document.getElementById("nombre");
  const email = document.getElementById("email");
  const comentarios = document.getElementById("comentarios");
  const password = document.getElementById("password");

 
  nombre.addEventListener("blur", () => {
    if (nombre.value.trim() === "") {
      alert("El nombre es obligatorio.");
    }
  });

  email.addEventListener("blur", () => {
    const regexEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!regexEmail.test(email.value)) {
      alert("Introduce un correo electrónico válido.");
    }
  });

  comentarios.addEventListener("blur", () => {
    if (comentarios.value.trim() === "") {
      alert("El campo comentarios es obligatorio.");
    } else if (comentarios.value.length > 50) {
      alert("El comentario no puede superar los 50 caracteres.");
    }
  });

  password.addEventListener("blur", () => {
    const regexPass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;
    if (!regexPass.test(password.value)) {
      alert("La contraseña debe tener al menos 6 caracteres, incluyendo mayúscula, minúscula y un número.");
    }
  });

  
  form.addEventListener("submit", (e) => {
    e.preventDefault(); 
    let valido = true;

    if (nombre.value.trim() === "") {
      alert("El nombre es obligatorio.");
      valido = false;
    }

    const regexEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!regexEmail.test(email.value)) {
      alert("Correo electrónico inválido.");
      valido = false;
    }

    if (comentarios.value.trim() === "" || comentarios.value.length > 50) {
      alert("El campo comentarios es obligatorio y máximo 50 caracteres.");
      valido = false;
    }

    const regexPass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;
    if (!regexPass.test(password.value)) {
      alert("Contraseña inválida. Debe tener mayúscula, minúscula y un número (mín. 6 caracteres).");
      valido = false;
    }

    if (valido) {
      alert("Formulario enviado correctamente ✅");
      form.reset();
    }
  });
});
