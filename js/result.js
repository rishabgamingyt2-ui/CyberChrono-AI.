// ==========================================
// CyberChrono AI - Result Page
// ==========================================

const totalCards = 6;

// ==========================================
// LOAD DATA
// ==========================================

const percentage =
    Number(localStorage.getItem("investigationPercentage")) || 0;

const score =
    Number(localStorage.getItem("investigationScore")) || 0;

const caseName =
    localStorage.getItem("caseName") || "Phishing Attack";

const reportDate =
    new Date().toLocaleString();

// ==========================================
// DISPLAY DATA
// ==========================================

document.getElementById("caseName").textContent = caseName;
document.getElementById("reportCase").textContent = caseName;
document.getElementById("reportDate").textContent = reportDate;

document.getElementById("score").textContent =
    percentage + "%";

document.getElementById("correctEvidence").textContent =
    score + " / " + totalCards;

document.getElementById("reportScore").textContent =
    score + " / " + totalCards + " Correct";

// ==========================================
// PROGRESS BAR
// ==========================================

const progressBar =
    document.getElementById("progressFill");

progressBar.style.width = "0%";
progressBar.style.transition = "width 1s ease";

// ==========================================
// THREAT ANALYSIS
// ==========================================

let threat = "";
let status = "";
let recommendation = "";
let analysis = "";

if (percentage === 100) {

    threat = "🟢 LOW";
    status = "Investigation Successful";

    recommendation =
        "Excellent investigation. Continue monitoring systems and maintain current security controls.";

    analysis =
        "You successfully reconstructed the complete cyber attack timeline. Every evidence item was placed correctly.";

    progressBar.style.background = "#22c55e";

} else if (percentage >= 70) {

    threat = "🟠 MEDIUM";
    status = "Partially Correct";

    recommendation =
        "Review the incorrect timeline positions and investigate the missing evidence.";

    analysis =
        "Most evidence was reconstructed correctly. Minor improvements are required.";

    progressBar.style.background = "#f59e0b";

} else {

    threat = "🔴 HIGH";
    status = "Investigation Failed";

    recommendation =
        "Restart the investigation and carefully reconstruct the cyber attack timeline.";

    analysis =
        "Several mistakes were detected while reconstructing the incident timeline.";

    progressBar.style.background = "#ef4444";

}

setTimeout(() => {

    progressBar.style.width =
        percentage + "%";

}, 300);

// ==========================================
// UPDATE UI
// ==========================================

document.getElementById("threatLevel").textContent =
    threat;

document.getElementById("reportThreat").textContent =
    threat;

document.getElementById("timelineStatus").textContent =
    status;

document.getElementById("recommendation").textContent =
    recommendation;

document.getElementById("analysisMessage").textContent =
    analysis;

// ==========================================
// BUTTON FUNCTIONS
// ==========================================

function restartInvestigation() {

    window.location.href = "investigation.html";

}

function goDashboard() {

    window.location.href = "dashboard.html";

}

// ==========================================
// PDF DOWNLOAD
// ==========================================

const downloadBtn =
    document.getElementById("downloadBtn");

if (downloadBtn) {

    downloadBtn.addEventListener("click", function () {

        if (!window.jspdf) {

            alert("Unable to load PDF Library.");

            return;

        }

        const { jsPDF } = window.jspdf;

        const doc = new jsPDF();

        doc.setFontSize(18);

        doc.text(
            "CyberChrono AI Investigation Report",
            20,
            20
        );

        doc.autoTable({

            startY: 35,

            head: [["Field", "Value"]],

            body: [

                ["Case Name", caseName],
                ["Generated On", reportDate],
                ["Accuracy", percentage + "%"],
                ["Evidence Correct", score + " / " + totalCards],
                ["Threat Level", threat],
                ["Timeline Status", status]

            ]

        });

        let y = doc.lastAutoTable.finalY + 15;

        doc.setFontSize(14);

        doc.text("AI Analysis", 20, y);

        y += 8;

        const analysisLines =
            doc.splitTextToSize(analysis, 170);

        doc.setFontSize(11);

        doc.text(
            analysisLines,
            20,
            y
        );

        y += analysisLines.length * 6 + 10;

        doc.setFontSize(14);

        doc.text(
            "Recommendation",
            20,
            y
        );

        y += 8;

        const recommendationLines =
            doc.splitTextToSize(recommendation, 170);

        doc.setFontSize(11);

        doc.text(
            recommendationLines,
            20,
            y
        );

        doc.save("CyberChrono_AI_Report.pdf");

    });

}