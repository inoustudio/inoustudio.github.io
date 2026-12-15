{
  const hd = document.querySelector('.hd');
  const home = document.body.classList.contains('home');
  const onScroll = () => hd.classList.toggle('solid', !home || scrollY > innerHeight * 0.85);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // hero slideshow
  const slides = [...document.querySelectorAll('.slide')];
  if (slides.length) {
    const p = document.querySelector('.hero-p'), n = document.querySelector('.hero-n b');
    let i = 0;
    const set = k => {
      slides[i].classList.remove('on'); i = k % slides.length; slides[i].classList.add('on');
      const s = slides[i].dataset; p.href = s.url; p.querySelector('small').textContent = s.cat; p.querySelector('b').textContent = s.title;
      n.textContent = String(i + 1).padStart(2, '0');
    };
    set(0);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => set(i + 1), 5200);
  }

  // filters
  const tabs = document.querySelectorAll('.tabs button');
  tabs.forEach(b => b.addEventListener('click', () => {
    tabs.forEach(t => t.classList.toggle('on', t === b));
    document.querySelectorAll('.wk-i').forEach(el => el.hidden = b.dataset.f !== 'all' && el.dataset.c !== b.dataset.f);
  }));

  // portrait pairs
  const pics = [...document.querySelectorAll('.pj-g img')];
  const mark = () => {
    pics.forEach(im => im.classList.toggle('pt', im.naturalHeight > im.naturalWidth));
    // a lone portrait (no portrait neighbour) goes full width
    pics.forEach((im, k) => {
      if (!im.classList.contains('pt')) return;
      const prev = pics[k - 1], next = pics[k + 1];
      if (!(prev && prev.classList.contains('pt')) && !(next && next.classList.contains('pt'))) im.classList.remove('pt');
    });
  };
  pics.forEach(im => im.complete ? 0 : im.addEventListener('load', mark));
  mark();

  // reveal
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.sel-i,.svc-g article,.wk-i,.pj-g img,.intro,.pr-t article').forEach(el => { el.classList.add('rv'); io.observe(el); });

  // lightbox
  if (pics.length) {
    const lb = document.createElement('div'); lb.className = 'lb'; lb.hidden = true;
    lb.innerHTML = '<img alt=""><button class="x" aria-label="닫기">×</button><button class="l" aria-label="이전">‹</button><button class="r" aria-label="다음">›</button><div class="n"></div>';
    document.body.append(lb);
    const big = lb.querySelector('img'), num = lb.querySelector('.n'); let i = 0;
    const show = k => { i = (k + pics.length) % pics.length; big.src = pics[i].src; num.textContent = (i + 1) + ' / ' + pics.length; };
    const close = () => { lb.hidden = true; document.body.style.overflow = ''; };
    pics.forEach((im, k) => im.addEventListener('click', () => { show(k); lb.hidden = false; document.body.style.overflow = 'hidden'; }));
    lb.querySelector('.x').onclick = close;
    lb.querySelector('.l').onclick = e => { e.stopPropagation(); show(i - 1); };
    lb.querySelector('.r').onclick = e => { e.stopPropagation(); show(i + 1); };
    lb.onclick = e => { if (e.target === lb) close(); };
    addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
  }
}
