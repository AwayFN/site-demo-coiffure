/* Le nuancier du salon : on touche une teinte, on la voit en grand. */
(function () {
  const Demo = window.Demo;
  const el = Demo.el;
  let teinte = 0;
  Demo.rendus.push((c) => {
    const items = c.nuancier.filter((t) => t.nom && t.photo);
    teinte = Math.min(teinte, Math.max(0, items.length - 1));
    const boutons = document.querySelector('[data-teintes]');
    const grande = document.querySelector('[data-grande]');
    const texte = document.querySelector('[data-teinte-texte]');
    const montrer = (i) => {
      teinte = i;
      [...boutons.children].forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
      [...grande.children].forEach((img, k) => img.classList.toggle('actif', k === i));
      texte.textContent = items[i] ? items[i].texte : '';
    };
    boutons.replaceChildren(...items.map((t, i) => el('button', {
      type: 'button', 'aria-pressed': String(i === teinte), onclick: () => montrer(i)
    }, el('img', { src: t.photo, alt: '', loading: 'lazy' }), el('span', {}, t.nom))));
    grande.replaceChildren(...items.map((t) => el('img', { src: t.photo, alt: 'Cheveux ' + t.nom.toLowerCase(), loading: 'lazy' })));
    montrer(teinte);
  });
})();
