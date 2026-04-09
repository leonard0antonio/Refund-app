// 1. Variáveis Globais e Seleção de Elementos DOM
const form = document.getElementById('expense-form');
const expenseList = document.getElementById('expense-list');
const expenseCount = document.getElementById('expense-count');
const totalAmountText = document.getElementById('total-amount');

// Array que servirá como nosso "Banco de Dados" temporário
let expenses = [];

// 2. Mapeamento de Ícones por Categoria (Usando Phosphor Icons)
const categoryIcons = {
    'Alimentação': 'ph-fork-knife',
    'Hospedagem': 'ph-bed',
    'Transporte': 'ph-car',
    'Serviços': 'ph-wrench',
    'Outros': 'ph-dots-three-circle'
};

// 3. Função para formatar valores em Reais (BRL)
function formatCurrency(value) {
    return Number(value).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

// 4. Função principal para renderizar/desenhar a lista na tela
function renderExpenses() {
    // Limpa a lista HTML antes de recriar
    expenseList.innerHTML = '';
    
    let totalAmount = 0;

    // Percorre cada despesa no array
    expenses.forEach((expense, index) => {
        // Soma o valor ao total
        totalAmount += Number(expense.amount);

        // Define qual ícone usar baseado na categoria
        const iconClass = categoryIcons[expense.category] || 'ph-receipt';

        // Cria o elemento <li>
        const li = document.createElement('li');
        li.className = 'expense-item';
        
        // Estrutura interna do item usando Template Literals
        li.innerHTML = `
            <div class="item-icon">
                <i class="ph ${iconClass}"></i>
            </div>
            <div class="item-info">
                <strong>${expense.title}</strong>
                <span>${expense.category}</span>
            </div>
            <div class="item-amount">${formatCurrency(expense.amount)}</div>
            <button class="btn-remove" onclick="removeExpense(${index})" title="Remover">
                <i class="ph ph-x"></i>
            </button>
        `;

        // Adiciona o item na lista do HTML
        expenseList.appendChild(li);
    });

    // Atualiza o contador de itens e o valor total na interface
    expenseCount.textContent = `${expenses.length} DESPESA${expenses.length !== 1 ? 'S' : ''}`;
    totalAmountText.textContent = formatCurrency(totalAmount);
}

// 5. Evento de Submissão do Formulário
form.addEventListener('submit', function(event) {
    // Evita o comportamento padrão de recarregar a página
    event.preventDefault();

    // Captura os valores digitados nos inputs
    const titleInput = document.getElementById('title').value;
    const categoryInput = document.getElementById('category').value;
    const amountInput = document.getElementById('amount').value;

    // Cria um objeto com a nova despesa
    const newExpense = {
        title: titleInput,
        category: categoryInput,
        amount: amountInput
    };

    // Adiciona ao array e manda renderizar novamente
    expenses.push(newExpense);
    renderExpenses();

    // Limpa o formulário e foca no primeiro input
    form.reset();
    document.getElementById('title').focus();
});

// 6. Função para remover uma despesa específica
// (Usamos window.removeExpense para ela ficar acessível no onclick do HTML gerado)
window.removeExpense = function(index) {
    // Remove 1 item a partir do índice (index)
    expenses.splice(index, 1);
    // Renderiza a lista atualizada
    renderExpenses();
}

// Inicialização: Renderiza a lista vazia ao carregar a página
renderExpenses();