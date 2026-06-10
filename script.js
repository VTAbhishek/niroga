// Initialize AOS Animation
AOS.init({ once: true, offset: 50 });

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('bg-cream/95', 'backdrop-blur-md', 'shadow-md', 'py-2');
    navbar.classList.remove('py-4');
  } else {
    navbar.classList.remove('bg-cream/95', 'backdrop-blur-md', 'shadow-md', 'py-2');
    navbar.classList.add('py-4');
  }
});

// Mobile menu toggle
const btn = document.getElementById('mobile-menu-btn');
const closeBtn = document.getElementById('close-menu-btn');
const menu = document.getElementById('mobile-menu');
const links = document.querySelectorAll('.mobile-link');

function toggleMenu() {
  menu.classList.toggle('translate-x-full');
}
btn.addEventListener('click', toggleMenu);
closeBtn.addEventListener('click', toggleMenu);
links.forEach(link => link.addEventListener('click', toggleMenu));

// Typewriter effect
const text = "Oil treatments for a healthy life.";
let i = 0;
const speed = 100;
function typeWriter() {
  if (i < text.length) {
    document.getElementById("typewriter").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}
setTimeout(typeWriter, 1000);

// Floating leaves background effect
const leavesContainer = document.getElementById('leaves');
const emojis = ['🌿'];
for (let j = 0; j < 15; j++) {
  let leaf = document.createElement('div');
  leaf.innerText = emojis[Math.floor(Math.random() * emojis.length)];
  leaf.className = 'leaf-anim text-2xl md:text-4xl';
  leaf.style.left = Math.random() * 100 + 'vw';
  leaf.style.animationDuration = (Math.random() * 10 + 10) + 's';
  leaf.style.animationDelay = (Math.random() * 5) + 's';
  leavesContainer.appendChild(leaf);
}

// Footer Wave Animation
const canvas = document.getElementById('footer-wave-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let width, height;
  let time = 0;

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    width = canvas.offsetWidth;
    height = canvas.offsetHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
  }
  
  window.addEventListener('resize', resize);
  resize();

  class Wave {
    constructor(yOffsetRatio, amplitude, frequency, phaseSpeed, getColor) {
      this.yOffsetRatio = yOffsetRatio;
      this.amplitude = amplitude;
      this.frequency = frequency;
      this.phaseSpeed = phaseSpeed;
      this.getColor = getColor;
    }
    draw(ctx, width, height, time) {
      ctx.beginPath();
      ctx.moveTo(0, height);
      
      const yOffset = height * this.yOffsetRatio;
      
      for (let x = 0; x <= width; x += 5) {
        let y = yOffset + Math.sin(x * this.frequency + time * this.phaseSpeed) * this.amplitude;
        ctx.lineTo(x, y);
      }
      
      ctx.lineTo(width, height);
      ctx.closePath();
      
      ctx.fillStyle = this.getColor(ctx, width, height);
      ctx.fill();
    }
  }

  const waves = [
    new Wave(0.45, 25, 0.003, 1.0, (ctx, w, h) => {
      let grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, 'rgba(45, 80, 22, 0.5)'); // Primary Green
      grad.addColorStop(1, 'rgba(201, 168, 76, 0.5)'); // Secondary Gold
      return grad;
    }),
    new Wave(0.65, 20, 0.004, -1.2, (ctx, w, h) => {
      let grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, 'rgba(201, 168, 76, 0.7)'); // Gold
      grad.addColorStop(1, 'rgba(20, 100, 40, 0.6)'); // Vibrant Green
      return grad;
    }),
    new Wave(0.85, 15, 0.005, 1.5, () => '#1a3a0a') // Matches bg-dark footer
  ];

  const particles = Array.from({length: 15}, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    size: Math.random() * 2 + 1,
    speedX: (Math.random() - 0.5) * 1,
    speedY: -Math.random() * 1 - 0.5,
    opacity: Math.random()
  }));

  function animate() {
    ctx.clearRect(0, 0, width, height);
    
    // Draw Waves
    waves.forEach(wave => wave.draw(ctx, width, height, time));
    
    // Draw Magical Particles
    particles.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;
      
      if (p.y < 0) {
        p.y = height;
        p.x = Math.random() * width;
      }
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.abs(Math.sin(time * 2 + p.opacity * 10)) * 0.8})`;
      ctx.fill();
    });
    
    time += 0.02;
    requestAnimationFrame(animate);
  }

  animate();
}

// Hero Image Slider (0.7s transition, 4s interval)
const heroSlider = document.getElementById('hero-slider');
if (heroSlider) {
  const slides = heroSlider.querySelectorAll('img');
  let currentSlide = 0;
  
  setInterval(() => {
    // Fade out current slide
    slides[currentSlide].classList.remove('opacity-100');
    slides[currentSlide].classList.add('opacity-0');
    
    // Move to next slide
    currentSlide = (currentSlide + 1) % slides.length;
    
    // Fade in next slide
    slides[currentSlide].classList.remove('opacity-0');
    slides[currentSlide].classList.add('opacity-100');
  }, 4000); // 4 seconds between slides (includes 0.7s transition)
}

