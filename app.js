
document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("booking");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const dados = new FormData(form);

  const nome = dados.get("nome").trim();
  const telefone = dados.get("telefone").trim();
  const observacoes = dados.get("observacoes").trim();

  const servicos = dados.getAll("servicos");
  const produtos = dados.getAll("produtos");

  if (servicos.length === 0 && produtos.length === 0) {
    alert("Selecione pelo menos um serviço ou produto.");
    return;
  }

  const mensagem = [
    "Olá! Recebi uma nova solicitação pelo site da Karvalhos Barbearia.",
    "",
    "NOME: " + nome,
    "WHATSAPP DO CLIENTE: " + telefone,
    "",
    "SERVIÇOS:",
    servicos.length ? servicos.map(item => "• " + item).join("\n") : "Nenhum serviço selecionado.",
    "",
    "PRODUTOS:",
    produtos.length ? produtos.map(item => "• " + item).join("\n") : "Nenhum produto selecionado.",
    "",
    "OBSERVAÇÕES:",
    observacoes || "Nenhuma.",
    "",
    "Entrar em contato com o cliente para combinar os detalhes."
  ].join("\n");

  const numeroBarbearia = "5563991138986";
  const link = "https://wa.me/" + numeroBarbearia + "?text=" + encodeURIComponent(mensagem);

  window.open(link, "_blank");
});

