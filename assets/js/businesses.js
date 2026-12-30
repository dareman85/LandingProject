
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
            businessList.textContent =
                "Belum ada UMKM terdaftar.";
            return;
        }

        businesses.forEach(function (item) {

            const card = document.createElement("div");
            card.className = "link-item";

            const info = document.createElement("div");
            info.className = "link-info";

            const title = document.createElement("strong");
            title.textContent = item.name;

            const category = document.createElement("p");
            category.textContent = item.category;


info.append(title, category);

// Tombol Kelola
const actions = document.createElement("div");
actions.className = "link-actions";

const manageButton = document.createElement("button");
manageButton.type = "button";
manageButton.textContent = "Kelola";

manageButton.addEventListener("click", function () {
    // Simpan ID UMKM yang dipilih
    localStorage.setItem(
        "activeBusinessId",
        item.id
    );
    // Buka dashboard bisnis
    window.location.href = "admin.html";
});
actions.appendChild(manageButton);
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
