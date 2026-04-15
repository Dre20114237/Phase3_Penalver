let lastScrollY = window.scrollY;
let lastTime = performance.now();

let currentSwing = 0;

window.addEventListener("scroll", () => {
    const now = performance.now();
    const currentY = window.scrollY;

    // how fast user is scrolling
    const deltaY = currentY - lastScrollY;
    const deltaTime = now - lastTime;

    const speed = deltaY / deltaTime;

    // convert speed into rotation (swing intensity)
    let targetSwing = speed * 120;

    // clamp values so it doesn't go crazy
    targetSwing = Math.max(-12, Math.min(12, targetSwing));

    currentSwing = targetSwing;

    document.querySelectorAll(".rope-item").forEach((item, index) => {
        // slight delay difference per item for realism
        const offset = (index % 3) * 0.5;

        item.style.transform = `rotate(${currentSwing + offset}deg)`;
    });

    lastScrollY = currentY;
    lastTime = now;
});

setInterval(() => {
    currentSwing *= 0.9; // slow decay (natural settling)
}, 16);