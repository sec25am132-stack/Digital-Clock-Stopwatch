// Digital Clock
function updateClock() {
    const now = new Date();

    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    const period = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;
    hours = hours === 0 ? 12 : hours;

    hours = String(hours).padStart(2, "0");

    document.getElementById("clock").textContent =
        `${hours}:${minutes}:${seconds} ${period}`;

    const date = now.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    document.getElementById("date").textContent = date;
}

setInterval(updateClock, 1000);
updateClock();


// Stopwatch
let stopwatchInterval;
let elapsedTime = 0;
let running = false;

function updateStopwatch() {
    const milliseconds = elapsedTime % 1000;
    const totalSeconds = Math.floor(elapsedTime / 1000);

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    document.getElementById("stopwatch").textContent =
        `${String(hours).padStart(2, "0")}:` +
        `${String(minutes).padStart(2, "0")}:` +
        `${String(seconds).padStart(2, "0")}.` +
        `${String(Math.floor(milliseconds / 10)).padStart(2, "0")}`;
}

function startStopwatch() {
    if (running) return;

    running = true;

    stopwatchInterval = setInterval(() => {
        elapsedTime += 10;
        updateStopwatch();
    }, 10);
}

function pauseStopwatch() {
    running = false;
    clearInterval(stopwatchInterval);
}

function resetStopwatch() {
    running = false;
    clearInterval(stopwatchInterval);

    elapsedTime = 0;
    updateStopwatch();
}

updateStopwatch();