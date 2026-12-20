
const pregunta = document.getElementById("pregunta");
const buscar = document.getElementById("buscar");

buscar.addEventListener("click", () => {
  const texto = pregunta.value.trim();

  if (texto === "") {
    alert("¡Contame qué estás buscando! 💙");
    return;
  }

  alert("¡Vamos a buscar ideas para: " + texto + "! ✨");
});

const categorias = document.querySelectorAll(".opciones button");

categorias.forEach((boton) => {
  boton.addEventListener("click", () => {
    const categoria = boton.textContent.trim();

    alert("¡Vamos con " + categoria + "! 💙");
  });
});
