# Day 27: Project 4 - Task Management App

Run: Open index.html in your browser (double-click it), and press F12 → Console to see the logs.

## What we're building

A to-do list where you add tasks with a due date and a priority, tick them off, edit them, delete them, and sort and filter them.

```text
┌─────────────────────────────────────────────┐
│                  My Tasks                   │
│ [ What needs doing?                       ] │
│ [ Details (optional)                      ] │
│ Due [date]  Priority [Medium v]  [Add task] │
│ (All) (Active) (Done)    Sort by [Order v]  │
│ ┌─────────────────────────────────────────┐ │
│ │ [ ] Pay rent              [Edit][Delete]│ │
│ │     Send it to Meera                    │ │
│ │     High  Overdue! Was due 2020-01-15   │ │
│ ├─────────────────────────────────────────┤ │
│ │ [x] Buy milk (crossed off)[Edit][Delete]│ │
│ └─────────────────────────────────────────┘ │
│                 1 task left                 │
└─────────────────────────────────────────────┘
```

Overdue tasks turn red. Everything is saved in `localStorage` (Day 20), so your tasks are still there after a reload.

New tools today: `<input type="date">` gives the chosen date as text, like `"2026-12-20"`. A checkbox's `checked` is `true` when it's ticked. `confirm("Sure?")` shows an OK/Cancel box and gives back `true` or `false`. `form.reset()` empties every field of a form.

## Step 1: the page

Make a folder with `index.html`, `style.css` and `solution.js`. The form has a title, details, a due date and a priority (Low, Medium or High). Cancel gets `type="button"`, so clicking it doesn't send the form:

```html
<!-- index.html -->
    <form id="task-form" class="task-form">
      <input id="title-input" placeholder="What needs doing?" maxlength="60" autocomplete="off">
      <textarea id="description-input" placeholder="Details (optional)" rows="2"></textarea>
      <div class="form-row">
        <label>Due <input id="due-input" type="date"></label>
        <label>Priority
          <select id="priority-input">
<!-- ... -->
          </select>
        </label>
        <button id="save-button">Add task</button>
        <button id="cancel-button" type="button" class="secondary hidden">Cancel</button>
      </div>
    </form>
<!-- ... -->
    <ul id="task-list" class="task-list"></ul>
    <p id="tasks-left" class="tasks-left"></p>
```

Between the form and the list sit the filter buttons and the sort menu (Step 5). The CSS gives each priority its own badge colour, crosses off `.done` tasks and paints `.overdue` ones red. Full code in [index.html](index.html) and [style.css](style.css). **You should now see** the form, with Medium already picked.

## Step 2: add and save tasks

All tasks live in one list, saved as JSON. Submitting the form checks the title, adds a task object, saves, and draws the list again:

```js
// solution.js
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
// ...
taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = titleInput.value.trim();
  if (title === "") return; // no title, no task

  const description = descriptionInput.value.trim();
  if (editingTask === null) {
    tasks.push({ title, description, due: dueInput.value, priority: priorityInput.value, done: false });
    console.log(`Added: ${title}`);
  } else {
// ...
  }
  saveTasks();
  resetForm();
  showTasks();
});
```

`saveTasks()` writes `tasks` to `localStorage`, and `resetForm()` calls `taskForm.reset()`. `editingTask` stays `null` until Step 4. Full code in [solution.js](solution.js). **You should now see** "Added: Buy milk" in the Console when you add "Buy milk".

## Step 3: show the tasks

`showTasks()` builds one `<li>` per task, with its title, details, priority badge and due date, then updates the counter. The dates look like `"2026-12-14"`, biggest part first, so comparing them as text works:

```js
// solution.js
function isOverdue(task) {
  return task.due !== "" && task.due < todayText() && !task.done;
}
// ...
  if (task.done) item.classList.add("done");
  if (isOverdue(task)) item.classList.add("overdue");
// ...
  // Step 4 writes these three functions. Each arrow function remembers its own task (Day 15).
  checkbox.addEventListener("change", () => toggleDone(task));
  editButton.addEventListener("click", () => startEditing(task));
  deleteButton.addEventListener("click", () => deleteTask(task));
// ...
  // The counter counts every unfinished task, whatever the filter shows
  const left = tasks.filter((task) => !task.done).length;
  tasksLeft.textContent = left === 1 ? "1 task left" : `${left} tasks left`;
}
```

