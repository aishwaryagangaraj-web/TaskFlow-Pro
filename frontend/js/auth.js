document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");

  loginForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const errorNode = loginForm.querySelector(".form-error");
    if (!loginForm.checkValidity()) { loginForm.reportValidity(); return; }
    errorNode.textContent = "";
    const button = loginForm.querySelector("button[type=submit]");
    API.setLoading(button, true);
    try {
      await API.request("/api/auth/login/", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(loginForm))) });
      location.href = "/dashboard/";
    } catch (error) { errorNode.textContent = error.message; API.setLoading(button, false); }
  });

  registerForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const errorNode = registerForm.querySelector(".form-error");
    if (!registerForm.checkValidity()) { registerForm.reportValidity(); return; }
    const data = Object.fromEntries(new FormData(registerForm));
    if (data.password !== data.password_confirm) { errorNode.textContent = "Passwords do not match."; return; }
    errorNode.textContent = "";
    const button = registerForm.querySelector("button[type=submit]");
    API.setLoading(button, true);
    try {
      await API.request("/api/auth/register/", { method: "POST", body: JSON.stringify(data) });
      location.href = "/dashboard/";
    } catch (error) { errorNode.textContent = error.message; API.setLoading(button, false); }
  });
});
