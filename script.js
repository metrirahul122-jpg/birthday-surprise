const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

/* -----------------------------
   STARS
----------------------------- */
let stars = [];

for (let i = 0; i < 200; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5 + 0.3,
        speed: Math.random() * 0.3 + 0.1,
        alpha: Math.random()
    });
}

/* -----------------------------
   SHOOTING STARS
----------------------------- */
let shootingStars = [];

function createShootingStar() {
    shootingStars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height / 2,
        length: Math.random() * 80 + 50,
        speed: Math.random() * 8 + 6,
        angle: Math.PI / 4
    });
}

setInterval(createShootingStar, 3000);

/* -----------------------------
   DRAW STARS
----------------------------- */
function drawStars() {
    for (let i = 0; i < stars.length; i++) {
        let s = stars[i];

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.alpha})`;
        ctx.fill();

        s.y += s.speed;

        if (s.y > canvas.height) {
            s.y = 0;
            s.x = Math.random() * canvas.width;
        }

        s.alpha += (Math.random() - 0.5) * 0.05;
        if (s.alpha < 0.2) s.alpha = 0.2;
        if (s.alpha > 1) s.alpha = 1;
    }
}

/* -----------------------------
   SHOOTING STARS
----------------------------- */
function drawShootingStars() {
    for (let i = 0; i < shootingStars.length; i++) {
        let s = shootingStars[i];

        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(
            s.x - s.length * Math.cos(s.angle),
            s.y - s.length * Math.sin(s.angle)
        );

        ctx.strokeStyle = "rgba(255,255,255,0.8)";
        ctx.lineWidth = 2;
        ctx.stroke();

        s.x += s.speed;
        s.y += s.speed;

        if (s.x > canvas.width || s.y > canvas.height) {
            shootingStars.splice(i, 1);
            i--;
        }
    }
}

/* -----------------------------
   MAIN ANIMATION LOOP
----------------------------- */
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width
    );

    gradient.addColorStop(0, "#0f172a");
    gradient.addColorStop(1, "#020617");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    drawStars();
    drawShootingStars();

    requestAnimationFrame(animate);
}

animate();

/* -----------------------------
   RESIZE HANDLING
----------------------------- */
window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

/* -----------------------------
   GIFT CLICK - CINEMATIC EFFECT
----------------------------- */

const giftBox = document.getElementById("giftBox");
let heartInterval = null;

giftBox.addEventListener("click", () => {

    // 🎉 Confetti blast
    confetti({
        particleCount: 300,
        spread: 120,
        origin: { y: 0.6 }
    });

    // ❤️ heart burst (no spam interval issue)
    for (let i = 0; i < 25; i++) {
        setTimeout(createHeartExplosion, i * 60);
    }

    // 🎁 gift animation
    giftBox.style.transition = "0.6s ease";
    giftBox.style.transform = "scale(1.6) rotate(15deg)";
    giftBox.style.opacity = "0";

    // 🌫 smooth fade
    setTimeout(() => {
        document.body.style.transition = "1.2s ease";
        document.body.style.opacity = "0";
    }, 1200);

    // 🚀 redirect
    setTimeout(() => {
        window.location.href = "surprise.html";
    }, 2600);

});

/* -----------------------------
   HEART EXPLOSION EFFECT
----------------------------- */

function createHeartExplosion() {
    const heart = document.createElement("div");
    heart.innerHTML = "❤️";

    heart.style.position = "fixed";
    heart.style.left = window.innerWidth / 2 + "px";
    heart.style.top = window.innerHeight / 2 + "px";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    heart.style.opacity = 1;
    heart.style.zIndex = 999;
    heart.style.pointerEvents = "none";

    document.body.appendChild(heart);

    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 6 + 2;

    let x = 0;
    let y = 0;

    const anim = setInterval(() => {
        x += Math.cos(angle) * speed;
        y += Math.sin(angle) * speed + 1;

        heart.style.transform = `translate(${x}px, ${y}px)`;
        heart.style.opacity -= 0.02;

        if (heart.style.opacity <= 0) {
            clearInterval(anim);
            heart.remove();
        }
    }, 16);
}