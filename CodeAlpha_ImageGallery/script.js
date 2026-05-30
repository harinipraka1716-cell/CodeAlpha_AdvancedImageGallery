const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const counter = document.getElementById("counter");
const downloadBtn = document.getElementById("downloadBtn");
const slideshowBtn = document.getElementById("slideshowBtn");

const themeBtn = document.getElementById("themeBtn");

const images = document.querySelectorAll(".gallery-item img");

let currentIndex = 0;
let slideshowInterval = null;

/* ---------------------------
   FILTER BUTTONS
---------------------------- */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const filter = button.dataset.filter;

        galleryItems.forEach(item => {

            if (
                filter === "all" ||
                item.classList.contains(filter)
            ) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }

        });

    });

});

/* ---------------------------
   SEARCH
---------------------------- */

searchInput.addEventListener("keyup", () => {

    const value =
        searchInput.value.toLowerCase();

    galleryItems.forEach(item => {

        if (
            item.className
                .toLowerCase()
                .includes(value)
        ) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }

    });

});

/* ---------------------------
   LIGHTBOX
---------------------------- */

function showImage(index) {

    currentIndex = index;

    lightbox.style.display = "flex";

    lightboxImg.src =
        images[currentIndex].src;

    counter.innerText =
        `${currentIndex + 1} / ${images.length}`;

}

images.forEach((img, index) => {

    img.addEventListener("click", () => {

        showImage(index);

    });

});

closeBtn.addEventListener("click", () => {

    lightbox.style.display = "none";

});

/* ---------------------------
   NEXT IMAGE
---------------------------- */

nextBtn.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    showImage(currentIndex);

});

/* ---------------------------
   PREVIOUS IMAGE
---------------------------- */

prevBtn.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    showImage(currentIndex);

});

/* ---------------------------
   DOWNLOAD IMAGE
---------------------------- */

downloadBtn.addEventListener("click", () => {

    const link =
        document.createElement("a");

    link.href =
        images[currentIndex].src;

    link.download = "gallery-image.jpg";

    link.click();

});

/* ---------------------------
   DARK / LIGHT MODE
---------------------------- */

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (
        document.body.classList.contains("light")
    ) {
        themeBtn.innerHTML = "☀️ Theme";
    } else {
        themeBtn.innerHTML = "🌙 Theme";
    }

});

/* ---------------------------
   FAVORITES
---------------------------- */

const favorites =
document.querySelectorAll(".favorite");

favorites.forEach(btn => {

    btn.addEventListener("click", (e) => {

        e.stopPropagation();

        btn.classList.toggle("liked");

        if (
            btn.classList.contains("liked")
        ) {
            btn.innerHTML = "💖";
        } else {
            btn.innerHTML = "❤️";
        }

    });

});

/* ---------------------------
   SLIDESHOW
---------------------------- */

slideshowBtn.addEventListener("click", () => {

    if (slideshowInterval) {

        clearInterval(slideshowInterval);

        slideshowInterval = null;

        slideshowBtn.innerText =
            "Slideshow";

        return;
    }

    slideshowBtn.innerText =
        "Stop Slideshow";

    slideshowInterval =
        setInterval(() => {

            currentIndex++;

            if (
                currentIndex >= images.length
            ) {
                currentIndex = 0;
            }

            showImage(currentIndex);

        }, 3000);

});

/* ---------------------------
   KEYBOARD NAVIGATION
---------------------------- */

document.addEventListener(
    "keydown",
    (e) => {

        if (
            lightbox.style.display === "flex"
        ) {

            if (e.key === "ArrowRight") {

                nextBtn.click();

            }

            if (e.key === "ArrowLeft") {

                prevBtn.click();

            }

            if (e.key === "Escape") {

                closeBtn.click();

            }

        }

    }
);