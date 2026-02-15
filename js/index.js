// Seleciona o botão responsável pela troca de tema
const botaoTema = document.getElementById("tema");

// Alterna o tema do site ao clicar no botão
botaoTema.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
