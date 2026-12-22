(function () {
  const menu = document.getElementById("menu");
  const nav = document.getElementById("nav");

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

  const revealObserver = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 })
    : null;

  document.querySelectorAll(".tile, .gallerygrid a").forEach((item) => {
    item.classList.add("reveal");
    if (revealObserver) revealObserver.observe(item);
  });

  const filterButtons = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallerygrid [data-category]");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      const category = button.dataset.filter;
      galleryItems.forEach((item) => {
        item.classList.toggle("is-hidden", category !== "all" && item.dataset.category !== category);
      });
    });
  });

  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "Project image preview");
  lightbox.innerHTML = '<button class="lightbox-close" type="button" aria-label="Close image preview">×</button><img alt="">';
  document.body.appendChild(lightbox);

  const lightboxImage = lightbox.querySelector("img");
  const closeLightbox = () => {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".gallerygrid a").forEach((item) => {
    item.addEventListener("click", (event) => {
      event.preventDefault();
      const image = item.querySelector("img");
      lightboxImage.src = image.currentSrc || image.src;
      lightboxImage.alt = image.alt;
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
      lightbox.querySelector(".lightbox-close").focus();
    });
  });

  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeLightbox();
  });

  const gallery = document.querySelector(".gallerygrid");
  const referenceImages = [
    ["./w-1.webp", "Peacock wedding stage design", "spaces"],
    ["./fc-1.webp", "Pastel architectural facade artwork", "architecture"],
    ["./c-1.webp", "Sastickk beauty parlour branding reference", "branding"],
    ["./grc-1-opt.webp", "Sculptural horse relief interior wall", "art"],
    ["./upload-14.webp", "Blue and blush forest mural", "walls"],
    ["./upload-8.webp", "Terracotta heron artwork", "art"],
    ["./upload-18.webp", "Warm botanical wood relief", "art"],
    ["./wm-3.webp", "Blue and gold koi mural", "walls"]
  ];

  if (gallery) {
    const items = [...gallery.querySelectorAll("a")];
    items.forEach((item, index) => {
      const [src, alt, category] = referenceImages[index % referenceImages.length];
      const image = item.querySelector("img");
      if (image) {
        image.src = src;
        image.alt = alt;
        item.dataset.category = category;
      }
    });

    const wrap = gallery.closest(".wrap");
    if (wrap && !wrap.querySelector(".portfolio-filter")) {
      const filters = document.createElement("div");
      filters.className = "portfolio-filter";
      filters.setAttribute("aria-label", "Filter portfolio");
      ["all", "spaces", "architecture", "branding", "walls", "art"].forEach((filter) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "filter-btn" + (filter === "all" ? " active" : "");
        button.dataset.filter = filter;
        button.textContent = filter === "all" ? "All work" : filter.charAt(0).toUpperCase() + filter.slice(1);
        filters.appendChild(button);
      });
      wrap.insertBefore(filters, gallery);

      filters.querySelectorAll(".filter-btn").forEach((button) => {
        button.addEventListener("click", () => {
          filters.querySelectorAll(".filter-btn").forEach((item) => item.classList.remove("active"));
          button.classList.add("active");
          const selected = button.dataset.filter;
          items.forEach((item) => {
            item.classList.toggle("is-hidden", selected !== "all" && item.dataset.category !== selected);
          });
        });
      });
    }
  }

  document.querySelectorAll(".grid3 .tile img").forEach((image, index) => {
    image.src = ["./upload-14.webp", "./fc-1.webp", "./upload-18.webp"][index] || "./w-1.webp";
  });
})();
