// =========================
// Task Manager
// =========================

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// DOM Elements
const taskName = document.getElementById("taskName");
const category = document.getElementById("category");
const deadline = document.getElementById("deadline");
const status = document.getElementById("status");

const filterStatus = document.getElementById("filterStatus");
const filterCategory = document.getElementById("filterCategory");

const taskList = document.getElementById("taskList");

document
    .getElementById("addTask")
    .addEventListener("click", addTask);

filterStatus.addEventListener("change", displayTasks);
filterCategory.addEventListener("input", displayTasks);

// =========================
// Save to Local Storage
// =========================
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// =========================
// Add Task
// =========================
function addTask() {

    if (
        taskName.value.trim() === "" ||
        category.value.trim() === "" ||
        deadline.value === ""
    ) {
        alert("Please complete all fields.");
        return;
    }

    const task = {
        name: taskName.value.trim(),
        category: category.value.trim(),
        deadline: deadline.value,
        status: status.value
    };

    tasks.push(task);

    saveTasks();

    clearInputs();

    displayTasks();
}

// =========================
// Clear Inputs
// =========================
function clearInputs() {

    taskName.value = "";
    category.value = "";
    deadline.value = "";
    status.value = "In Progress";

}

// =========================
// Check Overdue Tasks
// =========================
function checkOverdue(task) {

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const dueDate = new Date(task.deadline);

    if (
        dueDate < today &&
        task.status !== "Completed"
    ) {
        task.status = "Overdue";
    }

}

// =========================
// Delete Task
// =========================
function deleteTask(index) {

    if (confirm("Delete this task?")) {

        tasks.splice(index, 1);

        saveTasks();

        displayTasks();

    }

}

// =========================
// Update Status
// =========================
function updateStatus(index, newStatus) {

    tasks[index].status = newStatus;

    saveTasks();

    displayTasks();

}

// =========================
// Display Tasks
// =========================
function displayTasks() {

    taskList.innerHTML = "";

    // Check for overdue tasks
    tasks.forEach(task => checkOverdue(task));

    saveTasks();

    // Apply filters
    const filteredTasks = tasks.filter(task => {

        const statusMatch =
            filterStatus.value === "All" ||
            task.status === filterStatus.value;

        const categoryMatch =
            filterCategory.value === "" ||
            task.category
                .toLowerCase()
                .includes(filterCategory.value.toLowerCase());

        return statusMatch && categoryMatch;

    });

    // Display filtered tasks
    filteredTasks.forEach(task => {

        const index = tasks.indexOf(task);

        let badgeColor = "";

        switch (task.status) {

            case "Completed":
                badgeColor = "success";
                break;

            case "Overdue":
                badgeColor = "danger";
                break;

            default:
                badgeColor = "warning";
        }

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>${task.name}</td>

            <td>${task.category}</td>

            <td>${task.deadline}</td>

            <td>

                <select
                    class="form-select form-select-sm"
                    onchange="updateStatus(${index}, this.value)">

                    <option value="In Progress"
                        ${task.status === "In Progress" ? "selected" : ""}>
                        In Progress
                    </option>

                    <option value="Completed"
                        ${task.status === "Completed" ? "selected" : ""}>
                        Completed
                    </option>

                    <option value="Overdue"
                        ${task.status === "Overdue" ? "selected" : ""}>
                        Overdue
                    </option>

                </select>

                <span class="badge bg-${badgeColor} mt-2">
                    ${task.status}
                </span>

            </td>

            <td>

                <button
                    class="btn btn-danger btn-sm"
                    onclick="deleteTask(${index})">

                    <i class="bi bi-trash"></i>
                    Delete

                </button>

            </td>

        `;

        taskList.appendChild(row);

    });

}

// =========================
// Initial Display
// =========================
displayTasks();