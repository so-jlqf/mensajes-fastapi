const formulario = document.getElementById("formulario");
const campoA = document.getElementById("a");
const campoB = document.getElementById("b");
const campoOperacion = document.getElementById("operacion");
const resultado = document.getElementById("resultado");

const API_URL = "http://localhost:8000/api";

formulario.addEventListener("submit", async function (event) {
  event.preventDefault();

  const a = campoA.value;
  const b = campoB.value;
  const operacion = campoOperacion.value;

  const url = `${API_URL}/${operacion}?a=${a}&b=${b}`;

  try {
    const respuesta = await fetch(url);
    const datos = await respuesta.json();

    if (datos.error) {
      resultado.textContent = `Error: ${datos.error}`;
      return;
    }

    resultado.textContent = `Resultado: ${datos.resultado}`;
  } catch (error) {
    resultado.textContent = "No fue posible conectar con la API.";
  }
});
