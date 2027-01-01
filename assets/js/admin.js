
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. AMBIL ELEMEN HTML
    // =====================================

    const businessName = document.getElementById("businessName");
    const businessDescription = document.getElementById("businessDescription");
    const businessCategory = document.getElementById("businessCategory");
    const saveButton = document.getElementById("saveBusiness");

    const logoText = document.getElementById("logoText");
    const backgroundColor = document.getElementById("backgroundColor");
    const buttonColor = document.getElementById("buttonColor");
    const accentColor = document.getElementById("accentColor");
    const textColor = document.getElementById("textColor");

    const logoUpload = document.getElementById("logoUpload");
    const logoPreview = document.getElementById("logoPreview");
    const removeLogo = document.getElementById("removeLogo");
    const saveAppearance = document.getElementById("saveAppearance");

    const linkTitle = document.getElementById("linkTitle");
    const linkIcon = document.getElementById("linkIcon");
    const linkUrl = document.getElementById("linkUrl");
    const linkIconUpload = document.getElementById("linkIconUpload");
    const linkIconPreview = document.getElementById("linkIconPreview");
    const removeLinkIcon = document.getElementById("removeLinkIcon");

    // Menyimpan gambar ikon sementara
    let selectedIconImage = "";
    let removeIconImage = false;

    const linkActive = document.getElementById("linkActive");
    const saveLink = document.getElementById("saveLink");
    const cancelEdit = document.getElementById("cancelEdit");
    const linkList = document.getElementById("linkList");
    
    // =====================================
    // 2. AMBIL UMKM YANG DIPILIH
    // =====================================

    const businesses = JSON.parse(
        localStorage.getItem("businesses") || "[]"
    );

    const activeBusinessId =
        localStorage.getItem("activeBusinessId");

    const activeBusiness = businesses.find(function (item) {
        return item.id === activeBusinessId;
    });

const userRole = sessionStorage.getItem("userRole");

const currentUserId = sessionStorage.getItem("userId");

const users = JSON.parse(
    localStorage.getItem("users") || "[]"
);

const currentUser = users.find(function (user) {
    return user.id === currentUserId;
});

