// -----------------------------
// Drag and Drop Timeline
// -----------------------------

let draggedItem = null;

const cards = document.querySelectorAll(".card");
const dropzones = document.querySelectorAll(".dropzone");

cards.forEach(card => {

    card.setAttribute("draggable", true);

    card.addEventListener("dragstart", () => {

        draggedItem = card;

        setTimeout(() => {
            card.style.display = "none";
        }, 0);

    });

    card.addEventListener("dragend", () => {

        setTimeout(() => {
            card.style.display = "block";
            draggedItem = null;
        }, 0);

    });

});

dropzones.forEach(zone => {

    zone.addEventListener("dragover", (e) => {
        e.preventDefault();
    });

    zone.addEventListener("drop", (e) => {

        e.preventDefault();

        if (draggedItem) {
            zone.appendChild(draggedItem);
        }

    });

});


// -----------------------------
// Check Investigation Result
// -----------------------------

function checkAnswer() {

    const correctOrder = [
        "📧 Phishing Email",
        "💻 Malware Installed",
        "🔑 Hacker Login",
        "📁 Data Stolen"
    ];

    const droppedCards = document.querySelectorAll(".dropzone .card");

    let score = 0;

    droppedCards.forEach((card, index) => {

        if (card.innerText.trim() === correctOrder[index]) {
            score += 25;
        }

    });

    localStorage.setItem("score", score);

    window.location.href = "result.html";

}


// -----------------------------
// Login
// -----------------------------

const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {

    loginBtn.onclick = function () {

        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        if (username === "admin" && password === "1234") {

            window.location.href = "dashboard.html";

        } else {

            alert("Invalid Username or Password");

        }

    }

}


// -----------------------------
// Dashboard
// -----------------------------

if (document.getElementById("cases")) {

    const score = Number(localStorage.getItem("score")) || 0;

    let solved = Number(localStorage.getItem("casesSolved")) || 0;

    if (score === 100) {

        solved++;
        localStorage.setItem("casesSolved", solved);

    }

    document.getElementById("cases").innerText = solved;

    document.getElementById("score").innerText = score + "%";

    if (score >= 75) {

        document.getElementById("threat").innerText = "Low";

    } else if (score >= 50) {

        document.getElementById("threat").innerText = "Medium";

    } else {

        document.getElementById("threat").innerText = "High";

    }

}


// -----------------------------
// Investigation Page
// -----------------------------

if (document.getElementById("caseTitle")) {

    const caseName = localStorage.getItem("caseName");

    document.getElementById("caseTitle").innerText =
        "Current Case : " + caseName;

}


// -----------------------------
// AI Chatbot
// -----------------------------

function sendMessage() {

    let input = document.getElementById("userInput").value;

    if (input.trim() === "") return;

    let chat = document.getElementById("chatBox");

    chat.innerHTML += "<p><b>You:</b> " + input + "</p>";

    let reply = "";

    if (input.toLowerCase().includes("ip")) {

        reply = "AI: Suspicious IP detected : 185.201.10.25";

    }

    else if (input.toLowerCase().includes("email")) {

        reply = "AI: Phishing email is the initial attack vector.";

    }

    else if (input.toLowerCase().includes("malware")) {

        reply = "AI: Trojan malware executed after attachment opened.";

    }

    else if (input.toLowerCase().includes("recommend")) {

        reply = "AI: Enable MFA, Reset Password, Isolate infected system.";

    }

    else if (input.toLowerCase().includes("hacker")) {

        reply = "AI: Hacker location traced to Moscow, Russia.";

    }

    else {

        reply = "AI: Evidence analysis is in progress...";

    }

    chat.innerHTML += "<p><b>" + reply + "</b></p>";

    document.getElementById("userInput").value = "";

    chat.scrollTop = chat.scrollHeight;

}


// -----------------------------
// Hacker Status Animation
// -----------------------------

if (document.getElementById("status")) {

    setTimeout(() => {

        document.getElementById("status").innerHTML =
            "Tracked Successfully ✅";

        document.getElementById("status").style.color = "lime";

    }, 4000);

}


// -----------------------------
// Dashboard Chart
// -----------------------------

if (document.getElementById("phishingBar")) {

    document.getElementById("phishingBar").style.height = "220px";

    document.getElementById("malwareBar").style.height = "170px";

    document.getElementById("breachBar").style.height = "140px";

    document.getElementById("insiderBar").style.height = "90px";

}


// -----------------------------
// Live Threat Monitor
// -----------------------------

const statusText = [

    "Scanning Network...",

    "Analyzing Evidence...",

    "Detecting Threat...",

    "AI Prediction Running..."

];

let i = 0;

setInterval(() => {

    const element = document.querySelector(".live-status");

    if (element) {

        element.innerHTML = statusText[i];

        i++;

        if (i >= statusText.length) {

            i = 0;

        }

    }

}, 2000);