// script.js

// Seleciona o formulário de contato
const contactForm = document.getElementById('contact-form');

// Adiciona um evento de envio ao formulário
contactForm.addEventListener('submit', (event) => {
  event.preventDefault(); // Previne o envio padrão do formulário

  // Obtem os valores dos campos do formulário
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  // Valida os campos do formulário
  if (!name || !email || !message) {
    alert('Por favor, preencha todos os campos do formulário!');
    return;
  }

  // Pode adicionar a lógica para enviar o formulário, como uma chamada AJAX
  console.log('Formulário enviado com sucesso!');
  console.log('Nome:', name);
  console.log('E-mail:', email);
  console.log('Mensagem:', message);

  // Limpa os campos do formulário
  contactForm.reset();
});
