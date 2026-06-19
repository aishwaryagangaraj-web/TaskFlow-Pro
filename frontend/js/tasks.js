let tasks = [];
let pendingDeleteId = null;
let searchTimer = null;

document.addEventListener("DOMContentLoaded", async () => {
  API.setupAppShell();
  try { await API.loadUser(); } catch (_) { return; }
  bindEvents();
  await loadTasks();
  if (new URLSearchParams(location.search).get("new") === "1") openModal();
});

function bindEvents() {
  ["add-task", "sidebar-add", "empty-add"].forEach((id) => document.getElementById(id)?.addEventListener("click", () => openModal()));
  ["modal-close", "modal-cancel"].forEach((id) => document.getElementById(id)?.addEventListener("click", closeModal));
  document.getElementById("task-modal").addEventListener("click", (event) => { if (event.target.id === "task-modal") closeModal(); });
  document.getElementById("task-form").addEventListener("submit", saveTask);
  document.getElementById("task-search").addEventListener("input", () => { clearTimeout(searchTimer); searchTimer = setTimeout(loadTasks, 300); });
  ["status-filter", "priority-filter", "category-filter", "sort-filter"].forEach((id) => document.getElementById(id).addEventListener("change", loadTasks));
  document.getElementById("clear-filters").addEventListener("click", () => {
    ["task-search", "status-filter", "priority-filter", "category-filter", "sort-filter"].forEach((id) => document.getElementById(id).value = "");
    loadTasks();
  });
  document.getElementById("delete-cancel").addEventListener("click", closeDeleteConfirm);
  document.getElementById("delete-confirm").addEventListener("click", confirmDelete);
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") { closeModal(); closeDeleteConfirm(); } });
}

async function loadTasks() {
  const list = document.getElementById("task-list");
  const empty = document.getElementById("empty-state");
  list.classList.remove("hidden"); empty.classList.add("hidden");
  list.innerHTML = '<div class="task-card skeleton tall"></div><div class="task-card skeleton tall"></div>';
  const params = new URLSearchParams();
  const fields = { search: "task-search", status: "status-filter", priority: "priority-filter", category: "category-filter", ordering: "sort-filter" };
  Object.entries(fields).forEach(([key, id]) => { const value = document.getElementById(id).value.trim(); if (value) params.set(key, value); });
  try {
    tasks = await API.request(`/api/tasks/${params.toString() ? `?${params}` : ""}`);
    renderTasks();
  } catch (error) { list.innerHTML = ""; API.toast(error.message, "error"); }
}

function renderTasks() {
  const list = document.getElementById("task-list");
  const empty = document.getElementById("empty-state");
  document.getElementById("visible-count").textContent = tasks.length;
  list.innerHTML = "";
  if (!tasks.length) {
    list.classList.add("hidden"); empty.classList.remove("hidden");
    const filtered = ["task-search", "status-filter", "priority-filter", "category-filter"].some((id) => document.getElementById(id).value);
    document.getElementById("empty-message").textContent = filtered ? "Try changing or clearing your current filters." : "Create your first task and start making progress.";
    return;
  }
  tasks.forEach((task) => list.appendChild(buildTaskCard(task)));
}

function buildTaskCard(task) {
  const card = document.createElement("article");
  card.className = `task-card ${task.status === "completed" ? "completed" : ""} ${task.is_overdue ? "overdue" : ""}`;
  const check = document.createElement("button"); check.className = `task-check ${task.status === "completed" ? "completed" : ""}`; check.textContent = task.status === "completed" ? "✓" : ""; check.title = task.status === "completed" ? "Mark pending" : "Mark completed";
  check.addEventListener("click", () => toggleComplete(task, check));
  const content = document.createElement("div"); content.className = "task-content";
  const title = document.createElement("h3"); title.className = "task-title"; title.textContent = task.title;
  const description = document.createElement("p"); description.className = "task-description"; description.textContent = task.description || "No description";
  const meta = document.createElement("div"); meta.className = "task-meta";
  [[task.priority, task.priority], [label(task.status), `status-${task.status.replaceAll("_", "-")}`], [label(task.category), `category-${task.category}`]].forEach(([text, css]) => { const badge = document.createElement("span"); badge.className = `badge ${css}`; badge.textContent = text; meta.appendChild(badge); });
  if (task.due_date) { const due = document.createElement("span"); due.className = `badge ${task.is_overdue ? "overdue" : ""}`; due.textContent = `${task.is_overdue ? "Overdue · " : "Due · "}${formatDate(task.due_date)}`; meta.appendChild(due); }
  content.append(title, description, meta);
  const actions = document.createElement("div"); actions.className = "task-actions";
  const edit = document.createElement("button"); edit.innerHTML = "✎"; edit.title = "Edit task"; edit.addEventListener("click", () => openModal(task));
  const remove = document.createElement("button"); remove.className = "delete"; remove.innerHTML = "⌫"; remove.title = "Delete task"; remove.addEventListener("click", () => openDeleteConfirm(task.id));
  actions.append(edit, remove); card.append(check, content, actions); return card;
}

