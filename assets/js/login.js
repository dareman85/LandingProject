
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");
    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const loginMessage = document.getElementById("loginMessage");

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const credentials = JSON.parse(
            localStorage.getItem("adminCredentials") ||
            '{"username":"admin","password":"admin123"}'
        );

        if (
            username.value.trim() === credentials.username &&
            password.value === credentials.password
        ) {

            sessionStorage.setItem("adminLogin", "true");
            window.location.href = "businesses.html";
            //window.location.href = "admin.html";

        } else {

            loginMessage.textContent =
                "Username atau password salah!";

        }

    });

});
