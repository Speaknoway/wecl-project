// Mostrar/esconder campos por tipo de perfil (register.html)
const perfil = document.getElementById("perfil");
const grupos = document.querySelectorAll(".grupo");

if (perfil) {
  perfil.addEventListener("change", function () {
    const valor = this.value;

    grupos.forEach(grupo => {
      grupo.style.display = "none";

      if (valor && grupo.classList.contains(valor)) {
        grupo.style.display = "block";
      }
    });
  });
}
