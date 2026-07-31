const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const totalEl = document.getElementById("total");
const completedEl = document.getElementById("completed");
const remainingEl = document.getElementById("remaining");

let tasks = [];

function updateStatistics() {
    totalEl.textContent = tasks.length;
    completedEl.textContent = 0;
    remainingEl.textContent = tasks.length;
}

function renderTasks() {
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        const emptyItem = document.createElement("li");
        emptyItem.className = "empty-state";
        emptyItem.textContent = "No tasks yet. Add your first task above.";
        taskList.appendChild(emptyItem);
        updateStatistics();
        return;
    }

    tasks.forEach((task) => {
        const listItem = document.createElement("li");
        listItem.className = "task-item";
        listItem.textContent = task.text;
        taskList.appendChild(listItem);
    });

    updateStatistics();
}

function addTask() {
    const taskText = taskInput.value.trim();

    if (!taskText) {
        taskInput.focus();
        return;
    }

    tasks.push({ text: taskText });
    taskInput.value = "";
    taskInput.focus();
    renderTasks();
}

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addTask();
});

renderTasks();