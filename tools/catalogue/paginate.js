// Pours each .flow into A4 pages, measuring real block heights.
(function () {
  const REF_HEAD = '<div class="ref-head"><span>Brand</span><span>Product</span><span>Pack</span><span>Per carton</span><span>Drained</span></div>';
  function newPage(label) {
    const s = document.createElement('section');
    s.className = 'page products';
    s.innerHTML = '<div class="body"></div><footer class="folio"><span></span><span class="n"></span></footer>';
    s.querySelector('.folio span').textContent = label;
    return s;
  }
  const fits = (body) => body.scrollHeight <= body.clientHeight + 0.5;

  document.querySelectorAll('.flow').forEach((flow) => {
    const label = flow.dataset.label;
    const isRef = flow.dataset.repeat === 'ref-head';
    const blocks = Array.from(flow.children);
    let page, body, currentRange = null;
    const open = () => {
      page = newPage(label);
      flow.parentNode.insertBefore(page, flow);
      body = page.querySelector('.body');
      if (isRef && blocks.length && blocks[0] !== null) body.insertAdjacentHTML('beforeend', REF_HEAD);
    };
    open();
    if (isRef) body.innerHTML = '';
    let lastHead = null;
    blocks.forEach((b, i) => {
      if (b.dataset.block === 'head') { lastHead = b; currentRange = b.dataset.range; }
      body.appendChild(b);
      if (isRef && i === 0) body.insertAdjacentHTML('beforeend', REF_HEAD);
      if (fits(body)) return;
      // does not fit: move to a fresh page
      body.removeChild(b);
      let carry = [];
      const prev = body.lastElementChild;
      if (b.dataset.block === 'row' && prev && prev.dataset.block === 'head') { body.removeChild(prev); carry.push(prev); }
      if (b.dataset.block === 'head') { /* heads always start the new page */ }
      open();
      if (b.dataset.block === 'row' && !carry.length && lastHead && !isRef) {
        const c = lastHead.cloneNode(true);
        c.removeAttribute('data-range');
        c.querySelector('h3').textContent = lastHead.dataset.title + ', continued';
        const p = c.querySelector('p'); if (p) p.remove();
        body.appendChild(c);
      }
      carry.forEach((c) => body.appendChild(c));
      body.appendChild(b);
    });
    flow.remove();
  });

  const pages = Array.from(document.querySelectorAll('.page'));
  document.querySelectorAll('[data-goto]').forEach((el) => {
    const t = el.dataset.goto;
    const target = document.querySelector(`[data-range="${t}"], [data-anchor="${t}"]`);
    const pg = target && target.closest('.page');
    el.textContent = pg ? pages.indexOf(pg) + 1 : '';
  });
  document.body.dataset.ready = '1';
})();
