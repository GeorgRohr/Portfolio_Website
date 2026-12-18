import { projectList } from './projects.js';
import { fillBands } from './band.js';

const body = document.body;

fillBands();

// Bilderraster und Liste werden einmal aufgebaut und danach nur noch
// über CSS-Zustände ein- und ausgeblendet (kein Neuladen der Bilder).
document.querySelector('.js-grid').innerHTML = projectList
    .flatMap((p) => Array.from({ length: p.picNum }, (_, i) => {
        const img = `<img src="images/${p.name}-${i}.jpg" alt="${p.nameList}" loading="lazy" decoding="async">`;
        return p.listEintrag ? `<a href="${p.name}.html">${img}</a>` : `<div>${img}</div>`;
    }))
    .join('');

document.querySelector('.js-list').innerHTML = projectList
    .filter((p) => p.listEintrag)
    .map((p) => `<a class="entry" href="${p.name}.html">
            <span>${p.nameList}</span><span>${p.type}</span><span>${p.year}</span>
        </a>`)
    .join('');

// Bilder / Liste: Klick öffnet den Bereich, nochmaliger Klick schliesst ihn.
// Klicks auf Links (Projekte) navigieren normal.
for (const name of ['picture', 'list']) {
    const panel = document.querySelector(`[data-panel="${name}"]`);
    panel.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const opening = body.dataset.state !== name;
        body.dataset.state = opening ? name : '';
        if (opening) panel.querySelector('.content').scrollTop = 0;
    });
}

document.querySelector('[data-panel="about"]').addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    body.dataset.about = body.dataset.about === 'open' ? '' : 'open';
});
