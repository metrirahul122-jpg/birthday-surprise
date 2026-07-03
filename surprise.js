
/* -----------------------------
   TYPING EFFECT
----------------------------- */

const typingText = document.getElementById("typingText");

const message =
"✨ Happy Birthday, Dost! ❤️\n\n" +
"Some people make life brighter just by being themselves, and you're one of them.\n\n" +
"May your day be filled with happiness, laughter, beautiful memories, and lots of smiles.\n\n" +
"Stay happy, stay blessed, and keep shining always. 🎂✨\n\n" +
"❤️ Wishing you a lifetime of happiness, success, good health, and countless beautiful memories.\n\n" +
"🎉✨ Happy Birthday Once Again, My Dear Dost! ❤️🎂";
let index = 0;

function typeWriter() {
    if (index < message.length) {

        typingText.innerHTML += message.charAt(index);
        index++;

        setTimeout(typeWriter, 70);
    }
}

typeWriter();

/* -----------------------------
   FLOATING HEARTS BACKGROUND
----------------------------- */

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 3) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

// continuous hearts
setInterval(createHeart, 400);

window.addEventListener("load", () => {
    const music = document.getElementById("bgMusic");

    music.volume = 0.5;

    music.play().catch(() => {
        console.log("Autoplay blocked");
    });
});

document.body.addEventListener("click", () => {
    const music = document.getElementById("bgMusic");
    music.play();
});