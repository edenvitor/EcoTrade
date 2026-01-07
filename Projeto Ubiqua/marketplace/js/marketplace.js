const vitrine = document.getElementById("vitrine");
const tabelaTransacoes = document.querySelector("#tabelaTransacoes tbody");

const precoPadraoPorCredito = 10; 
let todosCreditos = JSON.parse(localStorage.getItem('creditos')) || [];
let transacoes = JSON.parse(localStorage.getItem("transacoes")) || [];

function mostrarVitrine() {
    const aprovados = todosCreditos.filter(c => c.status === "Aprovado");
    
    vitrine.innerHTML = "";

    if (aprovados.length === 0) {
        vitrine.innerHTML = '<p style="color: #a7d0c8; text-align: center; font-style: italic;">Nenhum crédito disponível para venda no momento.</p>';
        return;
    }

    aprovados.forEach(c => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <h3>${c.origem}</h3> 
            <p><strong>Quantidade:</strong> ${c.quantidade} tCO₂</p>
            <p><strong>Preço:</strong> R$ ${precoPadraoPorCredito.toFixed(2)} / crédito</p>
            <button class="btn" onclick="comprar(${c.id})">Comprar</button>
        `;
        vitrine.appendChild(card);
    });
}

function comprar(id) {
    const credito = todosCreditos.find(c => c.id === id);

    if (!credito) {
        alert('Erro: Crédito não encontrado.');
        return;
    }

    const transacao = {
        id: transacoes.length + 1,
        projeto: credito.origem,
        quantidade: credito.quantidade,
        preco: precoPadraoPorCredito,
        data: new Date().toLocaleString("pt-BR")
    };
    
    transacoes.push(transacao);
    localStorage.setItem("transacoes", JSON.stringify(transacoes));
    credito.status = "Vendido";
    localStorage.setItem('creditos', JSON.stringify(todosCreditos));
    
    atualizarTabela();
    mostrarVitrine();
    
    alert(`Compra simulada com sucesso do projeto "${credito.origem}"!`);
}

function atualizarTabela() {
    tabelaTransacoes.innerHTML = "";
    transacoes.forEach(t => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${t.id}</td>
            <td>${t.projeto}</td>
            <td>${t.quantidade}</td>
            <td>R$ ${(t.preco * t.quantidade).toFixed(2)}</td>
            <td>${t.data}</td>
        `;
        tabelaTransacoes.appendChild(row);
    });
}

mostrarVitrine();
atualizarTabela();