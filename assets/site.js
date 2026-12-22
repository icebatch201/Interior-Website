(function () {
  const menu = document.getElementById("menu");
  const nav = document.getElementById("nav");

  const differenceImage = document.querySelector(".section.light .split > img");
  if (differenceImage) {
    const projectImages = document.createElement("div");
    projectImages.className = "difference-art";
    projectImages.setAttribute("role", "group");
    projectImages.setAttribute("aria-label", "Interior and artwork project photographs");
    projectImages.innerHTML = [
      '<figure class="difference-art__tile difference-art__tile--feature"><img src="./upload-18.webp" alt="Botanical relief artwork in a warm, sunlit interior" loading="lazy"><figcaption>Botanical relief</figcaption></figure>',
      '<figure class="difference-art__tile"><img src="./upload-8.webp" alt="Sculptural heron artwork displayed beside a floor lamp" loading="lazy"><figcaption>Artful details</figcaption></figure>',
      '<figure class="difference-art__tile"><img src="./fc-1.webp" alt="Colorful stained-glass artwork across a modern facade" loading="lazy"><figcaption>Material & light</figcaption></figure>'
    ].join("");
    differenceImage.replaceWith(projectImages);
  }

  if (menu && nav) {
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(open));
      menu.textContent = open ? "✕" : "☰";
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
        menu.textContent = "☰";
      });
    });
  }

  const gallery = document.querySelector(".gallerygrid");
  const portfolio = [
    { src: "./w-1.webp", alt: "Peacock-inspired wedding stage styling", title: "Peacock Stage Styling", category: "spaces" },
    { src: "./fc-1.webp", alt: "Pastel architectural facade with stained-glass artwork", title: "Artful Facade", category: "architecture" },
    { src: "./grc-1-opt.webp", alt: "Sculptural horse relief on a feature wall", title: "Sculpted Feature Wall", category: "walls" },
    { src: "./upload-14.webp", alt: "Blue and ivory forest mural with a deer", title: "Forest Mural", category: "walls" },
    { src: "./upload-8.webp", alt: "Terracotta heron artwork styled in a room", title: "Terracotta Art Moment", category: "art" },
    { src: "./upload-18.webp", alt: "Warm botanical wood relief artwork", title: "Botanical Relief", category: "art" },
    { src: "./wm-3.webp", alt: "Blue and gold koi fish exterior mural", title: "Koi Garden Mural", category: "walls" },
    { src: "./c-1.webp", alt: "Sastickk beauty parlour storefront reference", title: "Sastickk Beauty Parlour", category: "commercial" }
  ];

  if (gallery) {
    const wrap = gallery.closest(".wrap");
    const existing = [...gallery.querySelectorAll("a")];

    portfolio.forEach((project, index) => {
      const item = existing[index] || document.createElement("a");
      if (!existing[index]) {
        item.innerHTML = '<img alt=""><span></span>';
        gallery.appendChild(item);
      }
      item.href = project.src;
      item.dataset.category = project.category;
      item.setAttribute("aria-label", "Preview " + project.title);
      item.querySelector("img").src = project.src;
      item.querySelector("img").alt = project.alt;
      item.querySelector("span").textContent = project.title;
    });

    if (wrap && !wrap.querySelector(".portfolio-filter")) {
      const filters = document.createElement("div");
      filters.className = "portfolio-filter";
      filters.setAttribute("aria-label", "Filter portfolio");
      [
        ["all", "All work"],
        ["spaces", "Spaces"],
        ["architecture", "Architecture"],
        ["commercial", "Commercial"],
        ["walls", "Feature walls"],
        ["art", "Artwork"]
      ].forEach(([category, label], index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "filter-btn" + (index === 0 ? " active" : "");
        button.dataset.filter = category;
        button.textContent = label;
        filters.appendChild(button);
      });
      wrap.insertBefore(filters, gallery);

      filters.querySelectorAll(".filter-btn").forEach((button) => {
        button.addEventListener("click", () => {
          filters.querySelectorAll(".filter-btn").forEach((item) => item.classList.remove("active"));
          button.classList.add("active");
          gallery.querySelectorAll("[data-category]").forEach((item) => {
            item.classList.toggle("is-hidden", button.dataset.filter !== "all" && item.dataset.category !== button.dataset.filter);
          });
        });
      });
    }

    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Project image preview");
    lightbox.innerHTML = '<button class="lightbox-close" type="button" aria-label="Close image preview">×</button><img alt="">';
    document.body.appendChild(lightbox);
    const lightboxImage = lightbox.querySelector("img");
    const closeButton = lightbox.querySelector(".lightbox-close");
    let lastFocusedElement;

    const closeLightbox = () => {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
      if (lastFocusedElement) lastFocusedElement.focus();
    };

    gallery.querySelectorAll("a").forEach((item) => {
      item.addEventListener("click", (event) => {
        event.preventDefault();
        lastFocusedElement = item;
        const image = item.querySelector("img");
        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt;
        lightbox.classList.add("open");
        document.body.style.overflow = "hidden";
        closeButton.focus();
      });
    });

    closeButton.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
    });
  }

  document.querySelectorAll(".grid3 .tile img").forEach((image, index) => {
    image.src = ["./upload-14.webp", "./fc-1.webp", "./upload-18.webp"][index] || "./w-1.webp";
  });

  const enquiryForm = document.getElementById("enquiry");
  if (enquiryForm) {
    enquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(enquiryForm);
      const message = [
        "Interior Design Enquiry",
        "Name: " + data.get("name"),
        "Email: " + data.get("email"),
        "Phone: " + (data.get("phone") || "Not provided"),
        "Space: " + data.get("space"),
        "Location: " + (data.get("location") || "Not provided"),
        "Message: " + data.get("message")
      ].join("\n");
      window.open("https://wa.me/916383283731?text=" + encodeURIComponent(message), "_blank", "noopener");
    });
  }
})();
