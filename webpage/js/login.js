

const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");
const passwordToggleBtn = document.getElementById("passwordToggleBtn");
const facebookSignInBtn = document.getElementById("facebookSignInBtn");
const googleSignInBtn = document.getElementById("googleSignInBtn");

if (passwordToggleBtn) {
  passwordToggleBtn.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";

    passwordInput.type = isHidden ? "text" : "password";

    passwordToggleBtn.textContent = isHidden ? "🙈" : "👁️";
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const loginData = {
      email: emailInput.value.trim(),
      password: passwordInput.value,
    };

    console.log("Login form submitted:", loginData);

    // BACKEND TODO:
    // Jay/backend team can connect Node.js + Express login API here.
    // Example:
    // fetch("/api/auth/login", {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify(loginData),
    // })
    //   .then((response) => response.json())
    //   .then((data) => {
    //     window.location.href = "dashboard.html";
    //   });

    alert("Frontend login successful.");

    // FRONTEND TEMP LOGIN FLOW
    window.location.href = "dashboard.html";
  });
}

if (facebookSignInBtn) {
  facebookSignInBtn.addEventListener("click", () => {
    console.log("Facebook sign in clicked");

    // BACKEND TODO:
    // Connect Facebook OAuth later.
  });
}

if (googleSignInBtn) {
  googleSignInBtn.addEventListener("click", () => {
    console.log("Google sign in clicked");

    // BACKEND TODO:
    // Connect Google OAuth later.
  });
}