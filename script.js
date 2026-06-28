// --- JAVASCRIPT FIREWORKS ENGINE ---
const canvas = document.getElementById('fireworksCanvas');
const ctx = canvas.getContext('2d');
let fireworks = [];
let particles = [];

// Setup Canvas Size
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Firework Class (The rocket)
class Firework {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height;
        this.sx = Math.random() * 4 - 2; // slight horizontal shift
        this.sy = Math.random() * -5 - 7; // upward velocity
        this.size = 3;
        // Deep purple and bright gold/orange colors
        const colors = ['#9d66ff', '#854ee3', '#ffb74d', '#ff9800'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.x += this.sx;
        this.y += this.sy;
        this.sy += 0.1; // gravity
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Particle Class (The explosion)
class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.sx = Math.random() * 6 - 3;
        this.sy = Math.random() * 6 - 3;
        this.gravity = 0.1;
        this.friction = 0.96; // slows down over time
        this.size = Math.random() * 3 + 1;
        this.color = color;
        this.alpha = 1; // opacity (fades)
        this.decay = Math.random() * 0.015 + 0.015; // fade speed
    }

    update() {
        this.sx *= this.friction;
        this.sy *= this.friction;
        this.sy += this.gravity;
        this.x += this.sx;
        this.y += this.sy;
        this.alpha -= this.decay;
    }

    draw() {
        ctx.save(); // Save current state
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore(); // Restore state (reset alpha for next draw)
    }
}

// Main Animation Loop
function animateFireworks() {
    if (canvas.classList.contains('hidden')) return; // Stop if hidden

    // Draw fading trail background
    ctx.fillStyle = 'rgba(11, 7, 19, 0.15)'; // match body background color
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Update and draw fireworks
    fireworks.forEach((firework, i) => {
        firework.update();
        firework.draw();
        if (firework.sy >= 0) { // Explode at peak
            for (let j = 0; j < 60; j++) { // Num particles
                particles.push(new Particle(firework.x, firework.y, firework.color));
            }
            fireworks.splice(i, 1); // Remove firework
        }
    });

    // Update and draw particles
    particles.forEach((particle, i) => {
        particle.update();
        particle.draw();
        if (particle.alpha <= 0) {
            particles.splice(i, 1);
        }
    });

    // Launch new fireworks randomly (fast)
    if (Math.random() < 0.1) { 
        fireworks.push(new Firework());
    }

    requestAnimationFrame(animateFireworks);
}


// --- MAIN APP LOGIC (Password & Gift) ---
function checkPassword() {
    const input = document.getElementById("passwordInput").value.trim().toLowerCase();
    const errorElement = document.getElementById("errorMessage");
    const loginScreen = document.getElementById("loginScreen");
    const mainContent = document.getElementById("mainContent");
    const balloonContainer = document.getElementById("balloonContainer");

    if (input === "purple") {
        errorElement.textContent = "";
        
        loginScreen.style.opacity = "0";
        loginScreen.style.transform = "scale(0.8) translateY(-50px)";
        
        setTimeout(() => {
            loginScreen.classList.add("hidden");
            mainContent.classList.remove("hidden");
            balloonContainer.classList.remove("hidden");
            canvas.classList.remove("hidden"); // Show fireworks canvas

            // Start animations
            animateFireworks();
            startBalloons();
        }, 500);

    } else if (input === "") {
        errorElement.textContent = "Please enter an answer.";
    } else {
        errorElement.textContent = "Incorrect answer. Access denied.";
    }
}

// Interactive Gift Opening
function openGift() {
    const giftBox = document.getElementById("giftBox");
    const giftHint = document.getElementById("giftHint");
    const surpriseMessage = document.getElementById("surpriseMessage");

    if (!giftBox.classList.contains("opened")) {
        giftBox.classList.add("opened");
        giftHint.classList.add("hidden");
        
        setTimeout(() => {
            surpriseMessage.classList.remove("hidden");
            // Add extra particles directly at the gift box location
            const boxRect = giftBox.getBoundingClientRect();
            for (let j = 0; j < 150; j++) { 
                particles.push(new Particle(boxRect.left + 60, boxRect.top + 60, '#ffb74d'));
            }
        }, 300);
    }
}

// --- BALLOON GENERATOR ---
function startBalloons() {
    const container = document.getElementById("balloonContainer");
    const colors = ['#9d66ff', '#854ee3', '#ffb74d', '#ff9800', '#c2a3ff'];
    
    // Create balloons continuously
    setInterval(() => {
        const balloon = document.createElement('div');
        balloon.classList.add('balloon');
        
        // Random style and animation parameters
        balloon.style.left = Math.random() * 90 + 'vw'; // Stay within horizontal view
        balloon.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        balloon.style.animationDuration = (Math.random() * 6 + 6) + 's'; // Varied float speed
        
        container.appendChild(balloon);
        
        // Cleanup once it floats away
        setTimeout(() => { balloon.remove(); }, 12000); 
    }, 1500); // Create a new balloon every 1.5 seconds
}

// Bind Enter Key
document.getElementById("passwordInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") { checkPassword(); }
});