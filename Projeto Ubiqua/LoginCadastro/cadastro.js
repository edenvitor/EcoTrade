document.addEventListener("DOMContentLoaded", () => {
    
    const cadastroForm = document.getElementById("cadastro-form");

    cadastroForm.addEventListener("submit", (evento) => {
        evento.preventDefault(); 

        const nome = document.getElementById("nome").value;
        const email = document.getElementById("email").value;
        const tipoUsuario = document.getElementById("tipo-usuario").value;
        const senha = document.getElementById("senha").value;
        if (tipoUsuario === "") {
            alert("Por favor, selecione o tipo de perfil.");
            return;
        }


        const novoUsuario = {
            nome: nome,
            email: email,
            tipo: tipoUsuario,
            senha: senha 
        };

        localStorage.setItem(novoUsuario.email, JSON.stringify(novoUsuario));

        console.log("Usuário salvo no localStorage:", novoUsuario);

        alert(`Cadastro de ${nome} (${tipoUsuario}) realizado com sucesso! Você será redirecionado para a página de login.`);
        window.location.href = "login.html";
    });

});