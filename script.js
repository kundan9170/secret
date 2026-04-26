const noBtn = document.getElementById('noBtn');

// --- "NO" BUTTON DODGE LOGIC ---
function dodgeClick() {
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;
    
    // Add a 20-pixel safety margin so it never touches the exact edges
    const safeMargin = 20; 
    
    // Calculate the maximum allowed X and Y coordinates
    const maxX = viewportWidth - btnWidth - safeMargin;
    const maxY = viewportHeight - btnHeight - safeMargin;
    
    // Generate a random number between the safeMargin and the Max coordinates
    const randomX = Math.max(safeMargin, Math.floor(Math.random() * maxX));
    const randomY = Math.max(safeMargin, Math.floor(Math.random() * maxY));
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

noBtn.addEventListener('mouseover', dodgeClick);
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    dodgeClick();
});

// --- HEARTS & FLOWERS LOGIC ---
const particleChars = ['🌸', '🌺', '🌹', '🌷', '💖', '✨', '💕', '💮', '💗'];

function createParticle() {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    particle.innerText = particleChars[Math.floor(Math.random() * particleChars.length)];
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.animationDuration = Math.random() * 4 + 4 + 's';
    particle.style.fontSize = Math.random() * 1.5 + 1 + 'rem';
    
    document.body.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 8000);
}

setInterval(createParticle, 150);