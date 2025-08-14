
function enviarCarta() {
  const nome = document.getElementById('nome').value.trim();
  const relato = document.getElementById('relato').value.trim();
  const cartaDiv = document.getElementById('carta');

  if (!nome || !relato) {
    alert("⚠️ Por favor, preencha todos os campos!");
    return;
  }

  const hoje = new Date();
  const opcoes = { day: 'numeric', month: 'long', year: 'numeric' };
  const dataFormatada = hoje.toLocaleDateString('pt-BR', opcoes);

  cartaDiv.innerHTML = `
    <p class="titulo-diario"><strong>Querido Diário,</strong></p>
    <p>${relato.replace(/\n/g, '<br>')}</p>
    <div class="assinatura">Com carinho,<br>${nome}</div>
    <div class="data-relato">${dataFormatada}</div>
  `;
  cartaDiv.style.display = 'block';
}

function limparCampos() {
    document.getElementById('nome').value = '';
    document.getElementById('relato').value = '';
    document.getElementById('carta').style.display = 'none';
}

function editarCarta() {
    const cartaDiv = document.getElementById('carta');
    if (cartaDiv.style.display === 'none') return;

    const nome = document.querySelector('.assinatura').innerText.replace('Com carinho,\n', '').replace('', '').trim();
    const relatoHTML = cartaDiv.querySelector('p:nth-of-type(2)').innerHTML;
    const relato = relatoHTML.replace(/<br>/g, '\n');

    document.getElementById('nome').value = nome;
    document.getElementById('relato').value = relato;
    cartaDiv.style.display = 'none';
}
