const fs = require('fs');
const path = require('path');

// Read the HTML file
const htmlPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');

// Map of competition names to image paths
const imageMap = {
  'Jidnyasa': 'images/proofs/jidyanasa.jpeg',
  'COEP': 'images/proofs/coep.jpeg',
  'PBL Day': 'images/proofs/pbl-2ndprize.jpeg',
  'IIT Dharwad': 'images/proofs/iitdharwad.jpeg',
  'Globathon': 'images/proofs/globathon.jpeg'
};

// SVG placeholder pattern
const svgPlaceholder = `<svg class="w-16 h-16 text-ink/30" fill="none" stroke="currentColor"
                                                viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                                                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z">
                                                </path>
                                            </svg>`;

// Replace SVG with image for each competition
Object.entries(imageMap).forEach(([competitionName, imagePath]) => {
  const regex = new RegExp(
    `(${svgPlaceholder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})([\\s\\S]*?<h3[^>]*>${competitionName})`,
    'g'
  );
  
  const imageTag = `<img src="${imagePath}" alt="${competitionName} Award" class="w-full h-full object-cover">`;
  
  html = html.replace(regex, `${imageTag}$2`);
});

// Write back
fs.writeFileSync(htmlPath, html, 'utf8');
console.log('✅ Competition images updated successfully!');
