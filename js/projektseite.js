import { projectList } from './projects.js';
import { fillBands } from './band.js';

const project = projectList.find((p) => p.name === document.body.dataset.project);

document.querySelector('.Header h1').textContent =
    `${project.header ?? project.name} `.repeat(15).trim();
document.querySelector('.imp').textContent = project.imp;
document.querySelector('.Text').textContent = project.text;

const grid = document.querySelector('.picGrid');
grid.innerHTML = Array.from({ length: project.picNum }, (_, i) =>
    `<img src="images/${project.name}-${i}.jpg" alt="${project.nameList}, Bild ${i + 1}" loading="lazy" decoding="async">`
).join('');

fillBands();

// Vergrösserung: Klick auf ein Bild zeigt es bildschirmfüllend,
// Klick (oder Escape) schliesst wieder.
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.innerHTML = '<img alt="">';
document.body.append(lightbox);
const big = lightbox.querySelector('img');

grid.addEventListener('click', (e) => {
    const img = e.target.closest('img');
    if (!img) return;
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    lightbox.classList.add('open');
});

const close = () => lightbox.classList.remove('open');
lightbox.addEventListener('click', close);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
