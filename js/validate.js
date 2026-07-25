// =======================================
// Timeline Validation Module
// =======================================

// Correct order of evidence cards
const correctOrder = [
    "card1",
    "card2",
    "card3",
    "card4",
    "card5",
    "card6"
];

// Submit Button
const submitBtn = document.getElementById("submit-btn");

// =======================================
// VALIDATE TIMELINE
// =======================================

function validateTimeline() {

    const slots = document.querySelectorAll(".timeline-slot");

    let score = 0;

    // Remove previous result styles
    slots.forEach(slot => {
        slot.classList.remove("correct", "incorrect");
    });

    // Check each slot
    slots.forEach((slot, index) => {

        const card = slot.querySelector(".evidence-card");

        if (card) {

            if (card.id === correctOrder[index]) {

                score++;
                slot.classList.add("correct");

            } else {

                slot.classList.add("incorrect");

            }

        } else {

            slot.classList.add("incorrect");

        }

    });

    // Calculate percentage
    const percentage = Math.round((score / correctOrder.length) * 100);

    // ==============================
    // Save Result
    // ==============================

    localStorage.setItem("investigationScore", score);
    localStorage.setItem("investigationPercentage", percentage);
    localStorage.setItem("caseName", localStorage.getItem("caseName") || "Phishing Attack");

    // ==============================
    // Show Result
    // ==============================

    if (percentage === 100) {

        alert(
            "🏆 Excellent!\n\n" +
            "Attack Timeline Successfully Reconstructed!\n\n" +
            "Score: " + score + "/6\n" +
            "Accuracy: " + percentage + "%"
        );

    } else if (percentage >= 70) {

        alert(
            "✅ Good Investigation!\n\n" +
            "Score: " + score + "/6\n" +
            "Accuracy: " + percentage + "%"
        );

    } else {

        alert(
            "❌ Investigation Failed!\n\n" +
            "Score: " + score + "/6\n" +
            "Accuracy: " + percentage + "%"
        );

    }

    // ==============================
    // Open Result Page
    // ==============================

    window.location.href = "result.html";

}

// =======================================
// Button Event
// =======================================

submitBtn.addEventListener("click", validateTimeline);