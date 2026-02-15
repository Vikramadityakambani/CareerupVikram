// Theme Toggler Logic
const themeToggleBtn = document.createElement('button');
themeToggleBtn.className = 'theme-toggle';
themeToggleBtn.innerHTML = '<i data-lucide="sun"></i>';
themeToggleBtn.setAttribute('aria-label', 'Toggle Theme');

// Sound Toggler Logic
const soundToggleBtn = document.createElement('button');
soundToggleBtn.className = 'theme-toggle';
soundToggleBtn.innerHTML = '<i data-lucide="volume-2"></i>';
soundToggleBtn.setAttribute('aria-label', 'Toggle Sound');

let soundEnabled = localStorage.getItem('sound-enabled') !== 'false';

// Insert the toggle button into the navbar actions
document.addEventListener('DOMContentLoaded', () => {
    const navActions = document.querySelector('.nav-actions');
    if (navActions) {
        // Color Picker Logic
        const colorPicker = document.createElement('div');
        colorPicker.className = 'color-picker';

        const colors = ['purple', 'green', 'red'];

        colors.forEach(color => {
            const btn = document.createElement('div');
            btn.className = 'color-btn';
            btn.setAttribute('data-color-val', color);

            // Set background color for the button
            if (color === 'purple') btn.style.backgroundColor = '#9333ea';
            if (color === 'green') btn.style.backgroundColor = '#10b981';
            if (color === 'red') btn.style.backgroundColor = '#ef4444';

            btn.addEventListener('click', () => {
                document.documentElement.setAttribute('data-color', color);
                localStorage.setItem('color-theme', color);

                // Update active state
                document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });

            colorPicker.appendChild(btn);
        });

        // Insert controls before the login button
        const firstChild = navActions.firstChild;
        navActions.insertBefore(colorPicker, firstChild);
        navActions.insertBefore(themeToggleBtn, firstChild);
        navActions.insertBefore(soundToggleBtn, firstChild);

        lucide.createIcons();
    }

    // Check for saved user preference
    const savedColor = localStorage.getItem('color-theme');
    if (savedColor) {
        document.documentElement.setAttribute('data-color', savedColor);
        // Set active class
        setTimeout(() => {
            const activeBtn = document.querySelector(`.color-btn[data-color-val="${savedColor}"]`);
            if (activeBtn) activeBtn.classList.add('active');
        }, 100);
    } else {
        // Default to green if no preference
        document.documentElement.setAttribute('data-color', 'green');
    }

    // Check for saved user preference, if any, on load of the website
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        document.documentElement.setAttribute('data-theme', currentTheme);
        updateIcon(currentTheme);
    }

    updateSoundIcon();
});

themeToggleBtn.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'light') {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        updateIcon('dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        updateIcon('light');
    }
});

function updateIcon(theme) {
    if (theme === 'light') {
        themeToggleBtn.innerHTML = '<i data-lucide="moon"></i>';
    } else {
        themeToggleBtn.innerHTML = '<i data-lucide="sun"></i>';
    }
    lucide.createIcons();
}

soundToggleBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    localStorage.setItem('sound-enabled', soundEnabled);
    updateSoundIcon();
});

function updateSoundIcon() {
    if (soundEnabled) {
        soundToggleBtn.innerHTML = '<i data-lucide="volume-2"></i>';
    } else {
        soundToggleBtn.innerHTML = '<i data-lucide="volume-x"></i>';
    }
    lucide.createIcons();
}

// Mobile Menu Toggle (Existing functionality if present, or generic placeholder)
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Skeleton Loader Utility
function getSkeletonCard() {
    return `
        <div class="card job-card" style="pointer-events: none;">
            <div class="job-info">
                <div class="skeleton skeleton-avatar"></div>
                <div style="flex: 1;">
                    <div class="skeleton skeleton-title"></div>
                    <div class="skeleton skeleton-text" style="width: 40%"></div>
                    <div class="job-tags">
                        <div class="skeleton" style="width: 50px; height: 24px; border-radius: 20px;"></div>
                        <div class="skeleton" style="width: 50px; height: 24px; border-radius: 20px;"></div>
                    </div>
                </div>
            </div>
            <div style="text-align: right;">
                <div class="skeleton skeleton-text" style="width: 80px; margin-left: auto;"></div>
                <div class="skeleton" style="width: 100px; height: 35px; border-radius: var(--radius); margin-top: 10px;"></div>
            </div>
        </div>
    `;
}

// Click Sound Effect Logic
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playClickSound() {
    if (!soundEnabled) return;

    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(500, audioCtx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(50, audioCtx.currentTime + 0.04);

    gainNode.gain.setValueAtTime(0.04, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.04);
}

// Global click event listener
document.addEventListener('mousedown', () => {
    playClickSound();
});

// Custom Cursor Logic
const dot = document.createElement('div');
const outline = document.createElement('div');
dot.className = 'cursor-dot';
outline.className = 'cursor-outline';
document.body.appendChild(dot);
document.body.appendChild(outline);

let mouseX = 0;
let mouseY = 0;
let outlineX = 0;
let outlineY = 0;

window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Dot follows instantly
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
});

function animateOutline() {
    // Smooth trailing effect
    const easing = 0.15;
    outlineX += (mouseX - outlineX) * easing;
    outlineY += (mouseY - outlineY) * easing;

    outline.style.left = `${outlineX}px`;
    outline.style.top = `${outlineY}px`;

    requestAnimationFrame(animateOutline);
}
animateOutline();

// Hover effects
const interactiveElements = 'a, button, .color-btn, .theme-toggle';
document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveElements)) {
        outline.style.width = '70px';
        outline.style.height = '70px';
        outline.style.backgroundColor = 'rgba(16, 185, 129, 0.1)';
        outline.style.borderColor = 'var(--primary)';
    }
});

document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveElements)) {
        outline.style.width = '40px';
        outline.style.height = '40px';
        outline.style.backgroundColor = 'transparent';
    }
});

