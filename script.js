function calcularAgua() {
  let hectares = document.getElementById("hectares").value;
  let resultado = document.getElementById("resultado");

  if (hectares === "" || hectares <= 0) {
    resultado.textContent = "Por favor, insira um valor válido.";
    return;
  }

  // estimativa simples: 1 hectare = 5000 litros/dia
  let litros = hectares * 5000;

  resultado.textContent =
    "Com práticas sustentáveis, sua fazenda pode otimizar cerca de " +
    litros +
    " litros de água por dia.";
}