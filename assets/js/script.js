
document.addEventListener("DOMContentLoaded", function () {

    // Mengatur warna tema
    const container = document.querySelector(".container");

    container.style.setProperty(
        "--background",
        business.theme.background
    );

    container.style.setProperty(
        "--button",
        business.theme.button
    );

    container.style.setProperty(
        "--accent",
        business.theme.accent
    );

    container.style.setProperty(
        "--text",
        business.theme.text
    );

    // Menampilkan profil bisnis
    document.getElementById("logo").textContent =
        business.logoText;

    document.getElementById("businessName").textContent =
        business.name;

    document.getElementById("businessDescription").textContent =
        business.description;

    document.getElementById("businessCategory").textContent =
        business.category;

    document.getElementById("footerName").textContent =
        business.name;

    // Menampilkan link bisnis
    const linkContainer =
        document.getElementById("businessLinks");

    business.links.forEach(function (item) {

        if (!item.active) return;

        // Hanya izinkan URL HTTP dan HTTPS
        let safeUrl;

        try {
            safeUrl = new URL(item.url);

            if (!["http:", "https:"].includes(safeUrl.protocol)) {
                return;
            }
        } catch {
            return;
        }

        const link = document.createElement("a");

        link.className = "link-card";
        link.href = safeUrl.href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        const icon = document.createElement("span");
        icon.className = "link-icon";
        icon.textContent = item.icon;

        const title = document.createElement("span");
        title.textContent = item.title;

        link.appendChild(icon);
        link.appendChild(title);

        linkContainer.appendChild(link);

    });

});
