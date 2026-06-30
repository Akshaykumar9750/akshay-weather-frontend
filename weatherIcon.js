// Function jo call hote hi dynamic SVG render karke dega
function getDustStormSVG() {
    return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" class="dust-icon">
            <path class="wind-1" d="M15 35 Q 35 25, 55 35 T 85 35 A 4 4 0 1 0 85 27" />
            <path class="wind-2" d="M10 52 Q 30 42, 50 52 T 80 52 A 3.5 3.5 0 1 0 80 45" />
            <path class="wind-3" d="M20 70 H 70 A 4 4 0 1 0 70 62" />
            <circle class="particle" cx="25" cy="42" r="1.5" style="animation-delay: 0.2s;" />
            <circle class="particle" cx="45" cy="28" r="2" style="animation-delay: 0.7s;" />
            <circle class="particle" cx="60" cy="58" r="1.5" style="animation-delay: 0.4s;" />
        </svg>
    `;
}