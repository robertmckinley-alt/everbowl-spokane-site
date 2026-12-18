(() => {
  'use strict';
  const SPOKANE_ORDER_URL = 'https://order.incentivio.com/c/everbowl/locations/spokanewa/menu';
  function orderLink(className = '', label = 'Order online ↗') {
    const link = document.createElement('a');
    link.className = className;
    link.href = SPOKANE_ORDER_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = label;
    return link;
  }
  function connect() {
    document.querySelectorAll('.bv-order-status,.fs-status,.fs-reward-status>span:first-child,.mb-order-status').forEach(status => {
      status.replaceWith(orderLink(status.className));
    });
    document.querySelectorAll('.fs-footer-top>div:last-child>span').forEach(status => {
      if (/order/i.test(status.textContent)) status.replaceWith(orderLink());
    });
    document.querySelectorAll('a[href]').forEach(link => {
      const destination = new URL(link.href, location.href);
      if (destination.origin === location.origin && destination.hash === '#order') {
        link.href = SPOKANE_ORDER_URL;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
    });
    const nav = document.querySelector('#full-nav');
    if (nav && !nav.querySelector('[data-spokane-order]')) {
      const link = orderLink('', 'Order online');
      link.dataset.spokaneOrder = '';
      nav.append(link);
    }
    const note = document.querySelector('.bv-menu-note');
    if (note) {
      note.replaceChildren(document.createTextNode('Order from the Spokane menu for current selection, prices and availability. '), orderLink());
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', connect, { once: true });
  else connect();
})();
