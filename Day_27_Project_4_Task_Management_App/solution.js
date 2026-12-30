// Day 27: Project 4 - Task Management App
// Add tasks with a due date and a priority, tick them off, edit them and delete them.
// Everything is saved in localStorage (Day 20), so your list is still there tomorrow.

// Step 2: add and save tasks

const taskForm = document.getElementById("task-form");
const titleInput = document.getElementById("title-input");
const descriptionInput = document.getElementById("description-input");
const dueInput = document.getElementById("due-input");
const priorityInput = document.getElementById("priority-input");
const saveButton = document.getElementById("save-button");
const cancelButton = document.getElementById("cancel-button");

// Each task looks like { title, description, due, priority, done }.
// due is the date input's text, like "2026-12-20", or "" when there's no due date.
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// The task being edited, or null while the form adds new ones (Step 4 sets it)
let editingTask = null;

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Back to an empty "Add task" form
function resetForm() {
  taskForm.reset(); // empties every field and picks Medium again
  editingTask = null;
  saveButton.textContent = "Add task";
  cancelButton.classList.add("hidden");
}

// Task 4: one handler both adds new tasks and saves edited ones
taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = titleInput.value.trim();
  if (title === "") return; // no title, no task

  const description = descriptionInput.value.trim();
  if (editingTask === null) {
    tasks.push({ title, description, due: dueInput.value, priority: priorityInput.value, done: false });
    console.log(`Added: ${title}`);
  } else {
    // Task 8: change the task itself, so it keeps its place in the list
    editingTask.title = title;
    editingTask.description = description;
    editingTask.due = dueInput.value;
    editingTask.priority = priorityInput.value;
    console.log(`Updated: ${title}`);
  }
  saveTasks();
  resetForm();
  showTasks();
});

// Step 3: show the tasks

const taskList = document.getElementById("task-list");
const tasksLeft = document.getElementById("tasks-left");

// Today as text, like "2026-12-14": the same shape the date input gives us
function todayText() {
  const now = new Date();
  const month = now.getMonth() + 1; // getMonth() counts January as 0
  const day = now.getDate();
  return `${now.getFullYear()}-${month < 10 ? "0" + month : month}-${day < 10 ? "0" + day : day}`;
}

// Dates written biggest part first compare fine as text: "2026-01-05" < "2026-12-14"
function isOverdue(task) {
  return task.due !== "" && task.due < todayText() && !task.done;
}

// Task 5: one list item with everything about a task
function makeTaskItem(task) {
  const item = document.createElement("li");
  item.className = "task";
  if (task.done) item.classList.add("done");
  if (isOverdue(task)) item.classList.add("overdue");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.done;

  const body = document.createElement("div");
  body.className = "task-body";
  const title = document.createElement("h3");
  title.textContent = task.title;
  body.append(title);
  if (task.description !== "") {
    const description = document.createElement("p");
    description.textContent = task.description;
    body.append(description);
  }

  const details = document.createElement("p");
  const badge = document.createElement("span");
  badge.className = `badge ${task.priority}`; // the CSS picks a colour for each priority
  badge.textContent = task.priority;
  details.append(badge);
  if (task.due !== "") {
    const due = document.createElement("span");
    due.className = "due";
    due.textContent = isOverdue(task) ? `Overdue! Was due ${task.due}` : `Due ${task.due}`;
    details.append(due);
  }
  body.append(details);

  const editButton = document.createElement("button");
  editButton.className = "secondary";
  editButton.textContent = "Edit";
  const deleteButton = document.createElement("button");
  deleteButton.className = "delete";
  deleteButton.textContent = "Delete";

  // Step 4 writes these three functions. Each arrow function remembers its own task (Day 15).
  checkbox.addEventListener("change", () => toggleDone(task));
  editButton.addEventListener("click", () => startEditing(task));
  deleteButton.addEventListener("click", () => deleteTask(task));

  item.append(checkbox, body, editButton, deleteButton);
  return item;
}

function showTasks() {
  const visible = sortTasks(tasks.filter(matchesFilter)); // Step 5 writes these two
  taskList.textContent = "";

  if (visible.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = tasks.length === 0 ? "No tasks yet. Add one above!" : "Nothing to show here.";
    taskList.append(empty);
  }
  for (const task of visible) {
    taskList.append(makeTaskItem(task));
  }

  // The counter counts every unfinished task, whatever the filter shows
  const left = tasks.filter((task) => !task.done).length;
  tasksLeft.textContent = left === 1 ? "1 task left" : `${left} tasks left`;
}

// Step 4: done, edit and delete

function toggleDone(task) {
  task.done = !task.done;
  saveTasks();
  showTasks();
}

// Task 7: fill the form with the task, and turn "Add task" into "Save changes"
function startEditing(task) {
  editingTask = task;
  titleInput.value = task.title;
  descriptionInput.value = task.description;
  dueInput.value = task.due;
  priorityInput.value = task.priority;
  saveButton.textContent = "Save changes";
  cancelButton.classList.remove("hidden");
  titleInput.focus();
}

cancelButton.addEventListener("click", resetForm);

// Tasks 9 and 10: ask first, because a deleted task is gone for good
function deleteTask(task) {
  if (!confirm(`Delete "${task.title}"?`)) return;
  tasks = tasks.filter((other) => other !== task);
  if (editingTask === task) resetForm(); // no point editing a task that's gone
  saveTasks();
  showTasks();
  console.log(`Deleted: ${task.title}`);
}

// Step 5: filters and sorting

const showAll = document.getElementById("show-all");
const showActive = document.getElementById("show-active");
const showDone = document.getElementById("show-done");
const sortSelect = document.getElementById("sort-select");

let currentFilter = "all"; // "all", "active" or "done"

function matchesFilter(task) {
  if (currentFilter === "active") return !task.done;
  if (currentFilter === "done") return task.done;
  return true; // "all"
}

function setFilter(filter, chosenButton) {
  currentFilter = filter;
  for (const button of [showAll, showActive, showDone]) {
    button.classList.remove("active");
  }
  chosenButton.classList.add("active");
  showTasks();
}

showAll.addEventListener("click", () => setFilter("all", showAll));
showActive.addEventListener("click", () => setFilter("active", showActive));
showDone.addEventListener("click", () => setFilter("done", showDone));

// Lower numbers go first
const priorityOrder = { high: 1, medium: 2, low: 3 };

function compareDue(a, b) {
  // No due date? Pretend it's a long way off, so those tasks go last.
  const dueA = a.due === "" ? "9999-12-31" : a.due;
  const dueB = b.due === "" ? "9999-12-31" : b.due;
  if (dueA < dueB) return -1;
  if (dueA > dueB) return 1;
  return 0;
}

// filter already made a new list, so sorting it leaves the saved order alone
function sortTasks(list) {
  if (sortSelect.value === "due") list.sort(compareDue);
  if (sortSelect.value === "priority") list.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
  return list;
}

sortSelect.addEventListener("change", showTasks);

// Draw the saved tasks once, now that everything above exists
showTasks();
