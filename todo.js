const input = document.querySelector("#input");
const list = document.querySelector("#tasks");

let tasks = JSON.parse(localStorage.getItem("tasks"));

// First visit: create three tasks with a for loop
if (tasks === null) {
  tasks = [];
  for (let i = 1; i <= 3; i++) {
    tasks.push({ text: "Առաջադրանք " + i, done: i === 1 });
  }
}
let count = tasks.length;

function update() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  let completed = 0;
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].done) completed++;
  }
  document.querySelector("#counter").textContent = "Tasks: " + count;
  document.querySelector("#progress").style.width = (count ? completed / count * 100 : 0) + "%";
  document.querySelector("#done").hidden = !(count > 0 && completed === count);
}

function createCard(task) {
  const item = document.createElement("li");
  const box = document.createElement("input");
  const text = document.createElement("span");
  const remove = document.createElement("button");
  box.type = "checkbox";
  box.checked = task.done;
  box.setAttribute("aria-label", "Complete " + task.text);
  text.textContent = task.text;
  remove.textContent = "🗑️";
  remove.setAttribute("aria-label", "Delete " + task.text);
  if (task.done) item.classList.add("completed");

  box.addEventListener("change", function () {
    task.done = box.checked;
    item.classList.toggle("completed", task.done);
    update();
  });
  remove.addEventListener("click", function () {
    tasks.splice(tasks.indexOf(task), 1);
    count--;
    item.remove();
    update();
  });
  item.append(box, text, remove);
  list.appendChild(item);
}

function addTask() {
  const value = input.value.trim();
  if (value === "") {
    input.focus();
    return;
  }
  const task = { text: value, done: false };
  tasks.push(task);
  count++;
  createCard(task);
  update();
  input.value = "";
}

document.querySelector("#add").addEventListener("click", addTask);
input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") addTask();
});
for (let i = 0; i < tasks.length; i++) createCard(tasks[i]);
update();
