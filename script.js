let transactions = [];
const goalAmount = 5000; 

function updateUI() {
    const balance = transactions.reduce((acc, item) => acc + item.amount, 0);
    const balanceEl = document.getElementById('balance');
    const progressFill = document.getElementById('progress-fill');
    const percentEl = document.getElementById('goal-percent');
    const listEl = document.getElementById('transaction-list');

    // Atualiza Saldo
    balanceEl.innerText = `R$ ${balance.toFixed(2)}`;

    // Atualiza Barra de Meta
    let percent = (balance / goalAmount) * 100;
    percent = percent > 100 ? 100 : percent < 0 ? 0 : percent;
    progressFill.style.width = `${percent}%`;
    percentEl.innerText = `${Math.round(percent)}%`;

    // Atualiza Lista com Botão Excluir
    listEl.innerHTML = "";
    transactions.forEach((t, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            ${t.desc} <span>R$ ${t.amount.toFixed(2)}</span>
            <button class="delete-btn" onclick="removeTransaction(${index})">X</button>
        `;
        listEl.appendChild(li);
    });
}

function addTransaction() {
    const desc = document.getElementById('desc').value;
    const amount = parseFloat(document.getElementById('amount').value);

    if (desc === "" || isNaN(amount)) return alert("Preencha os campos corretamente!");

    transactions.push({ desc, amount });
    updateUI();

    document.getElementById('desc').value = "";
    document.getElementById('amount').value = "";
}

// NOVA FUNÇÃO: Remove a transação pelo índice no array
function removeTransaction(index) {
    transactions.splice(index, 1); // Remove o item da lista
    updateUI(); // Atualiza o ecrã
}let tasks = [];

function addTask() {
    const taskInput = document.getElementById('task-input');
    const taskText = taskInput.value;

    if (taskText === "") return alert("Digite uma tarefa!");

    tasks.push({ text: taskText, completed: false });
    taskInput.value = "";
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

function renderTasks() {
    const taskList = document.getElementById('task-list');
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${index})">
            <span>${task.text}</span>
            <button class="del-task" onclick="deleteTask(${index})">×</button>
        `;
        taskList.appendChild(li);
    });
}let metas = [];
let currentMetaIndex = null;

function createMeta() {
    const title = document.getElementById('meta-title').value;
    if (!title) return alert("Dê um título!");
    
    metas.push({
        title: title,
        tasks: [],
        finances: [],
        total: 0
    });
    
    document.getElementById('meta-title').value = "";
    renderMetas();
}

function renderMetas() {
    const grid = document.getElementById('meta-grid');
    grid.innerHTML = "";
    metas.forEach((meta, index) => {
        grid.innerHTML += `
            <div class="meta-card" onclick="openMeta(${index})">
                <div style="font-size: 30px;">📂</div>
                <strong>${meta.title}</strong>
                <p>R$ ${meta.total.toFixed(2)}</p>
            </div>
        `;
    });
}

function openMeta(index) {
    currentMetaIndex = index;
    document.getElementById('details-area').style.display = "block";
    updateDetails();
}

function closeDetails() {
    document.getElementById('details-area').style.display = "none";
    renderMetas();
}

function addMoney() {
    const val = parseFloat(document.getElementById('money-input').value);
    if (isNaN(val)) return;
    metas[currentMetaIndex].finances.push(val);
    metas[currentMetaIndex].total += val;
    document.getElementById('money-input').value = "";
    updateDetails();
}

function addTask() {
    const text = document.getElementById('task-input').value;
    if (!text) return;
    metas[currentMetaIndex].tasks.push({text: text, done: false});
    document.getElementById('task-input').value = "";
    updateDetails();
}

function updateDetails() {
    const meta = metas[currentMetaIndex];
    document.getElementById('current-meta-title').innerText = meta.title;
    document.getElementById('meta-total').innerText = `R$ ${meta.total.toFixed(2)}`;
    
    // Renderiza Tasks
    const tList = document.getElementById('task-list');
    tList.innerHTML = meta.tasks.map((t, i) => `<li><input type="checkbox" ${t.done ? 'checked' : ''}> ${t.text}</li>`).join('');
    
    // Renderiza Finanças
    const mList = document.getElementById('money-list');
    mList.innerHTML = meta.finances.map(f => `<li>Entrada: R$ ${f.toFixed(2)}</li>`).join('');
}