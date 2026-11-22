// Get HTML Elements

const taskInput = document.getElementById("taskInput");
const subjectInput = document.getElementById("subjectInput");
const deadlineInput = document.getElementById("deadlineInput");
const taskList = document.getElementById("taskList");


// Load Tasks From LocalStorage

let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];


// Display Current Date

document.getElementById("currentDate").innerText =
    new Date().toDateString();


// Add Task

function addTask() {

    const taskName = taskInput.value.trim();
    const subject = subjectInput.value;
    const deadline = deadlineInput.value;

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    const task = {
        id: Date.now(),
        name: taskName,
        subject: subject,
        deadline: deadline,
        completed: false
    };

    tasks.push(task);

    saveTasks();

    taskInput.value = "";
    deadlineInput.value = "";

}


// Save Tasks

function saveTasks() {

    localStorage.setItem("studyTasks", JSON.stringify(tasks));

    displayTasks();

    updateDashboard();

}


// Display Tasks

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task) => {

        const div = document.createElement("div");

        div.className = "task-item";

        if (task.completed) {
            div.classList.add("completed");
        }

        div.innerHTML = `

            <div>
                <h3>${escapeHTML(task.name)}</h3>

                <p>
                    Subject: ${escapeHTML(task.subject)}
                    |
                    Deadline: ${task.deadline || "Not set"}
                </p>
            </div>

            <div class="task-actions">

                <button class="complete-btn"
                    onclick="toggleTask(${task.id})">

                    ${task.completed ? "Undo" : "Complete"}

                </button>

                <button class="edit-btn"
                    onclick="editTask(${task.id})">

                    Edit

                </button>

                <button class="delete-btn"
                    onclick="deleteTask(${task.id})">

                    Delete

                </button>

            </div>

        `;

        taskList.appendChild(div);

    });

}


// Prevent HTML Injection in Task Names

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(char) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[char];

    });

}


// Complete / Undo Task

function toggleTask(id) {

    tasks = tasks.map((task) => {

        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;

    });

    saveTasks();

}


// Delete Task

function deleteTask(id) {

    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    tasks = tasks.filter((task) => task.id !== id);

    saveTasks();

}


// Edit Task

function editTask(id) {

    const task = tasks.find((task) => task.id === id);

    const newName = prompt("Enter updated task name:", task.name);

    if (newName === null || newName.trim() === "") {
        return;
    }

    task.name = newName.trim();

    saveTasks();

}


// Update Dashboard

function updateDashboard() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("totalTasks").innerText = total;

    document.getElementById("completedTasks").innerText = completed;

    document.getElementById("pendingTasks").innerText = pending;

    document.getElementById("completion").innerText =
        percentage + "%";

    document.getElementById("progressFill").style.width =
        percentage + "%";

    document.getElementById("progressText").innerText =
        percentage + "% Completed";

}


// Pomodoro Timer

let timeLeft = 25 * 60;

let timerInterval = null;


function updateTimerDisplay() {

    const minutes = Math.floor(timeLeft / 60);

    const seconds = timeLeft % 60;

    document.getElementById("timerDisplay").innerText =

        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");

}


// Start Timer

function startTimer() {

    if (timerInterval !== null) {
        return;
    }

    timerInterval = setInterval(() => {

        if (timeLeft > 0) {

            timeLeft--;

            updateTimerDisplay();

        } else {

            clearInterval(timerInterval);

            timerInterval = null;

            alert("Time is up! Take a break.");

        }

    }, 1000);

}


// Pause Timer

function pauseTimer() {

    clearInterval(timerInterval);

    timerInterval = null;

}


// Reset Timer

function resetTimer() {

    pauseTimer();

    timeLeft = 25 * 60;

    updateTimerDisplay();

}


// Motivational Quotes

const quotes = [

    "Success is the sum of small efforts repeated every day.",

    "Don't watch the clock; do what it does. Keep going.",

    "Believe in yourself and all that you are.",

    "The secret of getting ahead is getting started.",

    "Your future depends on what you do today."

];


function showQuote() {

    const randomIndex = Math.floor(
        Math.random() * quotes.length
    );

    document.getElementById("quoteText").innerText =
        quotes[randomIndex];

}


// Initialize Website

displayTasks();

updateDashboard();

updateTimerDisplay();

showQuote();