// Espera o documento carregar para garantir que o HTML já está disponível
document.addEventListener("DOMContentLoaded", function() {
  const btn = document.getElementById("btnSaudar");
  const input = document.getElementById("nomeInput");
  const saida = document.getElementById("saida");

  btn.addEventListener("click", function() {
    const nome = input.value.trim();

    if (nome === "") {
      saida.textContent = "Por favor, digite seu nome.";
    } else {
      saida.textContent = `Olá, ${nome}! Seja bem-vindo(a).`;
    }
  });
});
