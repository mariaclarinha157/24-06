// 1. Pegar os elementos do HTML que vamos usar
const botao = document.getElementById('meuBotao');
const mensagem = document.getElementById('mensagem');

// 2. Ouvir o evento de clique no botão
botao.addEventListener('click', () => {
    // 3. Mudar o comportamento/estilo do HTML
    if (mensagem.style.display === 'block') {
        mensagem.style.display = 'none';
        botao.textContent = 'Clique em mim!';
    } else {
        mensagem.style.display = 'block';
        botao.textContent = 'Fechar';
    }
});