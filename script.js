const DISTANCIA = 120; // km
const VALOR_PEDAGIO = 20.0; // R$
let veiculos = [];
let inicioProcesso = null;

function registrarVeiculo() {
  const placa = document.getElementById('placa').value.trim();
  const horaEntrada = document.getElementById('horaEntrada').value;
  const horaSaida = document.getElementById('horaSaida').value;

  if (!placa || !horaEntrada || !horaSaida) {
    alert("Preencha todos os campos!");
    return;
  }

  const tempo = calcularTempo(horaEntrada, horaSaida);
  const velocidade = DISTANCIA / tempo;
  const desconto = calcularDesconto(velocidade);
  const valorPago = VALOR_PEDAGIO - (VALOR_PEDAGIO * desconto / 100);

  if (!inicioProcesso) inicioProcesso = horaEntrada;

  veiculos.push({ placa, horaEntrada, horaSaida, tempo, velocidade, valorPago });

  atualizarTabela();
}

function calcularTempo(horaEntrada, horaSaida) {
  const [h1, m1] = horaEntrada.split(":").map(Number);
  const [h2, m2] = horaSaida.split(":").map(Number);
  const entrada = h1 + m1 / 60;
  const saida = h2 + m2 / 60;
  return saida - entrada;
}

function calcularDesconto(velocidade) {
  if (velocidade <= 60) return 15;
  if (velocidade <= 100) return 10;
  return 0;
}

function atualizarTabela() {
  const corpo = document.querySelector("#tabelaVeiculos tbody");
  corpo.innerHTML = "";
  veiculos.forEach(v => {
    const linha = `
      <tr>
        <td>${v.placa}</td>
        <td>${v.horaEntrada}</td>
        <td>${v.horaSaida}</td>
        <td>${v.tempo.toFixed(2)}</td>
        <td>${v.velocidade.toFixed(2)}</td>
        <td>${v.valorPago.toFixed(2)}</td>
      </tr>
    `;
    corpo.innerHTML += linha;
  });
}

function fecharCaixa() {
  if (veiculos.length === 0) {
    alert("Nenhum veículo registrado!");
    return;
  }

  const finalProcesso = veiculos[veiculos.length - 1].horaSaida;
  const velocidades = veiculos.map(v => v.velocidade);
  const valores = veiculos.map(v => v.valorPago);

  const relatorio = `
    <p><strong>Menor velocidade:</strong> ${Math.min(...velocidades).toFixed(2)} km/h</p>
    <p><strong>Maior velocidade:</strong> ${Math.max(...velocidades).toFixed(2)} km/h</p>
    <p><strong>Média das velocidades:</strong> ${(velocidades.reduce((a,b)=>a+b)/velocidades.length).toFixed(2)} km/h</p>
    <p><strong>Total arrecadado:</strong> R$ ${valores.reduce((a,b)=>a+b).toFixed(2)}</p>
    <p><strong>Início do processamento:</strong> ${inicioProcesso}</p>
    <p><strong>Final do processamento:</strong> ${finalProcesso}</p>
  `;

  document.getElementById('relatorio').innerHTML = relatorio;
}
