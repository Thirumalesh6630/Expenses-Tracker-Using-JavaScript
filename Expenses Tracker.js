const balanceEl = document.getElementById('balance');
const incomeEl = document.getElementById('income');
const expenseEl = document.getElementById('expense');
const transactionsEl = document.getElementById('transactions');
const form = document.getElementById('transaction-form');
const textEl = document.getElementById('text');
const amountEl = document.getElementById('amount');
const typeEl = document.getElementById('type');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];


form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = textEl.value.trim();
    const amount = +amountEl.value.trim();
    const type = typeEl.value;

    if (text === '' || amount === 0) return;

    const transaction = {
        id: Date.now(),
        text,
        amount,
        type
    };

    transactions.push(transaction);
    updateLocalStorage();
    renderTransactions();
    form.reset();
});


function renderTransactions() {
    transactionsEl.innerHTML = '';
    transactions.forEach(tr => {
        const li = document.createElement('li');
        li.classList.add('transaction', tr.type);
        li.innerHTML = `
      ${tr.text} <span>$${tr.amount}</span>
      <button class="delete-btn" onclick="removeTransaction(${tr.id})">X</button>
    `;
        transactionsEl.appendChild(li);
    });
    updateBalance();
}


function removeTransaction(id) {
    transactions = transactions.filter(tr => tr.id !== id);
    updateLocalStorage();
    renderTransactions();
}

function updateBalance() {
    const income = transactions
        .filter(tr => tr.type === 'income')
        .reduce((acc, tr) => acc + tr.amount, 0);

    const expense = transactions
        .filter(tr => tr.type === 'expense')
        .reduce((acc, tr) => acc + tr.amount, 0);

    const balance = income - expense;

    balanceEl.textContent = balance;
    incomeEl.textContent = income;
    expenseEl.textContent = expense;
}



function updateLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

renderTransactions();