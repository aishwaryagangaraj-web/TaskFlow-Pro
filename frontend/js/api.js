const API = (() => {
  function getCookie(name) {
    return document.cookie.split(";").map((value) => value.trim()).find((value) => value.startsWith(`${name}=`))?.split("=").slice(1).join("=") || "";
  }

  async function request(path, options = {}) {
    const method = options.method || "GET";
    const headers = { Accept: "application/json", ...options.headers };
    if (options.body && !(options.body instanceof FormData)) headers["Content-Type"] = "application/json";
    if (!/^(GET|HEAD|OPTIONS|TRACE)$/i.test(method)) headers["X-CSRFToken"] = decodeURIComponent(getCookie("csrftoken"));
    let response;
    try {
      response = await fetch(path, { credentials: "same-origin", ...options, method, headers });
    } catch (_) {
      throw new Error("Unable to reach the server. Check your connection and try again.");
    }
    const data = response.status === 204 ? null : await response.json().catch(() => null);
    if (response.status === 401 || response.status === 403) {
      if (!location.pathname.startsWith("/login") && !location.pathname.startsWith("/register")) location.href = "/login/";
      throw new Error(data?.detail || "Your session has expired. Please log in again.");
    }
    if (!response.ok) {
      const detail = data?.detail || flattenErrors(data) || `Request failed (${response.status}).`;
      throw new Error(detail);
    }
    return data;
  }

  function flattenErrors(data) {
    if (!data || typeof data !== "object") return "";
    return Object.entries(data).flatMap(([field, messages]) => {
      const text = Array.isArray(messages) ? messages.join(" ") : typeof messages === "object" ? flattenErrors(messages) : messages;
      return `${field.replaceAll("_", " ")}: ${text}`;
    }).join(" ");
  }

  function toast(message, type = "success") {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const item = document.createElement("div");
    item.className = `toast ${type}`;
    item.textContent = message;
    container.appendChild(item);
    setTimeout(() => item.remove(), 3500);
  }

  function setLoading(button, loading) {
    if (!button) return;
    button.disabled = loading;
    button.querySelector(".button-text")?.classList.toggle("hidden", loading);
    button.querySelector(".spinner")?.classList.toggle("hidden", !loading);
  }

  async function loadUser() {
    const user = await request("/api/auth/user/");
    const name = [user.first_name, user.last_name].filter(Boolean).join(" ") || user.username;
    document.querySelectorAll("[data-user-name]").forEach((node) => node.textContent = name);
    document.querySelectorAll("[data-user-email]").forEach((node) => node.textContent = user.email || `@${user.username}`);
    document.querySelectorAll("[data-user-initials]").forEach((node) => node.textContent = name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase());
    document.querySelectorAll("[data-first-name]").forEach((node) => node.textContent = user.first_name || user.username);
    return user;
  }

  function setupAppShell() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebar-overlay");
    document.getElementById("mobile-menu")?.addEventListener("click", () => { sidebar?.classList.add("open"); overlay?.classList.add("open"); });
    overlay?.addEventListener("click", () => { sidebar?.classList.remove("open"); overlay.classList.remove("open"); });
    document.querySelectorAll("[data-logout]").forEach((button) => button.addEventListener("click", async () => {
      button.disabled = true;
      try { await request("/api/auth/logout/", { method: "POST" }); location.href = "/login/"; }
      catch (error) { toast(error.message, "error"); button.disabled = false; }
    }));
  }

  return { request, toast, setLoading, loadUser, setupAppShell };
})();
