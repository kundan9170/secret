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

// --- FLOATING HEARTS LOGIC ---
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    
    // Randomize position horizontally
    heart.style.left = Math.random() * 100 + 'vw';
    // Randomize speed 
    heart.style.animationDuration = Math.random() * 3 + 3 + 's';
    
    // Randomize size slightly
    const scale = Math.random() * 0.5 + 0.5;
    heart.style.transform = `scale(${scale}) rotate(-45deg)`;
    
    document.body.appendChild(heart);
    
    // Clean up heart after it leaves the screen to prevent lag
    setTimeout(() => {
        heart.remove();
    }, 6000);
}

// Generate a new heart every 300ms
setInterval(createHeart, 300);