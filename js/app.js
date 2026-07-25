// =======================================
// Interactive Incident Timeline Reconstructor
// Main Application
// =======================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Interactive Incident Timeline Reconstructor Loaded Successfully!");

    // Initialize Progress
    if (typeof updateProgress === "function") {
        updateProgress();
    }

    // Check required elements
    const cards = document.querySelectorAll(".evidence-card");
    const slots = document.querySelectorAll(".timeline-slot");
    const timer = document.getElementById("timer");
    const progress = document.getElementById("progress-text");
    const submitBtn = document.getElementById("submit-btn");

    console.log("Evidence Cards:", cards.length);
    console.log("Timeline Slots:", slots.length);

    if (!timer) {
        console.error("Timer element not found.");
    }

    if (!progress) {
        console.error("Progress element not found.");
    }

    if (!submitBtn) {
        console.error("Submit button not found.");
    }

});