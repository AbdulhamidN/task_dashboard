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

    tasks.forEach((task, index) => {
        const listItem = document.createElement("li");
        listItem.className = "task-item";

        const taskText = document.createElement("span");
        taskText.textContent = task.text;

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.dataset.index = index;

        listItem.appendChild(taskText);
        listItem.appendChild(deleteButton);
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

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addTask();
});

taskList.addEventListener("click", (event) => {
    if (event.target.classList.contains("delete-btn")) {
        const index = Number(event.target.dataset.index);
        deleteTask(index);
    }
});

renderTasks();