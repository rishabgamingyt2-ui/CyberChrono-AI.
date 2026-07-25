// =======================================
// Interactive Incident Timeline Reconstructor
// Drag & Drop Module
// =======================================

// Select all evidence cards
const cards = document.querySelectorAll(".evidence-card");

// Select all timeline slots
const slots = document.querySelectorAll(".timeline-slot");

// Store currently dragged card
let draggedCard = null;

// =======================================
// DRAG EVENTS
// =======================================

cards.forEach(card => {

    // Drag Start
    card.addEventListener("dragstart", function () {

        draggedCard = this;

        this.classList.add("dragging");

        // Hide after dragging starts
        setTimeout(() => {

            this.style.display = "none";

        }, 0);

    });

    // Drag End
    card.addEventListener("dragend", function () {

        this.classList.remove("dragging");

        this.style.display = "flex";

    });

});


// =======================================
// TIMELINE SLOT EVENTS
// =======================================

slots.forEach(slot => {

    // Allow dropping
    slot.addEventListener("dragover", function (e) {

        e.preventDefault();

    });

    // Highlight slot
    slot.addEventListener("dragenter", function (e) {

        e.preventDefault();

        this.classList.add("drag-over");

    });

    // Remove highlight
    slot.addEventListener("dragleave", function () {

        this.classList.remove("drag-over");

    });

    // Drop Event
    slot.addEventListener("drop", function (e) {

        e.preventDefault();

        this.classList.remove("drag-over");

        // Allow only one evidence card per slot
        if (this.querySelector(".evidence-card")) {

            alert("This timeline slot already contains an evidence card.");

            return;

        }

        // Remove placeholder text
        const placeholder = this.querySelector("p");

        if (placeholder) {

            placeholder.remove();

        }

        // Move evidence card
        this.appendChild(draggedCard);

        // Update progress
        if (typeof updateProgress === "function") {

            updateProgress();

        }

    });

});