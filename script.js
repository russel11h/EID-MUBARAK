const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
let messages = [];

function createFirework(x, y) {
    for (let i = 0; i < 80; i++) {
        particles.push({
            x: x,
            y: y,
            speedX: (Math.random() - 0.5) * 8,
            speedY: (Math.random() - 0.5) * 8,
            size: Math.random() * 3 + 1,
            life: 100
        });
    }
}

function createMessage() {
    messages.push({
        x: Math.random() * canvas.width,
        y: canvas.height,
        text: "✨ Eid Mubarak ✨",
        speed: Math.random() * 1 + 0.5,
        life: 200
    });
}

function animate() {
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.life--;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "gold";
        ctx.fill();

        if (p.life <= 0) {
            particles.splice(i, 1);
        }
    });

    ctx.font = "20px Arial";
    ctx.fillStyle = "white";
    messages.forEach((m, i) => {
        m.y -= m.speed;
        m.life--;

        ctx.fillText(m.text, m.x, m.y);

        if (m.life <= 0) {
            messages.splice(i, 1);
        }
    });

    requestAnimationFrame(animate);
}

animate();


function showSurprise() {

    for (let i = 0; i < 10; i++) {
        createFirework(
            Math.random() * canvas.width,
            Math.random() * canvas.height / 2
        );
    }

    for (let i = 0; i < 15; i++) {
        setTimeout(createMessage, i * 200);
    }

    let surpriseText = document.createElement("div");
    //surpriseText.innerText = "🌙✨ Eid Mubarak from Md. Rasel Hossain ✨🌙";
    surpriseText.style.position = "absolute";
    surpriseText.style.top = "10%";
    surpriseText.style.left = "50%";
    surpriseText.style.transform = "translateX(-50%)";
    surpriseText.style.fontSize = "30px";
    surpriseText.style.color = "gold";
    surpriseText.style.animation = "fadeIn 2s ease";

    document.body.appendChild(surpriseText);
}

window.addEventListener("click", (e) => {
    createFirework(e.clientX, e.clientY);
});