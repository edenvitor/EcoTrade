document.addEventListener("DOMContentLoaded", () => {
    
    const loginForm = document.getElementById("login-form");
    const emailInput = document.getElementById("email");
    const senhaInput = document.getElementById("senha");
    const errorMessage = document.getElementById("error-message");

    if (sessionStorage.getItem('usuarioLogado')) {
        window.location.href = "dashboard.html";
    }

    loginForm.addEventListener("submit", (evento) => {
        evento.preventDefault(); 

        const email = emailInput.value;
        const senha = senhaInput.value;

        const usuarioSalvo = localStorage.getItem(email);

        if (usuarioSalvo) {
            const dadosUsuario = JSON.parse(usuarioSalvo);
            if (senha === dadosUsuario.senha) {

                errorMessage.textContent = "";
                alert(`Login bem-sucedido! Bem-vindo(a), ${dadosUsuario.nome}!`);

                sessionStorage.setItem('usuarioLogado', JSON.stringify(dadosUsuario));

                window.location.href = "dashboard.html"; 

            } else {
                errorMessage.textContent = "Senha inválida. Tente novamente.";
            }

        } else {
            errorMessage.textContent = "E-mail não encontrado. Cadastre-se primeiro.";
        }
    });

});