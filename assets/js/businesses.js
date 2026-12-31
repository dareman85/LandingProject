
document.addEventListener("DOMContentLoaded", function () {

    const newBusinessName =
        document.getElementById("newBusinessName");

    const newBusinessCategory =
        document.getElementById("newBusinessCategory");

    const addBusiness =
        document.getElementById("addBusiness");

    const businessList =
        document.getElementById("businessList");

    const logoutButton =
        document.getElementById("logoutButton");


    // Ambil daftar UMKM
    let businesses = JSON.parse(
        localStorage.getItem("businesses") || "null"
    );


    // Migrasi bisnis lama menjadi bisnis pertama
    if (!businesses) {

        const oldBusiness = JSON.parse(
            localStorage.getItem("umkmBusiness") || "null"
        );

        businesses = [];

        if (oldBusiness) {

            businesses.push({
                id: "umkm-" + Date.now(),
                name: oldBusiness.name,
                category: oldBusiness.category,
                description: oldBusiness.description,
                data: oldBusiness
            });

        }

        saveBusinesses();
    }


    // Simpan daftar UMKM
    function saveBusinesses() {

        localStorage.setItem(
            "businesses",
            JSON.stringify(businesses)
        );

    }


    // Tampilkan daftar UMKM
function renderBusinesses() {

    businessList.innerHTML = "";

    if (businesses.length === 0) {
        businessList.textContent = "Belum ada UMKM terdaftar.";
        return;
    }

    businesses.forEach(function (item, index) {

        const card = document.createElement("div");
        card.className = "link-item";

        // Informasi UMKM
        const info = document.createElement("div");
        info.className = "link-info";

        const title = document.createElement("strong");
        title.textContent = item.name;

        const category = document.createElement("p");
        category.textContent = item.category;

        info.append(title, category);
// =================================
// INFORMASI AKUN OWNER
// =================================

const users = JSON.parse(
    localStorage.getItem("users") || "[]"
);

const owner = users.find(function (user) {
    return (
        user.role === "admin_umkm" &&
        user.businessId === item.id
    );
});

const ownerInfo = document.createElement("p");

if (owner) {

    ownerInfo.textContent =
        "Owner: " + owner.username +
        " | Status: " +
        (owner.active ? "Aktif" : "Nonaktif");

} else {

    ownerInfo.textContent = "Owner: Belum ada akun";

}

info.appendChild(ownerInfo);
        // Area tombol
        const actions = document.createElement("div");
        actions.className = "link-actions";

        // =================================
        // TOMBOL KELOLA
        // =================================

        const manageButton = document.createElement("button");
        manageButton.type = "button";
        manageButton.textContent = "Kelola";

        manageButton.addEventListener("click", function () {

            localStorage.setItem(
                "activeBusinessId",
                item.id
            );

            window.location.href = "admin.html";

        });

        // =================================
        // TOMBOL EDIT
        // =================================

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "Edit";
        editButton.className = "btn-edit";

        editButton.addEventListener("click", function () {

            const newName = prompt(
                "Masukkan nama bisnis baru:",
                item.name
            );

            if (newName === null) return;

            if (!newName.trim()) {
                alert("Nama bisnis tidak boleh kosong!");
                return;
            }

            const newCategory = prompt(
                "Masukkan kategori bisnis:",
                item.category
            );

            if (newCategory === null) return;

            if (!newCategory.trim()) {
                alert("Kategori tidak boleh kosong!");
                return;
            }

            item.name = newName.trim();
            item.category = newCategory.trim();

            // Sinkronkan data dashboard bisnis
            if (item.data) {
                item.data.name = item.name;
                item.data.category = item.category;
            }

            saveBusinesses();
            renderBusinesses();

            alert("Data UMKM berhasil diperbarui!");

        });

        // =================================
        // TOMBOL HAPUS
        // =================================

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Hapus";
        deleteButton.className = "btn-delete";

        deleteButton.addEventListener("click", function () {

            const confirmDelete = confirm(
                "Yakin ingin menghapus UMKM " +
                item.name + "?"
            );

            if (!confirmDelete) return;

            businesses.splice(index, 1);

            // Hapus pilihan aktif jika UMKM tersebut sedang dipilih
            if (
                localStorage.getItem("activeBusinessId") === item.id
            ) {
                localStorage.removeItem("activeBusinessId");
            }

            saveBusinesses();
            renderBusinesses();

            alert("UMKM berhasil dihapus!");

        });


        // =================================
        // TOMBOL BUAT AKUN OWNER
        // =================================

        const ownerButton = document.createElement("button");
        ownerButton.type = "button";
        ownerButton.textContent = "Buat Akun Owner";
        ownerButton.className = "btn-owner";

        ownerButton.addEventListener("click", function () {

            // Ambil akun yang sudah ada
            let users = JSON.parse(
                localStorage.getItem("users") || "[]"
            );

            // Cek apakah bisnis sudah punya owner
            const existingOwner = users.find(function (user) {
                return (
                    user.role === "admin_umkm" &&
                    user.businessId === item.id
                );
            });

            if (existingOwner) {
                alert("UMKM ini sudah memiliki akun Owner!");
                return;
            }

            const username = prompt(
                "Masukkan username untuk " + item.name + ":"
            );

            if (username === null) return;

            if (username.trim().length < 4) {
                alert("Username minimal 4 karakter!");
                return;
            }

            const cleanUsername = username.trim();

            // Cek username duplikat
            const duplicate = users.some(function (user) {
                return user.username.toLowerCase() ===
                    cleanUsername.toLowerCase();
            });

            if (duplicate) {
                alert("Username sudah digunakan!");
                return;
            }

            const password = prompt(
                "Masukkan password minimal 8 karakter:"
            );

            if (password === null) return;

            if (password.length < 8) {
                alert("Password minimal 8 karakter!");
                return;
            }

            // Buat akun Owner
            const newUser = {
                id: "user-" + Date.now(),
                username: cleanUsername,
                password: password,
                role: "admin_umkm",
                businessId: item.id,
                active: true
            };

            users.push(newUser);

            localStorage.setItem(
                "users",
                JSON.stringify(users)
            );

            alert(
                "Akun Owner berhasil dibuat!\n" +
                "Username: " + cleanUsername
            );

        });

// =================================
// TOMBOL KELOLA OWNER
// =================================

const manageOwnerButton = document.createElement("button");
manageOwnerButton.type = "button";
manageOwnerButton.textContent = "Kelola Owner";
manageOwnerButton.className = "btn-edit";

manageOwnerButton.disabled = !owner;

manageOwnerButton.addEventListener("click", function () {

    // Ambil ulang daftar user
    let users = JSON.parse(
        localStorage.getItem("users") || "[]"
    );

    const ownerIndex = users.findIndex(function (user) {
        return (
            user.role === "admin_umkm" &&
            user.businessId === item.id
        );
    });

    if (ownerIndex === -1) {
        alert("Akun Owner belum tersedia!");
        return;
    }

    const selectedOwner = users[ownerIndex];

    const choice = prompt(
        "KELOLA AKUN OWNER\n\n" +
        "Username: " + selectedOwner.username + "\n" +
        "Status: " +
        (selectedOwner.active ? "Aktif" : "Nonaktif") +
        "\n\n" +
        "1. Aktifkan / Nonaktifkan\n" +
        "2. Reset Password\n" +
        "3. Hapus Akun\n\n" +
        "Masukkan pilihan (1-3):"
    );

    if (choice === null) return;

    // 1. Aktifkan / Nonaktifkan
    if (choice === "1") {

        selectedOwner.active = !selectedOwner.active;

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );

        alert(
            "Status Owner sekarang: " +
            (selectedOwner.active ? "Aktif" : "Nonaktif")
        );

        renderBusinesses();
        return;
    }

   // 2. Reset Password
    if (choice === "2") {

        // Buat popup
        const overlay = document.createElement("div");

        overlay.style.cssText = `
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
        `;

        const modal = document.createElement("div");

        modal.style.cssText = `
            background: white;
            padding: 25px;
            border-radius: 12px;
            width: 320px;
            max-width: 90%;
            font-family: Arial;
        `;

        const title = document.createElement("h3");
        title.textContent = "Reset Password Owner";

        const label = document.createElement("label");
        label.textContent = "Password Baru";

        const input = document.createElement("input");
        input.type = "password";
        input.placeholder = "Minimal 8 karakter";

        input.style.cssText = `
            width: 100%;
            padding: 10px;
            margin: 10px 0;
            box-sizing: border-box;
        `;

        // Tombol Show / Hide
        const showButton = document.createElement("button");
        showButton.type = "button";
        showButton.textContent = "Show";

        showButton.addEventListener("click", function () {

            if (input.type === "password") {
                input.type = "text";
                showButton.textContent = "Hide";
            } else {
                input.type = "password";
                showButton.textContent = "Show";
            }

        });

        // Tombol Simpan
        const saveButton = document.createElement("button");
        saveButton.type = "button";
        saveButton.textContent = "Simpan";

        // Tombol Batal
        const cancelButton = document.createElement("button");
        cancelButton.type = "button";
        cancelButton.textContent = "Batal";

        saveButton.addEventListener("click", function () {

            const newPassword = input.value;

            if (newPassword.length < 8) {
                alert("Password minimal 8 karakter!");
                return;
            }

            selectedOwner.password = newPassword;

            localStorage.setItem(
                "users",
                JSON.stringify(users)
            );

            document.body.removeChild(overlay);

            alert("Password Owner berhasil direset!");

        });

        cancelButton.addEventListener("click", function () {
            document.body.removeChild(overlay);
        });

        modal.append(
            title,
            label,
            input,
            showButton,
            document.createElement("br"),
            document.createElement("br"),
            saveButton,
            cancelButton
        );

        overlay.appendChild(modal);
        document.body.appendChild(overlay);

        input.focus();

        return;
    }

        // 3. Hapus Akun
        if (choice === "3") {

            const confirmDelete = confirm(
                "Yakin ingin menghapus akun Owner " +
                selectedOwner.username + "?"
            );

            if (!confirmDelete) return;

            users.splice(ownerIndex, 1);

            localStorage.setItem(
                "users",
                JSON.stringify(users)
            );

            alert("Akun Owner berhasil dihapus!");

            renderBusinesses();
            return;
        }

        alert("Pilihan tidak valid!");

    });

    actions.append(
        manageButton,
        editButton,
        deleteButton,
        ownerButton,
        manageOwnerButton
    );
            card.append(info, actions);
            businessList.appendChild(card);
   });

}

    // Tambah UMKM
    addBusiness.addEventListener("click", function () {

        const name = newBusinessName.value.trim();
        const category = newBusinessCategory.value.trim();

        if (!name || !category) {
            alert("Nama bisnis dan kategori wajib diisi!");
            return;
        }

        const newBusiness = {

            id: "umkm-" + Date.now(),

            name: name,

            category: category,

            description: "",

            data: {
                name: name,
                description: "",
                category: category,
                logoText: "UM",
                logoImage: "",
                theme: {
                    background: "#172554",
                    button: "#ffffff",
                    accent: "#FBBF24",
                    text: "#333333"
                },
                links: []
            }

        };

        businesses.push(newBusiness);

        saveBusinesses();

        newBusinessName.value = "";
        newBusinessCategory.value = "";

        renderBusinesses();

        alert("UMKM berhasil ditambahkan!");

    });


    // Logout
    logoutButton.addEventListener("click", function () {

        if (!confirm("Yakin ingin logout?")) return;

        sessionStorage.removeItem("adminLogin");

        window.location.replace("login.html");

    });
    renderBusinesses();
});
