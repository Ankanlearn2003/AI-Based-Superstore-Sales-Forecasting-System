// --- BACKGROUND MUSIC ---
const bgMusic = document.getElementById("bgMusic");
if (bgMusic) {
  bgMusic.volume = 0.15;
  let isPlaying = false;
  const startAudio = () => {
    if (!isPlaying) {
      bgMusic.play().then(() => isPlaying = true).catch(() => {});
    }
  };
  ["click", "scroll", "touchstart"].forEach(evt => 
    document.addEventListener(evt, startAudio, { once: true })
  );
}

// --- CONSTELLATION BACKGROUND ---
const canvas = document.getElementById("live-bg");
const ctx = canvas?.getContext("2d");
if (ctx) {
  let w, h, particles = [];
  const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
  window.addEventListener("resize", resize); resize();

  class Particle {
    constructor() { this.init(); }
    init() {
      this.x = Math.random() * w; this.y = Math.random() * h;
      this.vx = (Math.random() - 0.5) * 0.4; this.vy = (Math.random() - 0.5) * 0.4;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > w || this.y < 0 || this.y > h) this.init();
    }
    draw() {
      ctx.fillStyle = "rgba(110, 168, 255, 0.25)";
      ctx.beginPath(); ctx.arc(this.x, this.y, 1.2, 0, Math.PI * 2); ctx.fill();
    }
  }

  for (let i = 0; i < 70; i++) particles.push(new Particle());

  const animate = () => {
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => { p.update(); p.draw(); });
    // Drawing subtle lines between close particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.strokeStyle = `rgba(110, 168, 255, ${0.1 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5; ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y); ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  };
  animate();
}

// --- FORM HANDLING ---
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const status = document.getElementById('formStatus');
    status.innerText = "Sending...";
    try {
      const res = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: { 'Accept': 'application/json' }
      });
      if (res.ok) { status.innerText = "Message sent successfully!"; contactForm.reset(); }
      else { status.innerText = "Error sending message."; }
    } catch { status.innerText = "Connection error."; }
  });
}