// ==========================================================
// CYBER INCIDENT RECONSTRUCTION SYSTEM
// AI Investigation Engine v3.0
// PART 1
// ==========================================================

// ---------- Correct Timeline ----------
const correctTimeline = [
    "Phishing Email",
    "Malware Installed",
    "Hacker Login",
    "Data Stolen"
];

// ---------- DOM ----------
const submitBtn = document.getElementById("submitBtn");

// ---------- Static Investigation Data ----------

const investigationData = {

    attackType: "Phishing Attack with Credential Theft",

    mitre: [
        "T1566 - Phishing",
        "T1204 - User Execution",
        "T1078 - Valid Accounts",
        "T1041 - Exfiltration Over C2 Channel"
    ],

    assets: [
        "Employee Workstation",
        "Mail Server",
        "Domain Controller",
        "Finance Database"
    ],

    iocs: [
        "Suspicious Email Attachment",
        "PowerShell Execution",
        "Unknown Login Session",
        "Outbound Data Transfer"
    ],

    recommendations: [

        "Enable Multi-Factor Authentication",

        "Deploy Endpoint Detection & Response",

        "Reset Compromised Credentials",

        "Block Malicious Domains",

        "Patch Critical Systems",

        "Monitor Network Traffic",

        "Review Security Logs"

    ]

};

// ---------- Helpers ----------

function generateCaseID(){

    return "INV-2026-" +
    Math.floor(100000 + Math.random()*900000);

}

function calculateConfidence(score){

    if(score===100) return 99;
    if(score>=75) return 94;
    if(score>=50) return 86;
    if(score>=25) return 74;

    return 60;

}

function getThreat(score){

    if(score===100){

        return "CRITICAL";

    }

    if(score>=75){

        return "HIGH";

    }

    if(score>=50){

        return "MEDIUM";

    }

    return "LOW";

}

function getVerdict(score){

    if(score===100){

        return "Attack timeline reconstructed successfully with extremely high confidence.";

    }

    if(score>=75){

        return "Most attack stages were correctly identified. Investigation confidence is high.";

    }

    if(score>=50){

        return "Partial attack reconstruction completed. Additional investigation is recommended.";

    }

    return "Timeline reconstruction confidence is low. Further forensic analysis is required.";

}

function executiveSummary(score){

    const threat=getThreat(score);

return `

The AI Investigation Engine analyzed the submitted cyber incident timeline.

The attack pattern closely matches a phishing-driven compromise that resulted in credential theft and unauthorized access.

Threat Classification : ${threat}

The reconstructed timeline indicates that the attacker successfully progressed through the attack chain before sensitive organizational data was accessed.

Immediate containment, credential rotation, endpoint isolation and continuous monitoring are strongly recommended.

`;

}

// ==========================================================
// PART 2
// ==========================================================

submitBtn.addEventListener("click", function () {

    const userTimeline = [
        document.getElementById("event1").value,
        document.getElementById("event2").value,
        document.getElementById("event3").value,
        document.getElementById("event4").value
    ];

    // Validate
    if(userTimeline.includes("")){
        alert("Please select all timeline events.");
        return;
    }

    // Score
    let correct = 0;

    for(let i=0;i<correctTimeline.length;i++){

        if(userTimeline[i]===correctTimeline[i]){
            correct++;
        }

    }

    const total = correctTimeline.length;
    const wrong = total-correct;
    const score = Math.round((correct/total)*100);

    const confidence = calculateConfidence(score);
    const threat = getThreat(score);
    const verdict = getVerdict(score);

    const incident = {

        caseID:generateCaseID(),

        investigationDate:new Date().toLocaleString(),

        attackType:investigationData.attackType,

        score:score,

        confidence:confidence,

        threat:threat,

        verdict:verdict,

        summary:executiveSummary(score),

        correct:correct,

        wrong:wrong,

        timeline:[
            {
                time:"08:12",
                event:"Phishing Email"
            },
            {
                time:"08:17",
                event:"Malware Installed"
            },
            {
                time:"08:23",
                event:"Hacker Login"
            },
            {
                time:"08:34",
                event:"Data Stolen"
            }
        ],

        mitre:investigationData.mitre,

        assets:investigationData.assets,

        iocs:investigationData.iocs,

        recommendations:investigationData.recommendations

    };

    // Compatibility with existing dashboard

    localStorage.setItem("score",score);
    localStorage.setItem("correct",correct);
    localStorage.setItem("wrong",wrong);

    // New Incident Object

    localStorage.setItem(
        "incident",
        JSON.stringify(incident)
    );

    // Investigation History

    let history=
    JSON.parse(localStorage.getItem("history"))||[];

    history.push(incident);

    localStorage.setItem(
        "history",
        JSON.stringify(history)
    );

    // Loading Screen

    document.getElementById(
        "loadingScreen"
    ).style.display="flex";

    const loadingText=
    document.getElementById(
        "loadingText"
    );

    const messages=[

        "Initializing AI Investigation Engine...",

        "Collecting Digital Evidence...",

        "Analyzing Attack Timeline...",

        "Correlating Threat Intelligence...",

        "Detecting Indicators of Compromise...",

        "Mapping MITRE ATT&CK Techniques...",

        "Calculating Investigation Confidence...",

        "Assessing Threat Severity...",

        "Generating Executive Summary...",

        "Building Investigation Dashboard...",

        "Preparing PDF Report...",

        "Investigation Complete."

    ];

    let index=0;

    loadingText.innerText=messages[0];

    const loader=setInterval(()=>{

        index++;

        if(index<messages.length){

            loadingText.innerText=messages[index];

        }else{

            clearInterval(loader);

        }

    },250);

    setTimeout(()=>{

        window.location.href="result.html";

    },3200);

});
