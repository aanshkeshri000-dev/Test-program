document.addEventListener('DOMContentLoaded', () => {
    
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
        });
    });

    // Scroll Animation (Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.animate-on-scroll');
    hiddenElements.forEach(el => observer.observe(el));

    // Smooth Scrolling for Anchor Links (Polishing standard CSS behavior)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
// --- 3D Tilt Effect for Course Cards ---

const cards = document.querySelectorAll('.course-card');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        // Card ki position aur dimensions pata karein
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; // Mouse X position inside card
        const y = e.clientY - rect.top;  // Mouse Y position inside card
        
        // Center calculate karein
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        // Rotation values calculate karein (jitna dur center se, utna zyada tilt)
        const rotateX = ((y - centerY) / 10) * -1; // Up-Down tilt (inverse)
        const rotateY = (x - centerX) / 10;        // Left-Right tilt
        
        // Card par style apply karein
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });

    // Jab mouse card se bahar jaye, to wapas normal ho jaye
    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale(1)`;
    });
});
// --- 3D Particle Background Script ---
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray;

// Mouse position track karne ke liye
let mouse = {
    x: null,
    y: null,
    radius: (canvas.height / 80) * (canvas.width / 80)
};

window.addEventListener('mousemove', function(event) {
    mouse.x = event.x;
    mouse.y = event.y;
});

// Particle Class
class Particle {
    constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
    }
    // Draw particle
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = '#3b82f6'; // Blue Color
        ctx.fill();
    }
    // Check particle position
    update() {
        if (this.x > canvas.width || this.x < 0) {
            this.directionX = -this.directionX;
        }
        if (this.y > canvas.height || this.y < 0) {
            this.directionY = -this.directionY;
        }
        this.x += this.directionX;
        this.y += this.directionY;
        this.draw();
    }
}

// Create particle array
function init() {
    particlesArray = [];
    let numberOfParticles = (canvas.height * canvas.width) / 9000;
    for (let i = 0; i < numberOfParticles * 1.5; i++) {
        let size = (Math.random() * 2) + 1;
        let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
        let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
        let directionX = (Math.random() * 2) - 1;
        let directionY = (Math.random() * 2) - 1;
        let color = '#3b82f6';

        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
}

// Connect particles with lines (3D Mesh Effect)
function connect() {
    let opacityValue = 1;
    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
            let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x)) +
                ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
            if (distance < (canvas.width / 7) * (canvas.height / 7)) {
                opacityValue = 1 - (distance / 20000);
                ctx.strokeStyle = 'rgba(59, 130, 246,' + opacityValue + ')';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                ctx.stroke();
            }
        }
    }
}

// Animation Loop
function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, innerWidth, innerHeight);

    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
    }
    connect();
}

// Resize event
window.addEventListener('resize', function() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    init();
});

// Out of screen mouse check
window.addEventListener('mouseout', function() {
    mouse.x = undefined;
    mouse.y = undefined;
});

init();
animate();
// --- Counter Animation Logic ---
const counters = document.querySelectorAll('.counter');
const speed = 200; // Counter speed

const startCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 15);
            } else {
                counter.innerText = target + (target === 100 ? "%" : "+");
            }
        };
        updateCount();
    });
};

// Start counter only when section is visible
const statsSection = document.querySelector('.stats-section');
const statsObserver = new IntersectionObserver((entries) => {
    if(entries[0].isIntersecting) {
        startCounters();
        statsObserver.unobserve(statsSection);
    }
}, { threshold: 0.5 });

statsObserver.observe(statsSection);
// --- Certificate Verification Logic ---
function verifyStudent() {
    const roll = document.getElementById('rollNumber').value.toUpperCase();
    const resultDiv = document.getElementById('verifyResult');
    
    resultDiv.style.display = 'block';
    
    // Mock Database (In real world, this comes from a server)
    if(roll === "AANS-101") {
        resultDiv.innerHTML = `<div style="color: #22c55e;">✅ <strong>Verified!</strong><br>Name: Aman Kumar<br>Course: Web Development<br>Grade: A+</div>`;
        resultDiv.style.background = "rgba(34, 197, 94, 0.1)";
    } else {
        resultDiv.innerHTML = `<div style="color: #ef4444;">❌ No record found for this Roll Number.</div>`;
        resultDiv.style.background = "rgba(239, 68, 68, 0.1)";
    }
}

// --- Course Modal Logic ---
const modal = document.getElementById("courseModal");
const closeModal = document.querySelector(".close-modal");

// Jab kisi course card par click ho (You need to add onclick to HTML)
function openCourse(name, syllabus) {
    const modalBody = document.getElementById("modalBody");
    modalBody.innerHTML = `
        <h2 style="color:var(--primary-color)">${name}</h2>
        <hr style="margin:15px 0; border:0; border-top:1px solid #334155">
        <p style="margin-bottom:20px">Detailed Syllabus:</p>
        <ul style="list-style: disc; padding-left:20px; line-height:2">
            ${syllabus.map(s => `<li>${s}</li>`).join('')}
        </ul>
        <br>
        <button class="btn btn-primary full-width" onclick="location.href='#contact'">Enroll in ${name}</button>
    `;
    modal.style.display = "block";
}

closeModal.onclick = () => modal.style.display = "none";
window.onclick = (event) => { if (event.target == modal) modal.style.display = "none"; }