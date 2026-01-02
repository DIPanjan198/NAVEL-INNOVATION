function updateDashboard() {
    fetch("http://127.0.0.1:5000/get_alert")
        .then(res => res.json())
        .then(data => {
            // ONLINE MODE
            document.getElementById("offlineBanner").style.display = "none";

            // Save last known alert for offline mode
            localStorage.setItem("lastAlert", JSON.stringify(data));

            renderDashboard(data);
        })
        .catch(() => {
            // OFFLINE MODE
            document.getElementById("offlineBanner").style.display = "block";

            const saved = localStorage.getItem("lastAlert");
            if (saved) {
                renderDashboard(JSON.parse(saved));
            }
        });
}

function renderDashboard(data) {
    const indicator = document.getElementById("statusIndicator");
    const statusText = document.getElementById("statusText");
    const severityBadge = document.getElementById("severityBadge");
    const ackButton = document.getElementById("ackButton");

    
    if (data.status === "ALERT") {
        indicator.className = "alert";
        statusText.innerText = "🚨 INCIDENT ACTIVE 🚨";
        ackButton.disabled = false;
        ackButton.className = "active";
    }
    else if (data.status === "ACKNOWLEDGED") {
        indicator.className = "safe";
        statusText.innerText = "⚠️ INCIDENT ACKNOWLEDGED";
        ackButton.disabled = true;
        ackButton.className = "";
    }
    else {
        indicator.className = "safe";
        statusText.innerText = "SYSTEM SAFE";
        ackButton.disabled = true;
        ackButton.className = "";
    }
    const severity = data.severity || "LOW";
    severityBadge.innerText = severity;
    severityBadge.className = "severity " + severity.toLowerCase();

    document.getElementById("message").innerText = data.message || "—";
    document.getElementById("time").innerText = data.time || "—";
    document.getElementById("location").innerText = data.location || "—";
}

function updateStats() {
    fetch("http://127.0.0.1:5000/get_stats")
        .then(res => res.json())
        .then(data => {
            document.getElementById("statTotal").innerText = data.total;
            document.getElementById("stat24").innerText = data.last_24_hours;
            document.getElementById("statToday").innerText = data.today;
        });
}

function acknowledgeAlert() {
    fetch("http://127.0.0.1:5000/acknowledge_alert", {
        method: "POST"
    })
    .then(res => res.json())
    .then(() => {
        alert("Alert acknowledged successfully");
    });
}
function setRole(role) {
    localStorage.setItem("userRole", role);
    applyRole();
}

function applyRole() {
    const role = localStorage.getItem("userRole") || "operator";

    const operatorElements = document.querySelectorAll(".operatorOnly");

    if (role === "commander") {
        operatorElements.forEach(el => el.style.display = "none");
    } else {
        operatorElements.forEach(el => el.style.display = "block");
    }
}
function applyRole() {
    const role = localStorage.getItem("userRole") || "operator";
    const operatorElements = document.querySelectorAll(".operatorOnly");

    operatorElements.forEach(el => {
        if (role === "commander") {
            el.style.opacity = "0";
            el.style.transform = "translateY(10px)";
            setTimeout(() => el.style.display = "none", 300);
        } else {
            el.style.display = "block";
            setTimeout(() => {
                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
            }, 50);
        }
    });
}

setInterval(() => {
    updateDashboard();
    updateStats();
}, 2000);




