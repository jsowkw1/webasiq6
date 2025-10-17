let tasks = [];

const addBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");
const titleInput = document.getElementById("task-title");
const descInput = document.getElementById("task-desc");

addBtn.addEventListener("click", () => {
  const title = titleInput.value.trim();
  const desc = descInput.value.trim();

  if (title === "" || desc === "") {
    alert("Please fill out both title and description!");
    return;
  }

  const task = { title, desc, completed: false };
  tasks.push(task);
  renderTasks();

  titleInput.value = "";
  descInput.value = "";
});

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    li.innerHTML = `
      <div>
        <strong>${task.title}</strong><br>
        <small>${task.desc}</small>
      </div>
      <div>
        <button class="complete-btn">✔</button>
        <button class="delete-btn">✖</button>
      </div>
    `;

    li.querySelector(".complete-btn").addEventListener("click", () => {
      task.completed = !task.completed;
      renderTasks();
    });

    li.querySelector(".delete-btn").addEventListener("click", () => {
      tasks.splice(index, 1);
      renderTasks();
    });

    taskList.appendChild(li);
  });
}
