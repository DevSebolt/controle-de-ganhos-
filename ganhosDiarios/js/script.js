document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('form');
  const tabela = document.getElementById('tabela');

  function renderizarTabela() {
    tabela.innerHTML = '';
    const dados = JSON.parse(localStorage.getItem('ganhosDiarios')) || [];
    dados.forEach(item => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td data-label="Usuário">${item.usuario}</td>
        <td data-label="Data">${item.data}</td>
        <td data-label="Forma de Ganho">${item.forma}</td>
        <td data-label="Ganhos">R$ ${item.ganho.toFixed(2)}</td>
        <td data-label="Gastos">R$ ${item.gasto.toFixed(2)}</td>
        <td data-label="Saldo">R$ ${(item.ganho - item.gasto).toFixed(2)}</td>
        <td data-label="Status">${(item.ganho - item.gasto) >= 0 ? 'Positivo' : 'Negativo'}</td>
      `;
      tabela.appendChild(tr);
    });
  }

  renderizarTabela();

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const usuario = document.getElementById('usuario').value;
    const data = document.getElementById('data').value;
    const forma = document.getElementById('forma').value;
    const ganho = parseFloat(document.getElementById('ganho').value) || 0;
    const gasto = parseFloat(document.getElementById('gasto').value) || 0;

    const dados = JSON.parse(localStorage.getItem('ganhosDiarios')) || [];
    dados.push({ usuario, data, forma, ganho, gasto });
    localStorage.setItem('ganhosDiarios', JSON.stringify(dados));

    renderizarTabela();
    form.reset();
  });
});






