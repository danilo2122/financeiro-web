let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
const form = document.getElementById('expense-form');

// --- INTELIGÊNCIA DA IA ---
const analyzeFinances = () => {
    if (expenses.length === 0) return "Aguardando dados para processamento...";
    if (expenses.length < 3) return "Continue adicionando. Preciso de mais volume para identificar padrões.";

    const total = expenses.reduce((acc, curr) => acc + curr.amount, 0);
    const categories = {};
    expenses.forEach(ex => {
        categories[ex.category] = (categories[ex.category] || 0) + ex.amount;
    });

    const topCategory = Object.keys(categories).reduce((a, b) => categories[a] > categories[b] ? a : b);
    const percentTop = (categories[topCategory] / total) * 100;

    if (percentTop > 50) {
        return `🔴 Risco: ${topCategory} consome ${percentTop.toFixed(1)}% do total. Cuidado!`;
    }
    return `🟢 Padrão saudável detectado. Gastos bem distribuídos.`;
};

const generateReport = () => {
    if (expenses.length === 0) return "Nenhum dado disponível.";
    const total = expenses.reduce((acc, curr) => acc + curr.amount, 0);
    const avg = total / expenses.length;
    
    return `📊 RELATÓRIO EXECUTIVO:
    • Total: R$ ${total.toFixed(2)}
    • Ticket Médio: R$ ${avg.toFixed(2)}
    • Status: ${total > 2000 ? 'Atenção Máxima' : 'Normal'}`;
};

// --- FUNÇÃO EXPORTAR PDF ---
const exportarPDF = () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.setTextColor(99, 102, 241);
    doc.text("Relatório Financeiro Finance.AI", 14, 20);

    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Gerado em: ${new Date().toLocaleString()}`, 14, 28);

    doc.setTextColor(0);
    doc.text("INSIGHT DA IA:", 14, 40);
    doc.text(analyzeFinances(), 14, 46);

  
    const tableData = expenses.map(ex => [
        ex.description,
        ex.category,
        `R$ ${ex.amount.toFixed(2)}`
    ]);

    doc.autoTable({
        startY: 55,
        head: [['Descrição', 'Categoria', 'Valor']],
        body: tableData,
        headStyles: { fillColor: [99, 102, 241] }
    });

    doc.save("Relatorio_Financeiro.pdf");
};

// --- INTERFACE ---
const updateUI = () => {
    const table = document.getElementById('table-body');
    const totalDisplay = document.getElementById('total-display');
    const aiMessage = document.getElementById('ai-message');
    const aiGreeting = document.getElementById('ai-greeting');
    
    table.innerHTML = "";
    let total = 0;

    expenses.forEach((ex, index) => {
        total += ex.amount;
        table.innerHTML += `
            <tr>
                <td>${ex.description}</td>
                <td><span class="badge ${ex.category.toLowerCase().replace(" ", "-")}">${ex.category}</span></td>
                <td>R$ ${ex.amount.toFixed(2)}</td>
                <td><button onclick="deleteExpense(${index})" class="btn-delete"><i class="fas fa-trash"></i></button></td>
            </tr>
        `;
    });

    totalDisplay.innerText = `R$ ${total.toFixed(2)}`;
    aiMessage.innerText = analyzeFinances();
    aiGreeting.innerText = generateReport();
    localStorage.setItem('expenses', JSON.stringify(expenses));
};

const deleteExpense = (index) => {
    if(confirm("Deseja excluir este gasto?")) {
        expenses.splice(index, 1);
        updateUI();
    }
};

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const newExpense = {
        description: document.getElementById('desc').value,
        amount: parseFloat(document.getElementById('val').value),
        category: document.getElementById('cat').value,
        date: new Date()
    };
    expenses.push(newExpense);
    form.reset();
    updateUI();
});

updateUI();