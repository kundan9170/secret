const noBtn = document.getElementById('noBtn');

// Function to move the button to a random position
function dodgeClick() {
    // Get viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // Get button dimensions
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;
    
    // Calculate random X and Y coordinates within the viewport
    // We subtract the button dimensions so it doesn't go off-screen
    const randomX = Math.floor(Math.random() * (viewportWidth - btnWidth));
    const randomY = Math.floor(Math.random() * (viewportHeight - btnHeight));
    
    // Switch positioning to fixed so it maps to the viewport exactly
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

// Triggers on desktop hover
noBtn.addEventListener('mouseover', dodgeClick);

// Triggers on mobile tap
noBtn.addEventListener('click', (e) => {
    e.preventDefault(); // Prevents any default action
    dodgeClick();
});