document.addEventListener("DOMContentLoaded", () => {
    const usuarioLogadoJSON = sessionStorage.getItem('usuarioLogado');

    if (!usuarioLogadoJSON) {
        alert("Você precisa estar logado para acessar esta página.");
        window.location.href = "login.html";
        return;
    }

    const dadosUsuario = JSON.parse(usuarioLogadoJSON);

    const welcomeMessage = document.getElementById("welcome-message");
    welcomeMessage.innerHTML = `Olá, Bem-Vindo <span>${dadosUsuario.nome}</span>`;

    const navMenu = document.getElementById("nav-menu");
    const acoesContainer = document.getElementById("acoes-usuario");

    navMenu.innerHTML = '';
    acoesContainer.innerHTML = '';

    navMenu.innerHTML += `<li><a href="../dashboard.html">Início</a></li>`; // Link 'Início' corrigido

    if (dadosUsuario.tipo === "produtor") {
        document.getElementById("saldo-creditos").textContent = "150 CC";
        document.getElementById("transacoes-recentes").textContent = "3 Vendas";
        document.getElementById("info-geral").textContent = "Produtor Rural";

        navMenu.innerHTML += `<li><a href="registrar-credito/registrar.html">Registrar Créditos</a></li>`;
        navMenu.innerHTML += `<li><a href="#">Minhas Vendas</a></li>`;
        
        acoesContainer.innerHTML = `<a href="registrar-credito/registrar.html" class="btn-acao">Registrar Novos Créditos de Carbono</a>`;
    } 

    else if (dadosUsuario.tipo === "empresa") {
        document.getElementById("saldo-creditos").textContent = "500 CC";
        document.getElementById("transacoes-recentes").textContent = "5 Compras";
        document.getElementById("info-geral").textContent = "Empresa Compradora";
        
        navMenu.innerHTML += `<li><a href="../marketplace/index.html">Marketplace</a></li>`;
        navMenu.innerHTML += `<li><a href="#">Minhas Compras</a></li>`;
        
        acoesContainer.innerHTML = `<a href="../marketplace/index.html" class="btn-acao">Explorar Marketplace de Créditos</a>`;
    }

    else if (dadosUsuario.tipo === "administrador") {
        document.getElementById("saldo-creditos").textContent = "∞ CC";
        document.getElementById("transacoes-recentes").textContent = "Acesso Total";
        document.getElementById("info-geral").textContent = "Administrador do Sistema";

        navMenu.innerHTML += `
            <li><a href="admin-validacao/admin.html">Validar Créditos</a></li>
            <li><a href="#">Gerenciar Usuários</a></li>
            <li><a href="#">Relatórios</a></li>
        `;

        acoesContainer.innerHTML = `
            <a href="admin-validacao/admin.html" class="btn-acao">Aprovar Créditos de Carbono</a>
            <button class="btn-acao">Gerar Relatórios</button>
        `;
    }

    const btnLogout = document.getElementById("btn-logout");
    btnLogout.addEventListener("click", () => {
        sessionStorage.removeItem('usuarioLogado');
        alert("Você saiu da sua conta.");
        window.location.href = "../ecotrade-ideia-inicial/index.html";
    });
});