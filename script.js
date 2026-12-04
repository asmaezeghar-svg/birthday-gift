
function showSurprise() {
    createConfetti();

    // Hide the first page content
    document.querySelector(".birthday-card").querySelector(".top-decoration")?.remove();

    document.querySelector(".small-title").classList.add("hidden");
    document.querySelector("h1").classList.add("hidden");
    document.querySelector("h2").classList.add("hidden");
    document.querySelector(".description").classList.add("hidden");
    document.querySelector("button").classList.add("hidden");

    // Show the letter section
    document.getElementById("letter-section").classList.remove("hidden");
}

function goBack() {

    // Hide the letter section
    document.getElementById("letter-section")
        .classList.add("hidden");

    // Show the birthday page again
    document.querySelector(".small-title")
        .classList.remove("hidden");

    document.querySelector(".birthday-card > h1")
        .classList.remove("hidden");

    document.querySelector(".birthday-card > h2")
        .classList.remove("hidden");

    document.querySelector(".description")
        .classList.remove("hidden");

    document.querySelector(".birthday-card > button")
        .classList.remove("hidden");
}
function showVideo() {
    document.getElementById("letter-section").classList.add("hidden");
    document.getElementById("song-section").classList.remove("hidden");
}

function goBackToLetter() {
    document.getElementById("song-section").classList.add("hidden");
    document.getElementById("letter-section").classList.remove("hidden");
}

function goHome() {
    document.getElementById("song-section").classList.add("hidden");
    document.getElementById("letter-section").classList.add("hidden");
    document.querySelector(".small-title").classList.remove("hidden");
    document.querySelector("h1").classList.remove("hidden");
    document.querySelector("h2").classList.remove("hidden");
    document.querySelector(".description").classList.remove("hidden");
    document.querySelector("button").classList.remove("hidden");
}
function createConfetti() {
    const colors = ["#e8a5b8", "#f6d6a8", "#d98ba5", "#ffffff"];

    for (let i = 0; i < 60; i++) {
        const confetti = document.createElement("div");

        confetti.classList.add("confetti");
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animationDelay = Math.random() * 2 + "s";

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 4000);
    }
}
function toggleMusic() {
    const music = document.getElementById("birthday-music");
    const button = document.getElementById("music-button");

    if (music.paused) {
        music.play();
        button.textContent = "♫ Pause Music";
    } else {
        music.pause();
        button.textContent = "♫ Play Music";
    }
}