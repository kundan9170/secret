const noBtn = document.getElementById('noBtn');

// --- "NO" BUTTON DODGE LOGIC ---
function dodgeClick() {
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;
    
    const randomX = Math.floor(Math.random() * (viewportWidth - btnWidth));
    const randomY = Math.floor(Math.random() * (viewportHeight - btnHeight));
    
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
// Array of romantic emojis
const particleChars = ['🌸', '🌺', '🌹', '🌷', '💖', '✨', '💕', '💮', '💗'];

function createParticle() {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    // Randomly select an emoji
    particle.innerText = particleChars[Math.floor(Math.random() * particleChars.length)];
    
    // Randomize position horizontally across the screen
    particle.style.left = Math.random() * 100 + 'vw';
    
    // Randomize speed (between 4 and 8 seconds to reach the top)
    particle.style.animationDuration = Math.random() * 4 + 4 + 's';
    
    // Randomize size slightly
    particle.style.fontSize = Math.random() * 1.5 + 1 + 'rem';
    
    document.body.appendChild(particle);
    
    // Clean up particle after it leaves the screen to prevent lag
    setTimeout(() => {
        particle.remove();
    }, 8000);
}

// Generate a new heart/flower every 150ms for a dense, beautiful effect
setInterval(createParticle, 150);