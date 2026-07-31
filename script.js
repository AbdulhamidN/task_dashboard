const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const totalEl = document.getElementById("total");
const completedEl = document.getElementById("completed");
const remainingEl = document.getElementById("remaining");

let tasks = [];

function updateStatistics() {
    const completedCount = tasks.filter((task) => task.completed).length;
    totalEl.textContent = tasks.length;
    completedEl.textContent = completedCount;
    remainingEl.textContent = tasks.length - completedCount;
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
        listItem.className = `task-item${task.completed ? " completed" : ""}`;

        const taskText = document.createElement("span");
        taskText.textContent = task.text;
        taskText.className = "task-text";

        const completeButton = document.createElement("button");
        completeButton.type = "button";
        completeButton.className = "complete-btn";
        completeButton.textContent = task.completed ? "Completed" : "Complete";
        completeButton.dataset.index = index;

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.dataset.index = index;

        listItem.appendChild(taskText);
        listItem.appendChild(completeButton);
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

    tasks.push({ text: taskText, completed: false });
    taskInput.value = "";
    taskInput.focus();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addTask();
});

taskList.addEventListener("click", (event) => {
    if (event.target.classList.contains("complete-btn")) {
        const index = Number(event.target.dataset.index);
        toggleComplete(index);
    }

    if (event.target.classList.contains("delete-btn")) {
        const index = Number(event.target.dataset.index);
        deleteTask(index);
    }
});

renderTasks();