
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");
    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const loginMessage = document.getElementById("loginMessage");

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const user = username.value.trim();
        const pass = password.value;

        // Akun demo sementara
        if (user === "admin" && pass === "admin123") {

            sessionStorage.setItem("adminLogin", "true");

            window.location.href = "admin.html";

        } else {

            loginMessage.textContent =
                "Username atau password salah!";

        }

    });

});
