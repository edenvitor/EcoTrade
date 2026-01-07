document.addEventListener("DOMContentLoaded", () => {
    const tabelaValidacao = document.querySelector("#tabela-validacao tbody");
    
    let creditos = JSON.parse(localStorage.getItem('creditos')) || [];

    function carregarTabelaValidacao() {
        tabelaValidacao.innerHTML = ''; 
        const pendentes = creditos.filter(c => c.status === 'Pendente');

        if (pendentes.length === 0) {
            tabelaValidacao.innerHTML = '<tr><td colspan="5" style="text-align:center;">Nenhum crédito pendente de validação.</td></tr>';
            return;
        }

        pendentes.forEach(c => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${c.produtorEmail}</td>
                <td>${c.origem}</td>
                <td>${c.quantidade}</td>
                <td>${c.data}</td>
                <td>
                    <button class="btn-aprovar" data-id="${c.id}">Aprovar</button>
                    <button class="btn-rejeitar" data-id="${c.id}">Rejeitar</button>
                </td>
            `;
            tabelaValidacao.appendChild(row);
        });
    }

    function atualizarStatusCredito(id, novoStatus) {
        
        const creditoParaAtualizar = creditos.find(c => c.id === id);
        
        if (creditoParaAtualizar) {
            creditoParaAtualizar.status = novoStatus;
            
            localStorage.setItem('creditos', JSON.stringify(creditos));
            
            alert(`Crédito ${novoStatus.toLowerCase()}!`);
            carregarTabelaValidacao();
        }
    }

    tabelaValidacao.addEventListener('click', (e) => {
        if (e.target.tagName !== 'BUTTON') return;

        const id = parseInt(e.target.dataset.id);

        if (e.target.classList.contains('btn-aprovar')) {
            atualizarStatusCredito(id, 'Aprovado');
        }
        
        if (e.target.classList.contains('btn-rejeitar')) {
            atualizarStatusCredito(id, 'Rejeitado');
        }
    });
    carregarTabelaValidacao();
});