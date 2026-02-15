// Verifica se as credenciais inseridas correspondem ao usuário de teste
function checkLogin() {
    let usuario = document.getElementById('id-piloto').value;
    let senha = document.getElementById('senha').value;

    // Credenciais fixas para testes
    if (usuario === "AC-228" && senha === "1234") {
        window.location.href = "index.html";
        return false;
    } else {
        alert("Usuário ou senha incorretos");
        return false; // impede o envio do formulário
    }
}
