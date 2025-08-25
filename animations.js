const petalContainer = document.getElementById('petal-container');
const rippleContainer = document.getElementById('ripple-container');

const petalPaths = [
    "M2 0 C10 5, 10 15, 2 20 C-6 15, -6 5, 2 0",
    "M0 0 C5 10, 15 10, 20 0 L10 5 Z",
    "M0 10 C5 5, 15 5, 20 10 C15 18, 5, 18, 0 10"
];
const petalColors = ['#D95B1E', '#A6261A', '#F2A413'];

function createPetal() {
    if (!petalContainer) return;

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    const path = document.createElementNS(svgNS, "path");

    svg.setAttribute('class', 'petal');
    svg.setAttribute('viewBox', '-5 -5 30 30');

    const randomPath = petalPaths[Math.floor(Math.random() * petalPaths.length)];
    path.setAttribute('d', randomPath);

    const randomColor = petalColors[Math.floor(Math.random() * petalColors.length)];
    path.setAttribute('fill', randomColor);
    path.style.filter = `drop-shadow(0 0 2px rgba(0,0,0,0.5))`;

    svg.appendChild(path);

    const startX = Math.random() * 100;
    const duration = Math.random() * 10 + 8; // 8 to 18 seconds
    const delay = Math.random() * 7;
    const sway = `${(Math.random() - 0.5) * 30}vw`;

    svg.style.left = `${startX}vw`;
    svg.style.animationDuration = `${duration}s`;
    svg.style.animationDelay = `${delay}s`;
    svg.style.setProperty('--sway', sway);
    
    petalContainer.appendChild(svg);

    setTimeout(() => {
        svg.remove();
    }, (duration + delay) * 1000);
}


export function initPetalFall() {
    if (!petalContainer) return;
    setInterval(createPetal, 350);
}

export function createRipple(x, y) {
    if (!rippleContainer) return;
    
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    rippleContainer.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 750);
}
