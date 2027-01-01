
document.addEventListener("DOMContentLoaded", function () {

    // Ambil data dari Dashboard Admin
    const savedBusiness = JSON.parse(
        localStorage.getItem("umkmBusiness") || "null"
    );

    // Gunakan data dashboard jika tersedia
   
const currentBusiness = savedBusiness
    ? {
        ...business,
        name: savedBusiness.name || business.name,
        description: savedBusiness.description || business.description,
        category: savedBusiness.category || business.category,
        links: Array.isArray(savedBusiness.links)
            ? savedBusiness.links
            : business.links,
        logoText: savedBusiness.logoText || business.logoText,
        logoImage: savedBusiness.logoImage || "",
        theme: savedBusiness.theme || business.theme
    }
    : business;

    const container = document.querySelector(".container");

    container.style.setProperty("--background", currentBusiness.theme.background);
    container.style.setProperty("--button", currentBusiness.theme.button);
    container.style.setProperty("--accent", currentBusiness.theme.accent);
    container.style.setProperty("--text", currentBusiness.theme.text);

   
    document.getElementById("businessName").textContent = currentBusiness.name;
    document.getElementById("businessDescription").textContent = currentBusiness.description;
    document.getElementById("businessCategory").textContent = currentBusiness.category;
    document.getElementById("footerName").textContent = currentBusiness.name;

    const logoElement = document.getElementById("logo");

    if (currentBusiness.logoImage) {
        const image = document.createElement("img");

        image.src = currentBusiness.logoImage;
        image.alt = "Logo " + currentBusiness.name;

        logoElement.replaceChildren(image);
    } else {
        logoElement.textContent = currentBusiness.logoText;
    }
    const linkContainer = document.getElementById("businessLinks");

    currentBusiness.links.forEach(function (item) {

        if (!item.active) return;

        let safeUrl;

        try {
            safeUrl = new URL(item.url);

            if (!["http:", "https:"].includes(safeUrl.protocol)) return;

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

        // Jika ada gambar ikon custom
        if (item.iconImage) {

            const image = document.createElement("img");

            image.src = item.iconImage;
            image.alt = item.title + " icon";

            image.style.width = "24px";
            image.style.height = "24px";
            image.style.objectFit = "contain";

            icon.appendChild(image);

        } else {

    // Jika tidak ada gambar, gunakan ikon bawaan
    icon.textContent = item.icon || "🔗";

}

        const title = document.createElement("span");
        title.textContent = item.title;

        link.appendChild(icon);
        link.appendChild(title);

        linkContainer.appendChild(link);

    });

});
