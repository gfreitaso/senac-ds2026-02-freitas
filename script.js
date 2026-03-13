
document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o envio real do formulário

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const message = document.getElementById('message');

    // Simulação simples de validação
    if (email === "admin@exemplo.com" && password === "123456") {
        message.textContent = "Login realizado com sucesso!";
        message.className = "message success";
        
        // Aqui você poderia redirecionar o usuário:
        // window.location.href = "dashboard.html";
    } else {
        message.textContent = "E-mail ou senha incorretos.";
        message.className = "message error";
    }
});