async function toggleComplete(task, button) {
  button.disabled = true;
  try {
    const status = task.status === "completed" ? "pending" : "completed";
    await API.request(`/api/tasks/${task.id}/complete/`, { method: "PATCH", body: JSON.stringify({ status }) });
    API.toast(status === "completed" ? "Task completed." : "Task marked as pending."); await loadTasks();
  } catch (error) { API.toast(error.message, "error"); button.disabled = false; }
}

function openModal(task = null) {
  document.getElementById("task-form").reset();
  document.getElementById("task-id").value = task?.id || "";
  document.getElementById("modal-title").textContent = task ? "Edit task" : "Add a new task";
  document.querySelector("#task-form .button-text").textContent = task ? "Update task" : "Save task";
  document.querySelector("#task-form .form-error").textContent = "";
  if (task) {
    document.getElementById("task-title").value = task.title;
    document.getElementById("task-description").value = task.description;
    document.getElementById("task-priority").value = task.priority;
    document.getElementById("task-status").value = task.status;
    document.getElementById("task-category").value = task.category;
    document.getElementById("task-due-date").value = task.due_date ? toLocalInput(task.due_date) : "";
  }
  document.getElementById("task-modal").classList.remove("hidden"); document.body.style.overflow = "hidden";
  setTimeout(() => document.getElementById("task-title").focus(), 50);
}
function closeModal() { document.getElementById("task-modal").classList.add("hidden"); document.body.style.overflow = ""; }

async function saveTask(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const errorNode = form.querySelector(".form-error");
  if (!form.checkValidity()) { form.reportValidity(); return; }
  const id = document.getElementById("task-id").value;
  const dueValue = document.getElementById("task-due-date").value;
  const data = { title: document.getElementById("task-title").value.trim(), description: document.getElementById("task-description").value.trim(), priority: document.getElementById("task-priority").value, status: document.getElementById("task-status").value, category: document.getElementById("task-category").value, due_date: dueValue ? new Date(dueValue).toISOString() : null };
  const button = form.querySelector("button[type=submit]"); errorNode.textContent = ""; API.setLoading(button, true);
  try {
    await API.request(id ? `/api/tasks/${id}/` : "/api/tasks/", { method: id ? "PUT" : "POST", body: JSON.stringify(data) });
    closeModal(); API.toast(id ? "Task updated successfully." : "Task created successfully."); await loadTasks();
  } catch (error) { errorNode.textContent = error.message; }
  finally { API.setLoading(button, false); }
}

function openDeleteConfirm(id) { pendingDeleteId = id; document.getElementById("confirm-modal").classList.remove("hidden"); }
function closeDeleteConfirm() { pendingDeleteId = null; document.getElementById("confirm-modal").classList.add("hidden"); }
async function confirmDelete() {
  if (!pendingDeleteId) return;
  const button = document.getElementById("delete-confirm"); button.disabled = true;
  try { await API.request(`/api/tasks/${pendingDeleteId}/`, { method: "DELETE" }); closeDeleteConfirm(); API.toast("Task deleted."); await loadTasks(); }
  catch (error) { API.toast(error.message, "error"); }
  finally { button.disabled = false; }
}

function label(value) { return value.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase()); }
function formatDate(value) { return new Date(value).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }); }
function toLocalInput(value) { const date = new Date(value); date.setMinutes(date.getMinutes() - date.getTimezoneOffset()); return date.toISOString().slice(0, 16); }
