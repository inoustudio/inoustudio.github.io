{
  const hd = document.querySelector('.hd'), home = document.body.classList.contains('home');
  const onScroll = () => hd.classList.toggle('solid', !home || scrollY > innerHeight * 0.8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const btn = document.querySelector('.mbtn'), menu = document.getElementById('menu');
  btn.addEventListener('click', () => {
    const open = menu.hidden; menu.hidden = !open;
    btn.setAttribute('aria-expanded', open); btn.textContent = open ? '닫기' : '메뉴';
    document.body.classList.toggle('menu-open', open); document.body.style.overflow = open ? 'hidden' : '';
  });

  const s = document.querySelector('.scn-s');
  if (s) {
    const step = () => s.querySelector('.scn-i').offsetWidth + 14;
    document.querySelector('.scn .pv').onclick = () => s.scrollBy({ left: -step(), behavior: 'smooth' });
    document.querySelector('.scn .nv').onclick = () => s.scrollBy({ left: step(), behavior: 'smooth' });
  }

  const tabs = [...document.querySelectorAll('.tabs button')];
  const filt = f => { tabs.forEach(t => t.classList.toggle('on', t.dataset.f === f)); document.querySelectorAll('.wk-i').forEach(el => el.hidden = f !== 'all' && el.dataset.c !== f); };
  tabs.forEach(b => b.addEventListener('click', () => filt(b.dataset.f)));
  if (tabs.length && location.hash) { const f = location.hash.slice(1); if (tabs.some(t => t.dataset.f === f)) filt(f); }

  const pics = [...document.querySelectorAll('.pj-g img')];
  if (pics.length) {
    const lb = document.createElement('div'); lb.className = 'lb'; lb.hidden = true;
    lb.innerHTML = '<img alt=""><button class="x" aria-label="닫기">×</button><button class="l" aria-label="이전">‹</button><button class="r" aria-label="다음">›</button>';
    document.body.append(lb);
    const big = lb.querySelector('img'); let i = 0;
    const show = k => { i = (k + pics.length) % pics.length; big.src = pics[i].src; };
    const close = () => { lb.hidden = true; document.body.style.overflow = ''; };
    pics.forEach((im, k) => im.addEventListener('click', () => { show(k); lb.hidden = false; document.body.style.overflow = 'hidden'; }));
    lb.querySelector('.x').onclick = close;
    lb.querySelector('.l').onclick = e => { e.stopPropagation(); show(i - 1); };
    lb.querySelector('.r').onclick = e => { e.stopPropagation(); show(i + 1); };
    lb.onclick = e => { if (e.target === lb) close(); };
    addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
  }
}
