const mensagemTopo = document.querySelector ('#saudacao-cinema');
const horaAtual = new Date().getHours();

if (horaAtual < 12){
    mensagemTopo.textContent = "Bom dia! Bem-vindo à Sessão Matinê!"
} else (horaAtual >= 12 && horaAtual < 18){
    mensagemTopo.textContent = "Boa tarde! Sessão da Tarde liberada!"
} else {
    mensagemTopo.textContent =  "Boa noite! Prepare-se para a Sessão Coruja!"
};

const bannerVip = document.querySelector ("#banner-vip");
bannerVip.addEventListener('mouseover', () => {
    bannerVip.classList.add("painel")
});
bannerVip.addEventListener('mouseout', () => {
    bannerVip.classList.remove("painel")
});

const qtdIngressos = document.querySelector
('#qtd-ingressos');
const totalPagar = document.querySelector('#total-pagar')
qtdIngressos.addEventListener('input', () => {
    const quantidade = Number(qtdIngressos.value);
    const totalPagar = quantidade *35;
    totalPagar.textContent = totalPagar
});

const btnPublicar = document.querySelector('#btn-publicar');
const nomeFilme = document.querySelector('#nome-filme');
const muralCriticas = document.querySelector('#mural-criticas');

btnPublicar.addEventListener('click', () => {
    const nomeFilme.textContent;
    const estruturarCard = <article class="card-critica"><h3>🎬 Filme: [NOME DO FILME DIGITADO] ⭐</h3></article>;
    muralCriticas.innerHTML += estruturarCard
});

const limparMural = document.querySelector('#btn-apagar');
limparMural.addEventListener('click', () => {
    limparMural.innerHTML = ""
});

const esvazieDiv = document.querySelector ('#btn-apagar');
esvazieDiv.value = "";
campoFilme.value = "";
campoFilme.focus();