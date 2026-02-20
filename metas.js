document.getElementById('meta-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('meta-name').value;
    const total = parseFloat(document.getElementById('meta-total').value);
    const saved = parseFloat(document.getElementById('meta-saved').value) || 0;
    const deadline = new Date(document.getElementById('meta-deadline').value);
    const priority = document.getElementById('meta-priority').value;

    const percent = Math.min((saved / total) * 100, 100).toFixed(1);
    const remaining = total - saved;

    const hoje = new Date();
    const mesesRestantes = (deadline.getFullYear() - hoje.getFullYear()) * 12 + (deadline.getMonth() - hoje.getMonth());
    const valorMensal = mesesRestantes > 0 ? (remaining / mesesRestantes).toFixed(2) : remaining;


    const goalList = document.getElementById('goals-list');
    const card = document.createElement('div');
    card.className = 'goal-card fade-in-sutil';
    
    card.innerHTML = `
        <span class="badge-priority ${priority.toLowerCase()}">${priority}</span>
        <h4>${name}</h4>
        <div class="progress-container">
            <div class="progress-bar" style="width: ${percent}%"></div>
        </div>
        <p><strong>R$ ${saved.toLocaleString()}</strong> de R$ ${total.toLocaleString()}</p>
        <p><small>${percent}% concluído - Faltam R$ ${remaining.toLocaleString()}</small></p>
        <hr style="opacity: 0.1; margin: 10px 0;">
        <p style="font-size: 0.85em; color: #00f2fe;">
            💡 Guarde <strong>R$ ${valorMensal}</strong>/mês para atingir o objetivo.
        </p>
    `;

    goalList.prepend(card);
    

    if(percent >= 100) alert("🎉 Parabéns! Você atingiu sua meta: " + name);

    this.reset();
});