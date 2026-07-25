// =======================================
// Timer Module
// =======================================

// Set timer (10 minutes = 600 seconds)
let timeLeft = 600;

// Timer display element
const timerDisplay = document.getElementById("timer");

// =======================================
// UPDATE TIMER FUNCTION
// =======================================

function updateTimer() {

    // Calculate minutes and seconds
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    // Format as MM:SS
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    // Update display
    timerDisplay.textContent = `${minutes}:${seconds}`;

    // Check if time is over
    if (timeLeft <= 0) {

        clearInterval(timerInterval);

        alert("⏰ Time's Up! Investigation Failed.");

        const submitBtn = document.getElementById("submit-btn");

        if (submitBtn) {
            submitBtn.disabled = true;
        }

        return;
    }

    // Decrease timer
    timeLeft--;

}

// =======================================
// START TIMER
// =======================================

updateTimer();

const timerInterval = setInterval(updateTimer, 1000);