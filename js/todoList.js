let taskList = JSON.parse(localStorage.getItem("tasks")) || [];
let editIndex = null;

/* Save tasks */
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(taskList));
}

/* Render Tasks */
function displayTasks() {

    const list = document.getElementById("task-list");
    list.innerHTML = "";

    if (taskList.length === 0) {
        list.innerHTML = `<li class="list-group-item text-center text-muted">
            No Tasks Available
        </li>`;
        return;
    }

    taskList.forEach((task, index) => {

        const li = document.createElement("li");

        li.className = `list-group-item d-flex justify-content-between align-items-center`;

        li.innerHTML = `
            <span class="fs-5 ${task.isCompleted ? "completed" : ""}">
                ${task.name}
            </span>

            <div class="d-flex gap-3 fs-5">

                ${!task.isCompleted ? `
                <i class="bi bi-pencil-square text-warning cursor-pointer"
                    title="Edit"
                    onclick="editTask(${index})"></i>` : ""}

                <i class="bi bi-trash text-danger cursor-pointer"
                    title="Delete"
                    onclick="deleteTask(${index})"></i>

                ${!task.isCompleted ? `
                <i class="bi bi-check-circle text-success cursor-pointer"
                    title="Complete"
                    onclick="markComplete(${index})"></i>` : ""}

            </div>
        `;

        list.appendChild(li);
    });

    saveTasks();
}

/* Add Task */
document.getElementById("add-button").addEventListener("click", () => {

    const input = document.getElementById("todo-input");

    if (input.value.trim() === "") {
        alert("Task cannot be empty");
        return;
    }

    taskList.push({ name: input.value, isCompleted: false });
    ResetValuesAndDisplay();
});

/* Delete */
function deleteTask(index) {
    if (confirm("Delete this task?")) {
        taskList.splice(index, 1);
        ResetValuesAndDisplay();
    }
}

/* Complete */
function markComplete(index) {
    taskList[index].isCompleted = true;
    ResetValuesAndDisplay();
}

/* Edit */
function editTask(index) {

    document.getElementById("todo-input").value = taskList[index].name;

    document.getElementById("add-button").classList.add("d-none");
    document.getElementById("edit-button").classList.remove("d-none");

    editIndex = index;
}

/* Update */
document.getElementById("edit-button").addEventListener("click", () => {

    const input = document.getElementById("todo-input");

    if (input.value.trim() === "") {
        alert("Task cannot be empty");
        return;
    }

    taskList[editIndex].name = input.value;
    ResetValuesAndDisplay();
});

/* Reset */
function ResetValuesAndDisplay() {

    document.getElementById("todo-input").value = "";

    document.getElementById("add-button").classList.remove("d-none");
    document.getElementById("edit-button").classList.add("d-none");

    editIndex = null;
    displayTasks();
}

/* Clear Button */
document.getElementById("clear-button")
    .addEventListener("click", ResetValuesAndDisplay);
/* Initial display */
displayTasks();
