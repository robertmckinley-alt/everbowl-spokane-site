(() => {
  'use strict';
  function render() {
    const data = window.EVERBOWL_SPOKANE_MENU;
    if (!data || document.getElementById('more-everbowl')) return;
    const anchor = document.getElementById('sips') || document.getElementById('toast');
    if (!anchor) return;
    const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const normalize = value => String(value).toLowerCase().split('$')[0].replace(/\bwith\b/g, '').replace(/\bpb\b/g, 'peanut butter').replace(/[^a-z0-9]/g, '');
    const photoFor = item => item.image;
    const visibleCategories = data.categories;
    const existing = [...document.querySelectorAll('[data-source-item-id]')];
    const coverage = {sourceCount:0, representedByExisting:[], addedIds:[], missingIds:[], unexpectedIds:[], pricePolicy:'Spokane source base and size prices; add-ons and tax may apply.'};
    const money = value => '$' + Number(value).toFixed(2);
    const priceLabel = item => item.sizes.length ? item.sizes.map(size => esc(size.name) + ' ' + money(size.price)).join(' · ') : money(item.price);
    const groups = [];
    for (const cat of visibleCategories) {
      const missing = [];
      for (const item of cat.items) {
        coverage.sourceCount++;
        const target = item.id;
        const el = existing.find(node => node.dataset.sourceItemId === target);
        if (el) {
          const host = el.closest('[data-menu-item],.fs-whatever-item,[data-preset],.cups li,.toasts li,.prices li,.drinks li') || el;
          host.dataset.sourceItemId = item.id;
          host.dataset.sourceItemName = item.name;
          coverage.representedByExisting.push({id:item.id,sourceName:item.name,renderedName:el.dataset.sourceItemName});
        } else missing.push(item);
      }
      if (missing.length) groups.push({...cat,items:missing});
    }
    const card = item => {
      coverage.addedIds.push(item.id);
      const image = photoFor(item);
      return `<article class="bv-product${image ? ' bv-has-photo' : ' bv-type-card'}" data-source-item-id="${esc(item.id)}" data-source-item-name="${esc(item.name)}">${image ? `<div class="bv-product-photo"><img src="${esc(image)}" alt="${esc(item.name)}" loading="lazy" decoding="async"></div>` : ''}<div class="bv-product-copy"><h4>${esc(item.name)}</h4><p class="bv-item-prices">${priceLabel(item)}</p>${item.description ? `<p>${esc(item.description)}</p>` : ''}</div></article>`;
    };
    const headings = {
      'melts': ['HOT OFF THE GRIDDLE.', 'Melts', 'Egg or chicken. Melted cheese. Toasted artisan rustic bread.'],
      'greek-yogurt-bowl': ['A FRESH START.', 'Greek Yogurt Bowl', 'High protein Greek yogurt with fruit, granola and peanut butter.'],
      'everfuel': ['THE NEW GOOD STUFF.', 'What’s New: everFuel', 'Four ways to mix things up with Greek yogurt, protein and nutella.'],
      'whatever-smoothies': ['BLEND IT YOUR WAY.', 'Whatever Smoothies', 'Your bases. Your fruit. Your favorite combination.'],
      'toast': ['ANOTHER SLICE OF GOOD.', 'More Toast', 'A little something for the toast lovers.'],
      'grab-n-go': ['GOOD TO GO.', "Grab N’ Go", 'The current Spokane fridge lineup.'],
      'merchandise': ['TAKE THE GOOD VIBES.', 'Merchandise', 'A few Everbowl favorites for your everyday.'],
      'take-me-homes': ['SAVE SOME FOR LATER.', 'Take Me Homes', 'Your favorite bases, ready for the freezer. Plus the Vanilla Everwich.']
    };
    const section = document.createElement('section');
    section.id = 'more-everbowl'; section.className = 'bv-section';
    section.setAttribute('aria-labelledby', 'bv-heading');
    section.innerHTML = `<div class="bv-wrap"><header class="bv-opening"><div><p class="bv-eyebrow">MORE FROM EVERBOWL</p><h2 id="bv-heading">A WHOLE LOT<br>MORE GOOD.</h2></div><div class="bv-opening-copy"><p>Hot melts. Protein favorites. Grab-and-go sips. Pints for later. Explore more of the Spokane menu.</p><span class="bv-order-status">Order online</span></div></header><p class="bv-reference">Spokane online menu base prices, checked December 18, 2026. Add-ons, tax and availability may vary; confirm your total when ordering.</p><nav class="bv-filters" aria-label="Explore more menu categories"><button type="button" data-bv-filter="all" aria-pressed="true" aria-controls="bv-groups">Everything <span>${coverage.addedIds.length || groups.reduce((n,g)=>n+g.items.length,0)}</span></button>${groups.map(group => `<button type="button" data-bv-filter="${esc(group.id)}" aria-pressed="false" aria-controls="bv-groups">${esc((headings[group.id] || [null,group.name])[1])} <span>${group.items.length}</span></button>`).join('')}</nav><div class="bv-groups" id="bv-groups">${groups.map(group => {const copy = headings[group.id] || [group.name,group.name,''];return `<section id="${esc(group.id)}" class="bv-category bv-category-${esc(group.id)}" data-bv-category="${esc(group.id)}" aria-labelledby="bv-title-${esc(group.id)}"><header class="bv-category-heading"><div><p class="bv-eyebrow">${esc(copy[0])}</p><h3 id="bv-title-${esc(group.id)}">${esc(copy[1])}</h3></div><p>${esc(copy[2])}</p></header><div class="bv-products">${group.items.map(card).join('')}</div></section>`;}).join('')}</div><p class="bv-menu-note">Order from the Spokane menu for current selection, prices and availability. <a href="${esc(data.sourceUrl)}" target="_blank" rel="noopener noreferrer">Order online <span aria-hidden="true">↗</span></a></p><p class="bv-filter-status" role="status" aria-live="polite"></p></div>`;
    anchor.insertAdjacentElement('afterend', section);
    const buttons = [...section.querySelectorAll('[data-bv-filter]')];
    const cats = [...section.querySelectorAll('[data-bv-category]')];
    for (const button of buttons) button.addEventListener('click', () => {
      const id = button.dataset.bvFilter;
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      cats.forEach(cat => {cat.hidden = id !== 'all' && cat.dataset.bvCategory !== id;});
      section.querySelector('.bv-filter-status').textContent = id === 'all' ? 'Showing all additional menu categories.' : `Showing ${button.textContent.trim()}.`;
    });
    document.querySelectorAll('.fs-category-nav a').forEach(link => link.addEventListener('click', () => { if (cats.some(cat => '#' + cat.id === new URL(link.href).hash)) { cats.forEach(cat => {cat.hidden=false;}); buttons.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.bvFilter === 'all'))); } }));
    const all = visibleCategories.flatMap(cat => cat.items);
    const present = new Set([...document.querySelectorAll('[data-source-item-id]')].map(node => node.dataset.sourceItemId));
    coverage.missingIds = all.filter(item => !present.has(item.id)).map(item => item.id);
    coverage.addedCategories = groups.map(group => ({id:group.id,name:group.name,count:group.items.length}));
    coverage.unexpectedIds = [...present].filter(id => !all.some(item => item.id === id));
    window.EverbowlSpokaneCoverage = coverage;
    window.everbowlSpokaneReady = true;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render, {once:true});
  else render();
})();
