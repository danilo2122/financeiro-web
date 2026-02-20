
function loadDashboard() {
  const expenses = [
    { description: "Alimentação", amount: 500, due_date: "2026-02-20", category: "Alimentação" },
    { description: "Transporte", amount: 300, due_date: "2026-02-22", category: "Transporte" },
    { description: "Lazer", amount: 200, due_date: "2026-02-15", category: "Lazer" },
    { description: "Contas", amount: 400, due_date: "2026-02-18", category: "Contas" }
  ];
  const plans = [
    { goal: "Comprar carro", target_amount: 40000, atual: 32000, deadline: "2026-12-31" },
    { goal: "Viagem", target_amount: 10000, atual: 2000, deadline: "2026-07-01" }
  ];

  const saldo = 2500;
  document.getElementById("saldo").innerText = saldo;
  document.getElementById("score").innerText = calcularScore(expenses, saldo);


  new Chart(document.getElementById('saldoChart'), {
    type: 'line',
    data: {
      labels: ["Jan","Fev","Mar","Abr","Mai"],
      datasets: [{ label: 'Saldo', data: [2000,1800,2200,2100,2500], borderColor: '#007bff', fill: false }]
    }
  });


  new Chart(document.getElementById('categoriaChart'), {
    type: 'pie',
    data: {
      labels: expenses.map(e => e.category),
      datasets: [{ data: expenses.map(e => e.amount), backgroundColor: ['#ff6384','#36a2eb','#ffce56','#4caf50'] }]
    }
  });


  new Chart(document.getElementById('mensalChart'), {
    type: 'bar',
    data: {
      labels: ["Jan","Fev","Mar"],
      datasets: [{ label: 'Gastos Mensais', data: [800,570,650], backgroundColor: '#36a2eb' }]
    }
  });

  analisarGastos(expenses);
  verificarNotificacoes(expenses, plans);
  mostrarConquistas(expenses, plans);
}


function analisarGastos(expenses) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const alimentacao = expenses.filter(e => e.category === "Alimentação").reduce((sum, e) => sum + e.amount, 0);
  const percentAlimentacao = (alimentacao / total) * 100;
  let mensagem = `Você gastou ${percentAlimentacao.toFixed(1)}% em alimentação este mês.`;
  if (percentAlimentacao > 30) mensagem += " Considere reduzir.";
  document.getElementById("ia").innerHTML = mensagem;
}


function verificarNotificacoes(expenses, plans) {
  const today = new Date();
  const alerts = document.getElementById("alerts");
  expenses.forEach(e => {
    const due = new Date(e.due_date);
    const diff = (due - today) / (1000*60*60*24);
    if (diff <= 3) alerts.innerHTML += `<li>🔔 ${e.description} vence em ${Math.ceil(diff)} dias</li>`;
  });
  plans.forEach(p => {
    const progresso = (p.atual / p.target_amount) * 100;
    if (progresso >= 80) alerts.innerHTML += `<li>🎯 Meta "${p.goal}" já está ${progresso.toFixed(1)}% completa!</li>`;
  });
}


function mostrarConquistas(expenses, plans) {
  const achievements = document.getElementById("achievements");
  achievements.innerHTML += `<li>🥇 1 mês sem atrasar boleto</li>`;
  achievements.innerHTML += `<li>💰 Economizou 1000 reais</li>`;
  achievements.innerHTML += `<li>📊 Controlou gastos por 3 meses</li>`;
}


function calcularScore(expenses, saldo) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  let score = 100;
  if (saldo < 1000) score -= 20;
  if (total > 2000) score -= 30;
  return Math.max(score, 0);
}


function exportCSV() {
  const rows = [
    ["Descrição","Valor","Vencimento"],
    ["Alimentação","500","2026-02-20"],
    ["Transporte","300","2026-02-22"],
    ["Lazer","200","2026-02-15"],
    ["Contas","400","2026-02-18"]
  ];
  let csvContent = "data:text/csv;charset=utf-8," + rows.map(e => e.join(",")).join("\n");
  const link = document.createElement("a");
  link.setAttribute("href", csvContent);
  link.setAttribute("download", "gastos.csv");
  document.body.appendChild(link);
  link.click();
}


function exportPDF() {
  const doc = new window.jspdf.jsPDF();
  doc.text("Relatório Financeiro", 10, 10);
  doc.text("Saldo: R$2500", 10, 20);
  doc.text("Score Financeiro: 80/100", 10, 30);
  doc.save("relatorio.pdf");
}

window.onload = loadDashboard;

document.addEventListener('DOMContentLoaded', () => {
    

    const ctx = document.getElementById('balanceChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai'],
            datasets: [{
                label: 'Crescimento',
                data: [12000, 15000, 13000, 17000, 15250],
                borderColor: '#4f46e5',
                tension: 0.4,
                fill: true,
                backgroundColor: 'rgba(79, 70, 229, 0.1)'
            }]
        },
        options: {
            plugins: { legend: { display: false } },
            scales: { y: { display: false }, x: { grid: { display: false } } }
        }
    });


    const saldoElement = document.getElementById('saldo-valor');
    if(saldoElement) {
        let valorFinal = 15250.30;
        let valorIncial = 0;
        const timer = setInterval(() => {
            valorIncial += 500;
            if(valorIncial >= valorFinal) {
                saldoElement.innerText = valorFinal.toLocaleString('pt-BR');
                clearInterval(timer);
            } else {
                saldoElement.innerText = valorIncial.toLocaleString('pt-BR');
            }
        }, 30);
    }
});