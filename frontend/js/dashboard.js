document.addEventListener("DOMContentLoaded", async () => {
  API.setupAppShell();
  const now = new Date();
  document.getElementById("today-label").textContent = now.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
  document.getElementById("day-part").textContent = now.getHours() < 12 ? "morning" : now.getHours() < 18 ? "afternoon" : "evening";
  document.getElementById("sidebar-add")?.addEventListener("click", () => location.href = "/tasks/?new=1");

  try { await API.loadUser(); } catch (_) { return; }
  try {
    const stats = await API.request("/api/dashboard/stats/");
    renderStats(stats);
    renderRecent(stats.recent_tasks);
    renderCharts(stats);
  } catch (error) {
    API.toast(error.message, "error");
    document.getElementById("recent-tasks").innerHTML = '<p class="empty-copy">Could not load dashboard data.</p>';
  }
});

function renderStats(stats) {
  const values = { "total-count": stats.total, "pending-count": stats.pending, "completed-count": stats.completed, "overdue-count": stats.overdue, "high-count": stats.high_priority };
  Object.entries(values).forEach(([id, value]) => document.getElementById(id).textContent = value);
  const progress = Math.min(100, stats.progress_percentage);
  document.getElementById("progress-number").textContent = `${progress}%`;
  document.getElementById("progress-ring").style.setProperty("--progress", `${progress * 3.6}deg`);
  document.getElementById("progress-bar").style.width = `${progress}%`;
}

function renderRecent(tasks) {
  const container = document.getElementById("recent-tasks");
  container.innerHTML = "";
  if (!tasks.length) {
    container.innerHTML = '<div class="empty-state"><div>✓</div><h2>Your list is clear</h2><p>Add a task to begin tracking progress.</p><a class="btn btn-primary" href="/tasks/?new=1">Create task</a></div>';
    return;
  }
  tasks.forEach((task) => {
    const row = document.createElement("div");
    row.className = "recent-item";
    const check = document.createElement("button");
    check.className = `task-check ${task.status === "completed" ? "completed" : ""}`;
    check.textContent = task.status === "completed" ? "✓" : "";
    check.title = task.status === "completed" ? "Mark pending" : "Mark complete";
    check.addEventListener("click", async () => {
      try {
        const next = task.status === "completed" ? "pending" : "completed";
        await API.request(`/api/tasks/${task.id}/complete/`, { method: "PATCH", body: JSON.stringify({ status: next }) });
        location.reload();
      } catch (error) { API.toast(error.message, "error"); }
    });
    const copy = document.createElement("div"); copy.className = "recent-copy";
    const title = document.createElement("b"); title.textContent = task.title;
    const meta = document.createElement("small"); meta.textContent = `${label(task.category)} · ${task.due_date ? formatDue(task.due_date) : "No deadline"}`;
    copy.append(title, meta);
    const dot = document.createElement("span"); dot.className = `priority-dot ${task.priority}`; dot.title = `${label(task.priority)} priority`;
    row.append(check, copy, dot); container.appendChild(row);
  });
}

function renderCharts(stats) {
  if (typeof Chart === "undefined") { API.toast("Charts could not load. Other dashboard data is available.", "error"); return; }
  const dark = document.documentElement.dataset.theme === "dark";
  Chart.defaults.color = dark ? "#9ca4b7" : "#737b8c";
  Chart.defaults.font.family = "DM Sans";
  const common = { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { usePointStyle: true, boxWidth: 8, padding: 16 } } } };
  const charts = [];
  charts.push(new Chart(document.getElementById("status-chart"), { type: "doughnut", data: { labels: ["Completed", "Pending", "In progress"], datasets: [{ data: [stats.completed, stats.pending, stats.in_progress], backgroundColor: ["#22c55e", "#f59e0b", "#6366f1"], borderWidth: 0, spacing: 3 }] }, options: { ...common, cutout: "70%" } }));
  charts.push(new Chart(document.getElementById("priority-chart"), chartConfig(["High", "Medium", "Low"], [stats.priority_distribution.high, stats.priority_distribution.medium, stats.priority_distribution.low], ["#ef4444", "#f59e0b", "#22c55e"], common)));
  charts.push(new Chart(document.getElementById("category-chart"), chartConfig(["Work", "Study", "Personal", "Other"], [stats.category_distribution.work, stats.category_distribution.study, stats.category_distribution.personal, stats.category_distribution.other], ["#6366f1", "#06b6d4", "#8b5cf6", "#94a3b8"], common)));
  window.addEventListener("themechanged", () => charts.forEach((chart) => chart.update()));
}

function chartConfig(labels, data, colors, common) {
  return { type: "bar", data: { labels, datasets: [{ data, backgroundColor: colors, borderRadius: 7, maxBarThickness: 38 }] }, options: { ...common, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { beginAtZero: true, ticks: { precision: 0 }, grid: { color: document.documentElement.dataset.theme === "dark" ? "#2b3040" : "#edf0f5" } } } } };
}
function label(value) { return value.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase()); }
function formatDue(value) { return new Date(value).toLocaleDateString(undefined, { month: "short", day: "numeric" }); }
