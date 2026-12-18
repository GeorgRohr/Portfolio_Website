// Füllt ein Band mit dem wiederholten Wort: unten als Umriss, darüber
// dieselbe Zeile ausgefüllt (wird per CSS ein- und ausgeblendet).
export function fillBands(root = document) {
    root.querySelectorAll('.band[data-word]').forEach((band) => {
        const text = `${band.dataset.word} `.repeat(Number(band.dataset.repeat) || 20).trim();
        const outline = document.createElement('span');
        const fill = document.createElement('span');
        outline.className = 'o';
        fill.className = 'f';
        fill.setAttribute('aria-hidden', 'true');
        outline.textContent = fill.textContent = text;
        band.replaceChildren(outline, fill);
    });
}
