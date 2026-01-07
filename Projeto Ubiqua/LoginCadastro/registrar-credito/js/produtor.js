document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-registro-creditos");
    const tabelaCreditos = document.querySelector("#tabela-meus-creditos tbody");
    const usuarioLogado = JSON.parse(sessionStorage.getItem('usuarioLogado'));
    let creditos = JSON.parse(localStorage.getItem('creditos')) || [];

    function carregarTabela() {
        tabelaCreditos.innerHTML = '';
        
        const meusCreditos = creditos.filter(c => c.produtorEmail === usuarioLogado.email);

        if (meusCreditos.length === 0) {
            tabelaCreditos.innerHTML = '<tr><td colspan="4" style="text-align:center;">Nenhum crédito registrado ainda.</td></tr>';
            return;
        }

        meusCreditos.forEach(c => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${c.origem}</td>
                <td>${c.quantidade}</td>
                <td>${c.data}</td>
                <td>${c.status}</td> 
            `;

            if(c.status === 'Aprovado') row.cells[3].style.color = '#00f0a8';
            if(c.status === 'Pendente') row.cells[3].style.color = '#f0e68c';
            if(c.status === 'Rejeitado') row.cells[3].style.color = '#ff8a8a'; 
            tabelaCreditos.appendChild(row);
        });
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const novoCredito = {
            id: creditos.length + 1,
            produtorEmail: usuarioLogado.email,
            quantidade: document.getElementById('quantidade').value,
            origem: document.getElementById('origem').value,
            data: document.getElementById('data-geracao').value,
            status: 'Pendente'
        };
        creditos.push(novoCredito);
        
        localStorage.setItem('creditos', JSON.stringify(creditos));
        
        alert('Crédito enviado para validação com sucesso!');
        form.reset();
        carregarTabela();
    });
    carregarTabela();
});