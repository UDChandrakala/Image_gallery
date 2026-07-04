// Select Elements
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const closeBtn = document.querySelector(".close");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentIndex = 0;
let images = Array.from(galleryItems);

// ======================
// Filter Images
// ======================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const filter = button.getAttribute("data-filter");

        galleryItems.forEach(image => {

            if (filter === "all" || image.dataset.category === filter) {
                image.style.display = "block";
            } else {
                image.style.display = "none";
            }

        });

    });

});

// ======================
// Open Lightbox
// ======================

galleryItems.forEach((image, index) => {

    image.addEventListener("click", () => {

        currentIndex = index;

        lightbox.style.display = "flex";

        lightboxImage.src = images[currentIndex].src;

    });

});

// ======================
// Close Lightbox
// ======================

closeBtn.addEventListener("click", () => {

    lightbox.style.display = "none";

});

// ======================
// Previous Image
// ======================

prevBtn.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    lightboxImage.src = images[currentIndex].src;

});

// ======================
// Next Image
// ======================

nextBtn.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    lightboxImage.src = images[currentIndex].src;

});

// ======================
// Close Lightbox when clicking outside image
// ======================

lightbox.addEventListener("click", function(event){

    if(event.target === lightbox){

        lightbox.style.display = "none";

    }

});