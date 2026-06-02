// 1. SELECTORS
const enterTask = document.getElementById("enterTask");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const filterBtns = document.querySelectorAll(".filter-btn");

// 2. STATE MANAGEMENT
// Load from localStorage or default to empty array
let tasks = JSON.parse(localStorage.getItem("todo_tasks")) || [];
let currentFilter = "all";

// 3. CORE FUNCTIONS
function saveAndRender() {
    localStorage.setItem("todo_tasks", JSON.stringify(tasks));
    render();
}

function render() {
    let filteredTasks = tasks;
    
    if (currentFilter === "active") {
        filteredTasks = tasks.filter(t => !t.completed);
    } else if (currentFilter === "completed") {
        filteredTasks = tasks.filter(t => t.completed);
    }

    taskList.innerHTML = filteredTasks.map(task => `
        <li class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
            <input type="checkbox"  id="taskCheckBox" ${task.completed ? 'checked' : ''} class="toggle-check">
            <span class="task-text" contenteditable="true">${task.title}</span>
            <button class="delete-btn" id="deleteTask">❌</button>
        </li>
    `).join('');
}

// 4. EVENT DELEGATION (The "One Parent" Rule)
taskList.addEventListener('click', (e) => {
    const parentLi = e.target.closest('li');
    if (!parentLi) return;
    const id = parentLi.dataset.id;

    // Handle Delete
    if (e.target.classList.contains('delete-btn')) {
        tasks = tasks.filter(t => t.id !== id);
        saveAndRender();
    }

    // Handle Mark Complete
    if (e.target.classList.contains('toggle-check')) {
        tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
        saveAndRender();
    }
});

// Handle Edit (using blur event on contenteditable)
taskList.addEventListener('focusout', (e) => {
    if (e.target.classList.contains('task-text')) {
        const id = e.target.closest('li').dataset.id;
        const newTitle = e.target.innerText.trim();
        tasks = tasks.map(t => t.id === id ? { ...t, title: newTitle } : t);
        saveAndRender();
    }
});

// 5. ADD TASK & FILTERS
addTaskBtn.addEventListener('click', () => {
    const val = enterTask.value.trim();
    if (!val) return;

    const newTask = {
        id: Date.now().toString(), // Simple unique ID
        title: val,
        completed: false,
        createdAt: Date.now()
    };

    tasks.push(newTask);
    enterTask.value = "";
    saveAndRender();
});

// Filter Event Delegation
document.querySelector('.filters').addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
        filterBtns.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        currentFilter = e.target.dataset.filter;
        render();
    }
});

// Initial Render
render();