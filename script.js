
const anoAtual = document.querySelector("#ano-atual");

anoAtual.textContent = new Date().getFullYear();

const botaoWhatsApp = document.querySelector("#botao-whatsapp");

// Substitua pelo número real da barbearia, com código do país e DDD.
const telefone = "5531999999999";

const mensagem = encodeURIComponent(
    "Olá! Gostaria de agendar um horário na Barbearia Imperial."
);

botaoWhatsApp.href = `https://wa.me/${telefone}?text=${mensagem}`;
botaoWhatsApp.target = "_blank";
botaoWhatsApp.rel = "noopener noreferrer";
