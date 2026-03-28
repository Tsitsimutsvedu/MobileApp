let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
let taskCount = document.getElementById("taskCount");

let tasks = [];

// Load tasks from localStorage
function loadTasks() {
    let saved = localStorage.getItem("tasks");
    if (saved) {
        tasks = JSON.parse(saved);
    }
    renderTasks();
}

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add task
function addTask() {
    let text = taskInput.value.trim();

    if (text === "") {
        alert("Enter a task");
        return;
    }

    let task = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(task);
    taskInput.value = "";

    saveTasks();
    renderTasks();
}

// Render tasks
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        let li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        let span = document.createElement("span");
        span.textContent = task.text;

        // Toggle complete
        span.onclick = () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        };

        // Delete button
        let delBtn = document.createElement("button");
        delBtn.textContent = "X";
        delBtn.className = "delete";

        delBtn.onclick = () => {
            deleteTask(task.id);
        };

        li.appendChild(span);
        li.appendChild(delBtn);

        taskList.appendChild(li);
    });

    updateCount();
}

// Delete task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

// Update count
function updateCount() {
    taskCount.textContent = tasks.length + " tasks";
}

// Event listeners
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

// Initialize
loadTasks();