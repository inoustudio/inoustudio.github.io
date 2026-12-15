{
  // filters (IN/OUT halves jump to index; category buttons filter)
  const rows = [...document.querySelectorAll('.rows li')];
  const btns = [...document.querySelectorAll('.flt button')];
  const filter = f => { btns.forEach(b => b.classList.toggle('on', b.dataset.f === f)); rows.forEach(r => r.hidden = f !== 'all' && r.dataset.c !== f); };
  btns.forEach(b => b.addEventListener('click', () => filter(b.dataset.f)));

  // hover preview following the cursor
  const peek = document.querySelector('.peek');
  if (peek && matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.rows a').forEach(a => {
      a.addEventListener('mouseenter', () => { peek.src = a.dataset.img; peek.classList.add('on'); });
      a.addEventListener('mouseleave', () => peek.classList.remove('on'));
    });
    addEventListener('mousemove', e => { peek.style.left = (e.clientX + 200) + 'px'; peek.style.top = e.clientY + 'px'; }, { passive: true });
  }

  // horizontal strip
  const strip = document.querySelector('.strip');
  if (strip) {
    const figs = [...strip.children], cn = document.querySelector('.cn b');
    let cur = 0;
    const go = k => { cur = Math.max(0, Math.min(figs.length - 1, k)); figs[cur].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); };
    document.querySelector('.pv').onclick = () => go(cur - 1);
    document.querySelector('.nv').onclick = () => go(cur + 1);
    addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1); });
    strip.addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && innerWidth > 800) { strip.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { cur = figs.indexOf(en.target); cn.textContent = cur + 1; } }), { root: strip, threshold: 0.6 });
    figs.forEach(f => io.observe(f));
    // lightbox
    const lb = document.createElement('div'); lb.className = 'lbx'; lb.hidden = true;
    lb.innerHTML = '<img alt=""><button aria-label="닫기">×</button>'; document.body.append(lb);
    strip.addEventListener('click', e => { if (e.target.tagName === 'IMG') { lb.querySelector('img').src = e.target.src; lb.hidden = false; } });
    lb.onclick = () => lb.hidden = true;
    addEventListener('keydown', e => { if (e.key === 'Escape') lb.hidden = true; });
  }
}
