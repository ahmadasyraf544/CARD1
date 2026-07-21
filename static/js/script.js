const envelopeContainer = document.querySelector("#envelopeContainer");
const yesButton = document.querySelector("#yesButton");
const maybeButton = document.querySelector("#maybeButton");
const resetButton = document.querySelector("#resetButton");
const responseMessage = document.querySelector("#responseMessage");

function openEnvelope() {
    envelopeContainer.classList.add("open");
}

function closeEnvelope() {
    envelopeContainer.classList.remove("open");
    responseMessage.textContent = "";
}

function createHeart() {
    const heart = document.createElement("span");

    heart.classList.add("floating-heart");
    heart.textContent = Math.random() > 0.5 ? "❤️" : "💕";

    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.fontSize = `${18 + Math.random() * 24}px`;
    heart.style.animationDuration = `${3 + Math.random() * 3}s`;

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6500);
}

function celebrate() {
    responseMessage.textContent = "You just made me very happy! ❤️";

    for (let number = 0; number < 30; number += 1) {
        setTimeout(createHeart, number * 100);
    }
}

envelopeContainer.addEventListener("click", openEnvelope);

envelopeContainer.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openEnvelope();
    }
});

yesButton.addEventListener("click", (event) => {
    event.stopPropagation();
    celebrate();
});

maybeButton.addEventListener("click", (event) => {
    event.stopPropagation();
    responseMessage.textContent = "No pressure—take your time 😊";
});

resetButton.addEventListener("click", closeEnvelope);
