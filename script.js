
// Countdown Timer

const newYear = new Date("January 1, 2027 00:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const difference = newYear - now;

    if (difference <= 0) {

        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";

        document.querySelector(".count-title").innerText =
            "HAPPY NEW YEAR 2027!";

        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").innerText = String(days).padStart(2, "0");
    document.getElementById("hours").innerText = String(hours).padStart(2, "0");
    document.getElementById("minutes").innerText = String(minutes).padStart(2, "0");
    document.getElementById("seconds").innerText = String(seconds).padStart(2, "0");
}

setInterval(updateCountdown, 1000);
updateCountdown();


// Live Digital Clock

function updateClock() {

    const now = new Date();

    document.getElementById("clock").innerText =
        now.toLocaleTimeString("en-IN", {
            hour12: true
        });

}

setInterval(updateClock, 1000);
updateClock();


// Personalized Wishes

function generateWish() {

    const name = document.getElementById("username").value.trim();

    if (name === "") {
        alert("Please enter your name!");
        return;
    }

    document.getElementById("wish").innerText =
        "✨ Happy New Year 2027, " + name +
        "! May your dreams come true! ❤️";

}


// Surprise Messages

function showSurprise() {

    const messages = [
        "🎁 May 2027 bring endless happiness!",
        "✨ Believe in yourself and achieve your dreams!",
        "❤️ A new year means 365 new opportunities!",
        "🌟 Let your dreams shine brighter in 2027!",
        "🎉 Make beautiful memories this year!"
    ];

    const random = Math.floor(Math.random() * messages.length);

    document.getElementById("surprise").innerText =
        messages[random];

}


// Fireworks Animation

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createFirework(x, y) {

    const colors = [
        "#ffd700",
        "#ff4d6d",
        "#00ffff",
        "#ff00ff",
        "#ffffff"
    ];

    const color = colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < 60; i++) {

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1;

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            alpha: 1,
            color: color,
            size: Math.random() * 3 + 1

        });

    }

}

function animateFireworks() {

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach((p, index) => {

        p.x += p.vx;
        p.y += p.vy;

        p.vy += 0.025;
        p.alpha -= 0.012;

        ctx.globalAlpha = Math.max(0, p.alpha);

        ctx.fillStyle = p.color;

        ctx.beginPath();

        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        ctx.fill();

        if (p.alpha <= 0) {
            particles.splice(index, 1);
        }

    });

    ctx.globalAlpha = 1;

    requestAnimationFrame(animateFireworks);

}

animateFireworks();


// Automatic Fireworks

setInterval(() => {

    createFirework(
        Math.random() * window.innerWidth,
        Math.random() * window.innerHeight * 0.6
    );

}, 2500);


// Celebrate Button

function celebrate() {

    for (let i = 0; i < 8; i++) {

        setTimeout(() => {

            createFirework(
                Math.random() * window.innerWidth,
                Math.random() * window.innerHeight * 0.6
            );

        }, i * 250);

    }

}


// Countdown completion celebration

let hasCelebrated = false;

setInterval(() => {

    if (new Date().getTime() >= newYear && !hasCelebrated) {

        hasCelebrated = true;

        celebrate();

        document.getElementById("wish").innerText =
            "🎉 HAPPY NEW YEAR 2027! 🎉";

    }

}, 1000);

