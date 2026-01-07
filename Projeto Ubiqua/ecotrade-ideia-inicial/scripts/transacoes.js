document.addEventListener("DOMContentLoaded", () => {
  const lista = document.getElementById("lista-transacoes");
  const noData = document.getElementById("no-data");
  const transacoes = JSON.parse(localStorage.getItem("transacoesCompletas")) || [];
  if (transacoes.length === 0) {
    noData.style.display = "block";
    return;
  }
  noData.style.display = "none";
  transacoes.forEach((t, index) => {
    const card = document.createElement("div");
    card.className = "transacao-card";
    card.style.animationDelay = `${index * 0.1}s`;
    card.innerHTML = `<p><strong>ID:</strong> ${t.id}</p><p><strong>Quantidade:</strong> ${t.quantidade} créditos</p><p><strong>Data:</strong> ${t.data}</p>`;
    lista.appendChild(card);
  });
});