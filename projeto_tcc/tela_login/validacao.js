const $ = document.querySelector.bind(document);

$('#email').addEventListener('focus', () => {
    validacao.limparAvisoErro('#email', '#erroEmail');
});

$('#senha').addEventListener('focus', () => {
    validacao.limparAvisoErro('#senha', '#erroSenha');
});

$('form').addEventListener('submit', (e) => {
    e.preventDefault();

    const temValorEmail = validacao.temValor(
        '#email',
        '#erroEmail',
        'Insira o E-mail corretamente'
    );

    if (!temValorEmail) return;

    const temValorSenha = validacao.temValor(
        '#senha',
        '#erroSenha',
        'Insira a Senha corretamente'
    );

    if (!temValorSenha) return;
});

// validação
const validacao = {
    temValor: function (el, elExibirMsg, msg) {

        if (!$(el).value) {
            $(elExibirMsg).innerText = msg;
            $(elExibirMsg).classList.add('exibir');
            return false;
        }

        return true;
    },

    limparAvisoErro: function (el, elExibirMsg) {
        $(el).classList.remove('erro');
        $(elExibirMsg).classList.remove('exibir');
    }
};


// mostrar senha

function mostrarSenha() {
    const inputPass = $('#senha');
    const btnShowPass = $('#btn-senha');

    if (inputPass.type === 'password') {
        inputPass.type = 'text';
        btnShowPass.classList.replace('bi-eye', 'bi-eye-slash');
    } else {
        inputPass.type = 'password';
        btnShowPass.classList.replace('bi-eye-slash', 'bi-eye');
    }
}