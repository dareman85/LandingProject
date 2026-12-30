
document.addEventListener("DOMContentLoaded", function () {

    // Elemen informasi bisnis
    const businessName = document.getElementById("businessName");
    const businessDescription = document.getElementById("businessDescription");
    const businessCategory = document.getElementById("businessCategory");
    const saveButton = document.getElementById("saveBusiness");

    // Elemen pengaturan tampilan
    const logoText = document.getElementById("logoText");
    const backgroundColor = document.getElementById("backgroundColor");
    const buttonColor = document.getElementById("buttonColor");
    const accentColor = document.getElementById("accentColor");
    const textColor = document.getElementById("textColor");
    const saveAppearance = document.getElementById("saveAppearance");

    // Elemen kelola link
    const linkTitle = document.getElementById("linkTitle");
    const linkIcon = document.getElementById("linkIcon");
    const linkUrl = document.getElementById("linkUrl");
    const linkActive = document.getElementById("linkActive");
    const saveLink = document.getElementById("saveLink");
    const cancelEdit = document.getElementById("cancelEdit");
    const linkList = document.getElementById("linkList");

    // Ambil data tersimpan
    let savedBusiness = JSON.parse(
        localStorage.getItem("umkmBusiness") || "null"
    );

    // Data awal dari config.js belum diperlukan di dashboard.
    // Jika belum ada data, mulai dengan data kosong.
    if (!savedBusiness) {
        savedBusiness = {
            name: "",
            description: "",
            category: "",
            links: business.links
        };
    }

    if (!Array.isArray(savedBusiness.links)) {
        savedBusiness.links =  business.links;;
    }

    let editIndex = -1;

    // Simpan seluruh data
    function saveData() {
        localStorage.setItem(
            "umkmBusiness",
            JSON.stringify(savedBusiness)
        );
    }

    // Tampilkan informasi bisnis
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

    // Pastikan data tampilan tersedia
    if (!savedBusiness.theme) {
        savedBusiness.theme = { ...business.theme };
    }

    if (!savedBusiness.logoText) {
        savedBusiness.logoText = business.logoText;
    }

    // Tampilkan pengaturan yang tersimpan
    logoText.value = savedBusiness.logoText || "";

    backgroundColor.value = savedBusiness.theme.background;
    buttonColor.value = savedBusiness.theme.button;
    accentColor.value = savedBusiness.theme.accent;
    textColor.value = savedBusiness.theme.text;

    // Simpan pengaturan tampilan
    saveAppearance.addEventListener("click", function () {

        savedBusiness.logoText = logoText.value.trim() || "UM";

        savedBusiness.theme = {
            background: backgroundColor.value,
            button: buttonColor.value,
            accent: accentColor.value,
            text: textColor.value
        };

        saveData();

        alert("Pengaturan tampilan berhasil disimpan!");
    });

    // Tampilkan daftar link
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

                saveLink.textContent = "Update Link";
                cancelEdit.hidden = false;

                linkTitle.focus();
            });

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "Hapus";
            deleteButton.className = "btn-delete";

            deleteButton.addEventListener("click", function () {

                if (!confirm("Yakin ingin menghapus link ini?")) {
                    return;
                }

                savedBusiness.links.splice(index, 1);
                saveData();
                renderLinks();
            });

            actions.append(editButton, deleteButton);
            wrapper.append(info, actions);
            linkList.appendChild(wrapper);

        });
    }

    // Tambah atau update link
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
            alert("Masukkan URL yang valid, contoh https://wa.me/...");
            linkUrl.focus();
            return;
        }

        const linkData = {
            title: title,
            icon: icon,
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

    // Reset form
    function resetForm() {
        editIndex = -1;

        linkTitle.value = "";
        linkIcon.value = "";
        linkUrl.value = "";
        linkActive.checked = true;

        saveLink.textContent = "Tambah Link";
        cancelEdit.hidden = true;
    }

    cancelEdit.addEventListener("click", resetForm);

    // Tampilkan daftar saat halaman dibuka
    renderLinks();

});
