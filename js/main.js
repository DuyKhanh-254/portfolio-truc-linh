(() => {
  const root = document.documentElement;
  root.classList.add('js');
  if (/[?&]static\b/.test(location.search)) root.classList.add('static');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* menu di động */
  const toggle = document.querySelector('.hdr__toggle');
  const nav = document.getElementById('nav');
  if (toggle && nav) {
    const set = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => set(!nav.classList.contains('is-open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  }

  /* hiện dần khi cuộn */
  const items = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window) || reduce || root.classList.contains('static')) {
    items.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach((el) => io.observe(el));
  }

  /* tải PDF khi gần tới (tránh tải cả 6 file cùng lúc) */
  const boxes = document.querySelectorAll('[data-pdf]');
  const load = (box) => {
    if (box.dataset.loaded) return;
    box.dataset.loaded = '1';
    const src = box.dataset.pdf;
    const obj = document.createElement('object');
    obj.type = 'application/pdf';
    obj.data = src + '#toolbar=1&navpanes=0&view=FitH';
    obj.setAttribute('aria-label', box.dataset.title || 'Báo cáo PDF');
    obj.innerHTML = '<div class="viewer__fb"><p>Trình duyệt không hiển thị được PDF ngay trên trang.</p><p><a class="btn" href="' + src + '" target="_blank" rel="noopener">Mở bản PDF</a></p></div>';
    box.appendChild(obj);
    const ph = box.querySelector('.viewer__ph');
    if (ph) ph.remove();
  };
  if ('IntersectionObserver' in window) {
    const pio = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { load(en.target); pio.unobserve(en.target); } });
    }, { rootMargin: '700px 0px' });
    boxes.forEach((b) => pio.observe(b));
  } else {
    boxes.forEach(load);
  }
})();
