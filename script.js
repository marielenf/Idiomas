function mostrarIdiomaSelecionado() {
    const select = document.getElementById('Idioma');
    const resultado = document.getElementById('resultado');
    const idioma = select.value;
    let saudacao = '';
    let cor = '';

    switch (idioma) {
        case 'Inglês':
            saudacao = 'Greetings, curious human.';
            cor = '#0066CC';    
            break;
        case 'Espanhol':
            saudacao = '¡Hola! Que alegría verte.';
            cor = '#DC143C';
            break;
        case 'Francês':
            saudacao = 'Bonjour, enchanté de te voir.';
            cor = '#002395';
            break;
        case 'Alemão':
            saudacao = 'Hallo, schön dich hier zu sehen.';
            cor = '#000000';
            break;
        case 'Italiano':
            saudacao = 'Ciao, benvenuto alla festa.';
            cor = '#009246';
            break;
        default:
            saudacao = 'Escolha um idioma válido.';
            cor = '#000000';
    }

    resultado.textContent = saudacao;
    resultado.style.color = cor;
    resultado.style.fontWeight = 'bold';
    resultado.style.fontSize = '18px';
}
