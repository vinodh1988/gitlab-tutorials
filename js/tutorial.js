const todoItems = Array.from(document.querySelectorAll(".todo-item"));
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const quizForm = document.getElementById("quizForm");
const quizResult = document.getElementById("quizResult");
const commandSearch = document.getElementById("commandSearch");
const commandCards = Array.from(document.querySelectorAll(".command-card"));
const copyButtons = Array.from(document.querySelectorAll(".copy-btn"));

const CHECKLIST_KEY = "gitlab_tutorial_checklist";

function saveChecklistState() {
  const state = todoItems.map((item) => item.checked);
  localStorage.setItem(CHECKLIST_KEY, JSON.stringify(state));
}

function loadChecklistState() {
  const raw = localStorage.getItem(CHECKLIST_KEY);
  if (!raw) return;

  try {
    const state = JSON.parse(raw);
    todoItems.forEach((item, index) => {
      item.checked = Boolean(state[index]);
    });
  } catch {
    localStorage.removeItem(CHECKLIST_KEY);
  }
}

function updateProgress() {
  if (!todoItems.length || !progressBar || !progressText) return;

  const complete = todoItems.filter((item) => item.checked).length;
  const percent = Math.round((complete / todoItems.length) * 100);

  progressBar.style.width = `${percent}%`;
  progressText.textContent = `${percent}% complete`;
}

function handleChecklistChange() {
  saveChecklistState();
  updateProgress();
}

function filterCommands() {
  if (!commandSearch) return;

  const query = commandSearch.value.trim().toLowerCase();

  commandCards.forEach((card) => {
    const tags = (card.dataset.tags || "").toLowerCase();
    const text = card.textContent.toLowerCase();
    const visible = !query || tags.includes(query) || text.includes(query);
    card.style.display = visible ? "block" : "none";
  });
}

async function copyCommand(button) {
  const text = button.getAttribute("data-copy");
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    button.classList.add("copied");
    button.textContent = "Copied";
    setTimeout(() => {
      button.classList.remove("copied");
      button.textContent = "Copy";
    }, 1200);
  } catch {
    button.textContent = "Copy failed";
  }
}

function handleQuizSubmit(event) {
  event.preventDefault();
  if (!quizResult || !quizForm) return;

  const data = new FormData(quizForm);
  const q1 = data.get("q1");
  const q2 = data.get("q2");

  let score = 0;
  if (q1 === "b") score += 1;
  if (q2 === "b") score += 1;

  quizResult.textContent = `You scored ${score}/2. ${score === 2 ? "Excellent. You are ready for real GitLab workflows." : "Review the roadmap and try again."}`;
}

loadChecklistState();
updateProgress();

if (todoItems.length) {
  todoItems.forEach((item) => item.addEventListener("change", handleChecklistChange));
}

if (quizForm) {
  quizForm.addEventListener("submit", handleQuizSubmit);
}

if (commandSearch) {
  commandSearch.addEventListener("input", filterCommands);
}

if (copyButtons.length) {
  copyButtons.forEach((button) => {
    button.addEventListener("click", () => {
      copyCommand(button);
    });
  });
}
