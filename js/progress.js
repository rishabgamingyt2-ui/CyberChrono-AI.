// =======================================
// Progress Bar Module
// =======================================

// Select all timeline slots
const slots = document.querySelectorAll(".timeline-slot");

// Progress text element
const progressText = document.getElementById("progress-text");

// Total number of evidence cards
const totalCards = 6;

// =======================================
// UPDATE PROGRESS FUNCTION
// =======================================

function updateProgress() {

    let placedCards = 0;

    // Count how many slots contain an evidence card
    slots.forEach(slot => {

        if (slot.querySelector(".evidence-card")) {

            placedCards++;

        }

    });

    // Calculate percentage
    let percentage = Math.round((placedCards / totalCards) * 100);

    // Update progress text
    progressText.textContent = percentage + "%";

}

// =======================================
// INITIAL PROGRESS
// =======================================

updateProgress();