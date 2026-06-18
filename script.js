const searchInput = document.querySelector("#search-task");
const filterCategory = document.querySelector("#filter-category");
const clearAllBtn = document.querySelector("#clear-all-btn");
const pendingCountEl = document.querySelector("#pending-count");
const completedCountEl = document.querySelector("#completed-count");
const theme = document.querySelector("#theme");
const body = document.body;
const form = document.querySelector("form");
const tasks = document.querySelector(".tasks");
const taskTitle = document.querySelector("#task-title");
const taskCategory = document.querySelector("#task-category");
const grandParent = document.getElementById("grandparent");
const parent = document.getElementById("parent");
const child = document.getElementById("childButton");
const logList = document.getElementById("propagationLog");

function updateCounters() {
  const allCards = document.querySelectorAll(".task-card");
  const completedCards = document.querySelectorAll(
    '.task-card[data-status="done"]',
  );

  completedCountEl.textContent = completedCards.length;
  pendingCountEl.textContent = allCards.length - completedCards.length;
}

function filterTasks() {
  const searchText = searchInput.value.toLowerCase();
  const selectedCategory = filterCategory.value;
  const allCards = document.querySelectorAll(".task-card");

  allCards.forEach((card) => {
    const title = card.querySelector(".top-text h1").textContent.toLowerCase();
    const cardCategory = card.getAttribute("data-category");

    const matchesSearch = title.includes(searchText);
    const matchesCategory =
      selectedCategory === "all" || cardCategory === selectedCategory;

    if (matchesSearch && matchesCategory) {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
}

searchInput.addEventListener("input", filterTasks);
filterCategory.addEventListener("change", filterTasks);

clearAllBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to delete all tasks?")) {
    tasks.innerHTML = "";
    updateCounters();
  }
});

theme.addEventListener("click", () => {
  let currentTheme = body.dataset.theme;

  if (currentTheme === "light") {
    body.setAttribute("data-theme", "dark");
    body.dataset.theme = "dark";
    theme.classList.add("dark-btn");
    theme.textContent = "LIGHT";
  } else {
    body.setAttribute("data-theme", "light");
    body.dataset.theme = "light";
    theme.classList.remove("dark-btn");
    theme.textContent = "DARK";
  }
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = taskTitle.value.trim();
  const category = taskCategory.value;

  console.log("Property (.value):", taskTitle.value);
  console.log("Attribute (.getAttribute):", taskTitle.getAttribute("value"));

  if (title === "") {
    alert("Please enter a task name");
    return;
  }

  const taskCard = document.createElement("div");
  taskCard.classList.add("task-card");
  taskCard.dataset.id = Date.now().toString();
  taskCard.setAttribute("data-category", category);

  const topText = document.createElement("div");
  topText.classList.add("top-text");

  const h1 = document.createElement("h1");
  const titleNode = document.createTextNode(title);
  h1.appendChild(titleNode);

  const p = document.createElement("p");
  p.textContent = `Category: ${category}`;

  topText.append(h1, p);

  const cardActions = document.createElement("div");
  cardActions.classList.add("card-actions");

  const editBtn = document.createElement("button");
  editBtn.classList.add("btn-edit");
  editBtn.textContent = "Edit";

  const completeBtn = document.createElement("button");
  completeBtn.classList.add("btn-complete");
  completeBtn.textContent = "Complete";

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("btn-delete");
  deleteBtn.textContent = "Delete";

  cardActions.append(editBtn, completeBtn, deleteBtn);
  taskCard.append(topText, cardActions);

  tasks.prepend(taskCard);
  form.reset();

  updateCounters();
  filterTasks();
});

tasks.addEventListener("click", (e) => {
  const card = e.target.closest(".task-card");
  if (!card) return;

  if (e.target.classList.contains("btn-delete")) {
    card.remove();
    updateCounters();
  }

  if (e.target.classList.contains("btn-complete")) {
    if (card.hasAttribute("data-status")) {
      card.removeAttribute("data-status");
    } else {
      card.setAttribute("data-status", "done");
    }
    updateCounters();
  }

  if (e.target.classList.contains("btn-edit")) {
    const titleH1 = card.querySelector(".top-text h1");
    const categoryP = card.querySelector(".top-text p");
    const editBtn = e.target;

    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.value = titleH1.textContent;
    editInput.style.padding = "10px";
    editInput.style.width = "100%";
    editInput.style.marginBottom = "10px";
    editInput.style.borderRadius = "5px";
    editInput.style.border = "1px solid #ccc";

    titleH1.replaceWith(editInput);

    const editSelect = document.createElement("select");
    editSelect.style.padding = "10px";
    editSelect.style.width = "100%";
    editSelect.style.borderRadius = "5px";
    editSelect.style.border = "1px solid #ccc";

    editSelect.innerHTML = `
        <option value="htmlcss">HTML/CSS</option>
        <option value="js">JS</option>
        <option value="practice">Practice</option>
        <option value="dsa">DSA</option>
    `;

    const currentCategory = card.getAttribute("data-category");
    editSelect.value = currentCategory;

    categoryP.replaceWith(editSelect);

    editBtn.textContent = "Save";
    editBtn.classList.remove("btn-edit");
    editBtn.classList.add("btn-save");
  } else if (e.target.classList.contains("btn-save")) {
    const editInput = card.querySelector(".top-text input");
    const editSelect = card.querySelector(".top-text select");
    const saveBtn = e.target;

    const newH1 = document.createElement("h1");
    newH1.textContent = editInput.value;

    const newP = document.createElement("p");
    newP.textContent = `Category: ${editSelect.value}`;

    card.setAttribute("data-category", editSelect.value);

    editInput.replaceWith(newH1);
    editSelect.replaceWith(newP);

    saveBtn.textContent = "Edit";
    saveBtn.classList.remove("btn-save");
    saveBtn.classList.add("btn-edit");

    filterTasks();
  }
});

function addLog(message) {
  const li = document.createElement("li");
  li.textContent = message;
  logList.appendChild(li);
}

document.getElementById("clearLogBtn").addEventListener("click", () => {
  logList.innerHTML = "";
});

grandParent.addEventListener(
  "click",
  () => addLog("Capture: Grandparent"),
  true,
);
parent.addEventListener("click", () => addLog("Capture: Parent"), true);
child.addEventListener("click", () => addLog("Capture: Child"), true);

child.addEventListener("click", () => addLog("Bubble: Child"), false);
parent.addEventListener("click", () => addLog("Bubble: Parent"), false);
grandParent.addEventListener(
  "click",
  () => addLog("Bubble: Grandparent"),
  false,
);
