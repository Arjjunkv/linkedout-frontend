

const themeToggleBtn = document.getElementById("themeToggleBtn");

const savedTheme = localStorage.getItem("linkedOutTheme") || "light";

document.body.classList.remove("light", "dark");
document.body.classList.add(savedTheme);

if (themeToggleBtn) {
  themeToggleBtn.textContent = savedTheme === "dark" ? "☀️" : "🌙";

  themeToggleBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");

    document.body.classList.toggle("light", !isDark);

    const newTheme = isDark ? "dark" : "light";

    localStorage.setItem("linkedOutTheme", newTheme);

    themeToggleBtn.textContent = isDark ? "☀️" : "🌙";

    console.log("Theme changed:", newTheme);
  });
}