if (
    !currentUser ||
    !currentUser.active ||
    currentUser.role !== userRole ||
    (
        userRole === "admin_umkm" &&
        currentUser.businessId !== activeBusinessId
    ) ||
    (
        userRole !== "admin_umkm" &&
        userRole !== "super_admin"
    )
) {
    alert("Akun tidak aktif atau Anda tidak memiliki akses!");
    sessionStorage.clear();
    window.location.replace("login.html");
    return;
}

    if (!activeBusiness) {
        alert("Silakan pilih UMKM terlebih dahulu!");
        window.location.replace("businesses.html");
        return;
    }

    let savedBusiness = activeBusiness.data;

    if (!savedBusiness) {
        savedBusiness = {
            name: activeBusiness.name,
            description: "",
            category: activeBusiness.category,
            logoText: "UM",
            logoImage: "",
            theme: { ...business.theme },
            links: []
        };
    }

    if (!Array.isArray(savedBusiness.links)) {
        savedBusiness.links = [...business.links];
    }

    if (!savedBusiness.theme) {
        savedBusiness.theme = { ...business.theme };
    }

    if (!savedBusiness.logoText) {
        savedBusiness.logoText = "UM";
    }

    if (!savedBusiness.logoImage) {
        savedBusiness.logoImage = "";
    }

   
    // =====================================
    // 3. FUNGSI SIMPAN DATA
    // =====================================

    function saveData() {

        activeBusiness.data = savedBusiness;

        activeBusiness.name = savedBusiness.name;
        activeBusiness.category = savedBusiness.category;
        activeBusiness.description = savedBusiness.description;

        localStorage.setItem(
            "businesses",
            JSON.stringify(businesses)
        );

        // Sinkronisasi sementara untuk UMKM pertama
        if (
            businesses.length > 0 &&
            businesses[0].id === activeBusiness.id
        ) {
            localStorage.setItem(
                "umkmBusiness",
                JSON.stringify(savedBusiness)
            );
        }
    }

    // =====================================
    // 4. INFORMASI BISNIS
    // =====================================

    businessName.value = savedBusiness.name || "";
    businessDescription.value = savedBusiness.description || "";
    businessCategory.value = savedBusiness.category || "";

    saveButton.addEventListener("click", function () {

        savedBusiness.name = businessName.value.trim();
        savedBusiness.description = businessDescription.value.trim();
        savedBusiness.category = businessCategory.value.trim();

        if (!savedBusiness.name) {
            alert("Nama bisnis wajib diisi!");
            businessName.focus();
            return;
        }

        saveData();

        alert("Informasi bisnis berhasil disimpan!");

    });


    // =====================================
    // 5. PENGATURAN TAMPILAN
    // =====================================

    logoText.value = savedBusiness.logoText;

    backgroundColor.value = savedBusiness.theme.background;
    buttonColor.value = savedBusiness.theme.button;
    accentColor.value = savedBusiness.theme.accent;
    textColor.value = savedBusiness.theme.text;


    // =====================================
    // 6. PREVIEW LOGO TERSIMPAN
    // =====================================

    if (savedBusiness.logoImage) {
        logoPreview.src = savedBusiness.logoImage;
        logoPreview.hidden = false;
        logoPreview.style.display = "block";
    }


    // =====================================
    // 7. PREVIEW LOGO BARU
    // =====================================

    logoUpload.addEventListener("change", function () {

        const file = logoUpload.files[0];

        if (!file) return;

        const allowedTypes = [
            "image/png",
            "image/jpeg",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {
            alert("Format logo harus PNG, JPG, atau WEBP!");
            logoUpload.value = "";
            return;
        }

        if (file.size > 1024 * 1024) {
            alert("Ukuran logo maksimal 1 MB!");
            logoUpload.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = function (event) {

            logoPreview.src = event.target.result;
            logoPreview.hidden = false;
            logoPreview.style.display = "block";

        };

        reader.onerror = function () {
            alert("Gagal membaca gambar!");
        };

        reader.readAsDataURL(file);

    });


    // =====================================
    // 8. SIMPAN PENGATURAN DAN LOGO
    // =====================================

    saveAppearance.addEventListener("click", function () {

        savedBusiness.logoText = logoText.value.trim() || "UM";

        savedBusiness.theme = {
            background: backgroundColor.value,
            button: buttonColor.value,
            accent: accentColor.value,
            text: textColor.value
        };

        const file = logoUpload.files[0];

        if (file) {

            const reader = new FileReader();

            reader.onload = function (event) {

                savedBusiness.logoImage = event.target.result;

                saveData();

                alert("Logo dan pengaturan berhasil disimpan!");

            };

            reader.onerror = function () {
                alert("Gagal menyimpan gambar!");
            };

            reader.readAsDataURL(file);

        } else {

            saveData();

            alert("Pengaturan tampilan berhasil disimpan!");

        }

    });


    // =====================================
    // 9. HAPUS LOGO
    // =====================================

    removeLogo.addEventListener("click", function () {

        if (!confirm("Yakin ingin menghapus logo?")) return;

        savedBusiness.logoImage = "";

        logoPreview.src = "";
        logoPreview.hidden = true;
        logoPreview.style.display = "none";

        logoUpload.value = "";

        saveData();

        alert("Logo berhasil dihapus!");

    });


    // =====================================
    // 10. CRUD LINK - TAMPILKAN LINK
    // =====================================

    let editIndex = -1;
// =====================================
// PREVIEW ICON LINK
// =====================================

linkIconUpload.addEventListener("change", function () {

    const file = linkIconUpload.files[0];

    if (!file) return;

    const allowedTypes = [
        "image/png",
        "image/jpeg",
        "image/webp"
    ];

    if (!allowedTypes.includes(file.type)) {
        alert("Format ikon harus PNG, JPG, atau WEBP!");
        linkIconUpload.value = "";
        return;
    }

    if (file.size > 500 * 1024) {
        alert("Ukuran ikon maksimal 500 KB!");
        linkIconUpload.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {

        selectedIconImage = event.target.result;
        removeIconImage = false;

        linkIconPreview.src = selectedIconImage;
        linkIconPreview.style.display = "block";

    };

    reader.onerror = function () {
        alert("Gagal membaca gambar ikon!");
    };

    reader.readAsDataURL(file);

});

// Hapus ikon custom
removeLinkIcon.addEventListener("click", function () {

    selectedIconImage = "";
    removeIconImage = true;

    linkIconUpload.value = "";
    linkIconPreview.src = "";
    linkIconPreview.style.display = "none";

});

    function renderLinks() {

        linkList.innerHTML = "";

        if (savedBusiness.links.length === 0) {
            linkList.textContent = "Belum ada link bisnis.";
            return;
        }

        savedBusiness.links.forEach(function (item, index) {

            const wrapper = document.createElement("div");
            wrapper.className = "link-item";

            const info = document.createElement("div");
            info.className = "link-info";

            const title = document.createElement("strong");
            title.textContent = (item.icon || "") + " " + item.title;

            const url = document.createElement("p");
            url.textContent = item.url;

            const status = document.createElement("p");
            status.className = "link-status";
            status.textContent = item.active ? "Aktif" : "Nonaktif";
            status.style.color = item.active ? "green" : "red";

            info.append(title, url, status);

            const actions = document.createElement("div");
            actions.className = "link-actions";

            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.textContent = "Edit";
            editButton.className = "btn-edit";

            editButton.addEventListener("click", function () {

                editIndex = index;

            linkTitle.value = item.title;
            linkIcon.value = item.icon || "";
            linkUrl.value = item.url;
            linkActive.checked = item.active;

            // Tampilkan ikon custom yang tersimpan
            selectedIconImage = item.iconImage || "";
            removeIconImage = false;

            linkIconUpload.value = "";

            if (selectedIconImage) {
                linkIconPreview.src = selectedIconImage;
                linkIconPreview.style.display = "block";
            } else {
                linkIconPreview.src = "";
                linkIconPreview.style.display = "none";
            }
                saveLink.textContent = "Update Link";
                cancelEdit.hidden = false;

                linkTitle.focus();

            });

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "Hapus";
            deleteButton.className = "btn-delete";

            deleteButton.addEventListener("click", function () {

                if (!confirm("Yakin ingin menghapus link ini?")) return;

                savedBusiness.links.splice(index, 1);

                saveData();
                renderLinks();

            });

            actions.append(editButton, deleteButton);
            wrapper.append(info, actions);

            linkList.appendChild(wrapper);

        });

    }


    // =====================================
    // 11. TAMBAH DAN UPDATE LINK
    // =====================================

   saveLink.addEventListener("click", function () {

    const title = linkTitle.value.trim();
    const icon = linkIcon.value.trim();
    const url = linkUrl.value.trim();

    if (!title || !url) {
        alert("Nama tombol dan URL wajib diisi!");
        return;
    }

    let safeUrl;

    try {
        safeUrl = new URL(url);

        if (!["http:", "https:"].includes(safeUrl.protocol)) {
            throw new Error("URL tidak valid");
        }

    } catch {
        alert("Masukkan URL yang valid!");
        linkUrl.focus();
        return;
    }

    // Pertahankan ikon lama ketika edit
    let existingIconImage = "";

    if (editIndex !== -1) {
        existingIconImage =
            savedBusiness.links[editIndex].iconImage || "";
    }

    const linkData = {
        title: title,
        icon: icon,
        iconImage: removeIconImage
            ? ""
            : (selectedIconImage || existingIconImage),
        url: safeUrl.href,
        active: linkActive.checked
    };

    if (editIndex === -1) {
        savedBusiness.links.push(linkData);
    } else {
        savedBusiness.links[editIndex] = linkData;
    }

    saveData();
    resetForm();
    renderLinks();

    alert("Link berhasil disimpan!");

});

    // =====================================
    // 12. RESET FORM LINK
    // =====================================

    function resetForm() {

        editIndex = -1;
        selectedIconImage = "";
        removeIconImage = false;

        linkIconUpload.value = "";
        linkIconPreview.src = "";
        linkIconPreview.style.display = "none";
        linkTitle.value = "";
        linkIcon.value = "";
        linkUrl.value = "";
        linkActive.checked = true;

        saveLink.textContent = "Tambah Link";
        cancelEdit.hidden = true;

    }

    cancelEdit.addEventListener("click", resetForm);


    // =====================================
    // 13. TAMPILKAN DAFTAR LINK
    // =====================================

    renderLinks();

// LOGOUT ADMIN
const logoutButton = document.getElementById("logoutButton");

logoutButton.addEventListener("click", function () {
    if (!confirm("Yakin ingin logout?")) return;

    sessionStorage.removeItem("adminLogin");
    window.location.href = "login.html";
});
    // =====================================
    // UBAH PASSWORD ADMIN / OWNER
    // =====================================

    const oldPassword = document.getElementById("oldPassword");
    const newPassword = document.getElementById("newPassword");
    const confirmPassword = document.getElementById("confirmPassword");
    const changePassword = document.getElementById("changePassword");

    changePassword.addEventListener("click", function () {

        const oldPass = oldPassword.value;
        const newPass = newPassword.value;
        const confirmPass = confirmPassword.value;

        // Validasi input
        if (!oldPass || !newPass || !confirmPass) {
            alert("Semua kolom password wajib diisi!");
            return;
        }

        // Pastikan user ditemukan
        if (!currentUser) {
            alert("Data akun tidak ditemukan!");
            return;
        }

        // Periksa password lama
        if (oldPass !== currentUser.password) {
            alert("Password lama salah!");
            oldPassword.focus();
            return;
        }

        // Validasi password baru
        if (newPass.length < 8) {
            alert("Password baru minimal 8 karakter!");
            newPassword.focus();
            return;
        }

        if (newPass !== confirmPass) {
            alert("Konfirmasi password tidak cocok!");
            confirmPassword.focus();
            return;
        }

        if (newPass === oldPass) {
            alert("Password baru harus berbeda!");
            return;
        }

        // Update password pada akun yang sedang login
        currentUser.password = newPass;

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );

        // Bersihkan form
        oldPassword.value = "";
        newPassword.value = "";
        confirmPassword.value = "";

        alert("Password berhasil diubah! Silakan login kembali.");

        // Hapus sesi login
        sessionStorage.clear();
        window.location.replace("login.html");
    });
}); // Penutup DOMContentLoaded