`todayText()` builds today's date in the same shape, with `getFullYear()`, `getMonth() + 1` and `getDate()`. `showTasks()` also asks Step 5 which tasks to show and in what order, so the page works once all five steps are in. Full code in [solution.js](solution.js). **You should now see** your tasks, with a red one for anything due before today.

## Step 4: done, edit and delete

Ticking the checkbox flips `task.done`. Edit copies the task into the form, and remembers which task it is in `editingTask`. Then the `else` from Step 2 changes that same object, so it keeps its place in the list:

```js
// solution.js
  } else {
    // Task 8: change the task itself, so it keeps its place in the list
    editingTask.title = title;
// ...
function startEditing(task) {
  editingTask = task;
  titleInput.value = task.title;
// ...
  saveButton.textContent = "Save changes";
  cancelButton.classList.remove("hidden");
  titleInput.focus();
}
// ...
function deleteTask(task) {
  if (!confirm(`Delete "${task.title}"?`)) return;
  tasks = tasks.filter((other) => other !== task);
// ...
}
```

Full code in [solution.js](solution.js). **You should now see** a crossed-off task when you tick it, "Save changes" while editing, and an OK/Cancel box before anything is deleted.

## Step 5: filters and sorting

A filter decides which tasks to show. Sorting puts them in order, with `sort` and a compare function (Day 18):

```js
// solution.js
let currentFilter = "all"; // "all", "active" or "done"

function matchesFilter(task) {
  if (currentFilter === "active") return !task.done;
  if (currentFilter === "done") return task.done;
  return true; // "all"
}
// ...
// Lower numbers go first
const priorityOrder = { high: 1, medium: 2, low: 3 };
// ...
// filter already made a new list, so sorting it leaves the saved order alone
function sortTasks(list) {
  if (sortSelect.value === "due") list.sort(compareDue);
  if (sortSelect.value === "priority") list.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
  return list;
}
```

`compareDue` compares the dates as text and puts tasks with no date last. Full code in [solution.js](solution.js). **You should now see** only unfinished tasks under Active, and the most urgent task on top when you sort by due date.

## Tasks (and the step that builds each one)

1. Set up a project folder with the basic HTML for the app. *(Step 1)*
2. Add a CSS file, with a container for the tasks and a form for new ones. *(Step 1)*
3. Add a form with fields for the task: title, description and due date (we add a priority too). Style it. *(Step 1)*
4. Handle the form: make a task object, add it to the list of tasks, and show it. *(Step 2)*
5. Write a function that shows every task with its title, description and due date. *(Step 3)*
6. Style the task list so it looks good. *(Steps 1 and 3)*
7. Give each task an "Edit" button that fills the form with its details. *(Step 4)*
8. Update the task in the list and show the list again after an edit. *(Steps 2 and 4)*
9. Give each task a "Delete" button that removes it and shows the list again. *(Step 4)*
10. Ask for confirmation before deleting, so nothing goes by accident. *(Step 4)*
11. **Task creation script:** add new tasks from the form and show them. *(Step 2)*
12. **Task display script:** show every task with its details and styling. *(Step 3)*
13. **Task update script:** edit a task, change it in the list and show it again. *(Steps 2 and 4)*
14. **Task deletion script:** delete a task after a confirmation, and show the list again. *(Step 4)*

Answers: [index.html](index.html), [style.css](style.css) and [solution.js](solution.js).

## Ideas to try next

- Add a search box that only shows tasks whose title `includes` what you type, using the `input` event (Day 10).
- Add a "Clear done" button that keeps only the unfinished tasks, with `filter`.
- Save the chosen filter and sort in `localStorage` too, so they're still picked after a reload.

## Quiz

1. Why can we compare `"2026-01-05" < "2026-12-14"` as plain text?
2. Saving an edit only changes `editingTask.title` and friends. Why does the task in `tasks` change too?
3. Why doesn't sorting by priority change the order saved in `localStorage`?

<details><summary>Answers</summary>

1. Both have the same length and put the year first, then the month, then the day. So comparing them letter by letter gives the same answer as comparing the dates.
2. `editingTask` isn't a copy. It's the same object that sits in `tasks`, so changing one changes the other.
3. `sortTasks` sorts the new list that `filter` made, not `tasks` itself, and only `tasks` is saved.

</details>

## Next

[Day 28: Project 5: E-commerce Website](../Day_28_Project_5_E-commerce_Website/)
