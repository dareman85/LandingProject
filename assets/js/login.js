
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");
    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const loginMessage = document.getElementById("loginMessage");

    // Ambil daftar akun
    let users = JSON.parse(
        localStorage.getItem("users") || "null"
    );

    // Migrasi akun admin lama menjadi Super Admin
    if (!users) {

        const oldCredentials = JSON.parse(
            localStorage.getItem("adminCredentials") ||
            '{"username":"admin","password":"admin123"}'
        );

        users = [
            {
                id: "user-superadmin",
                username: oldCredentials.username,
                password: oldCredentials.password,
                role: "super_admin",
                businessId: null,
                active: true
            }
        ];

        localStorage.setItem("users", JSON.stringify(users));
    }

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const user = users.find(function (item) {

            return (
                item.username === username.value.trim() &&
                item.password === password.value &&
                item.active === true
            );

        });

        if (!user) {
            loginMessage.textContent =
                "Username atau password salah!";
            return;
        }

        // Simpan sesi login
        sessionStorage.setItem("adminLogin", "true");
        sessionStorage.setItem("userId", user.id);
        sessionStorage.setItem("userRole", user.role);

        // Arahkan berdasarkan role
        if (user.role === "super_admin") {

            window.location.href = "businesses.html";

        } else if (user.role === "admin_umkm") {

            if (!user.businessId) {
                alert("Akun belum terhubung dengan UMKM!");
                sessionStorage.clear();
                return;
            }

            localStorage.setItem(
                "activeBusinessId",
                user.businessId
            );

            window.location.href = "admin.html";

        } else {

            sessionStorage.clear();

            loginMessage.textContent =
                "Role akun tidak dikenali!";

        }

    });

});
