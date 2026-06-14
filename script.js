const audio = new Audio("sound.mp3");
audio.loop = true;

let paused = false;
let gameStarted = false;

let time = 0;
let timerRunning = false;

/* ELEMENTS */
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const overlay = document.getElementById("overlay");
const car = document.querySelector(".car");
const track = document.querySelector(".track");
const wheels = document.querySelectorAll(".wheel img");
const timeBox = document.getElementById("time");
const title = document.querySelector(".title");

/* TIMER */
function startTimer() {
    if (timerRunning) return;
    timerRunning = true;

    setInterval(() => {
        if (paused) return;

        time++;
        timeBox.innerText = "Time: " + time + "s";
    }, 1000);
}

/* READY → GO ANIMATION */
function startReadyGoAnimation(callback) {
    const text = document.getElementById("readyText");
    const box = document.getElementById("ready-go");

    box.style.display = "flex";

    text.innerText = "READY";
    text.className = "show-ready";

    setTimeout(() => {
        text.innerText = "GO";
        text.className = "show-go";
    }, 1200);

    setTimeout(() => {
        box.style.display = "none";
        if (callback) callback();
    }, 2000);
}

/* START GAME */
startBtn.addEventListener("click", async () => {

    if (gameStarted) return;
    gameStarted = true;

    /* 🔥 HIDE START BUTTON + TITLE */
    startBtn.style.display = "none";

    if (title) {
        title.style.display = "none";
    }

    /* READY → GO FLOW */
    startReadyGoAnimation(async () => {

        try {
            await audio.play();
        } catch (err) {
            console.log("Audio blocked:", err);
        }

        track.style.animationPlayState = "running";
        wheels.forEach(w => w.style.animationPlayState = "running");

        startTimer();

        overlay.classList.add("hide");
    });
});

/* PAUSE */
pauseBtn.addEventListener("click", () => {

    paused = !paused;

    const state = paused ? "paused" : "running";

    track.style.animationPlayState = state;
    wheels.forEach(w => w.style.animationPlayState = state);

    pauseBtn.classList.toggle("active");

    if (paused) {
        audio.pause();
        pauseBtn.innerText = "Resume";
    } else {
        audio.play();
        pauseBtn.innerText = "Pause";
    }
});

/* MOVEMENT */
let pos = 444;
let target = 444;

document.addEventListener("keydown", (e) => {

    if (!gameStarted || paused) return;

    if (e.key === "ArrowLeft") target -= 50;
    if (e.key === "ArrowRight") target += 50;
});

function animate() {
    pos += (target - pos) * 0.12;
    car.style.left = pos + "px";
    requestAnimationFrame(animate);
}

animate();

/* CINEMATIC AUTO HIDE */
window.addEventListener("load", () => {

    setTimeout(() => {
        document.getElementById("cinematic").style.display = "none";
        overlay.classList.remove("hide");
    }, 4000);
});