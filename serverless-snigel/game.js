let startTime = 0;
let timerInterval = null;

const snail = document.getElementById("snail");
const startButton = document.getElementById("start-btn");
const timerDisplay = document.getElementById("timer");
const leaderboard = document.getElementById("leaderboard");

startButton.addEventListener("click", startRace);

function startRace() {
    snail.style.left = "10px";
    startTime = performance.now();
    startButton.disabled = true;

    timerInterval = setInterval(updateTimer, 50);

    moveSnail();
}

function updateTimer() {
    const elapsed = (performance.now() - startTime) / 1000;
    timerDisplay.textContent = `Tid: ${elapsed.toFixed(2)}s`;
}

function moveSnail() {
    const finishX = document.getElementById("track").offsetWidth - 80;
    const currentX = parseFloat(snail.style.left);

    if (currentX >= finishX) {
        finishRace();
        return;
    }

    snail.style.left = currentX + 2 + "px"; // Snigeln kryper långsamt
    requestAnimationFrame(moveSnail);
}

async function finishRace() {
    clearInterval(timerInterval);

    const finalTime = ((performance.now() - startTime) / 1000).toFixed(2);

    const playerName = prompt("Skriv ditt namn för topplistan:", "Samuel");

    if (!playerName) {
        alert("Ingen poäng sparad.");
        return;
    }

    await submitScore(playerName, Number(finalTime));
    await loadScores();

    startButton.disabled = false;
}

async function submitScore(name, score) {
    try {
        await fetch(`${API_BASE_URL}/submit`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ playerName: name, score })
        });
    } catch (err) {
        console.error("Error submitting score:", err);
    }
}

async function loadScores() {
    leaderboard.innerHTML = "<li>Laddar...</li>";

    try {
        const res = await fetch(`${API_BASE_URL}/scores`);
        const data = await res.json();

        leaderboard.innerHTML = "";

        data.items.forEach((entry) => {
            const li = document.createElement("li");
            li.textContent = `${entry.playerName}: ${entry.score}s`;
            leaderboard.appendChild(li);
        });

    } catch (err) {
        console.error("Error loading scores:", err);
        leaderboard.innerHTML = "<li>Kunde inte hämta topplistan</li>";
    }
}

// Ladda topplistan vid sidstart
loadScores();
