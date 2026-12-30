// 놀로 라인 v2: 히어로 글자 등장, 제품 띠, 라인업(스크롤하면 옆으로), 자세히 보기, 세트, 구역 등장, 아래 고정 구매 바
// 페이지마다 <script type="application/json" id="care-data"> 에 products / sets 를 넣는다.
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const BUY = window.KNOLLO_BUY || {};
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const track = (n, d) => window.knolloTrack && window.knolloTrack(n, d);
  const data = JSON.parse($('#care-data').textContent);
  const P = data.products, byKey = Object.fromEntries(P.map(p => [p.key, p]));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const arrow = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  const buyA = (key, label, pos, cls = 'buy') => `<a class="${cls}" href="${esc(BUY[key] || '#')}" data-buy-link="${esc(key)}" data-pos="${esc(pos)}">${esc(label)} ${cls === 'buy' ? arrow : ''}</a>`;

  // ── 히어로: 낱말이 아래에서 올라온다 ──
  const h1 = $('.hero h1[data-split]');
  if (h1) {
    let i = 0;
    h1.innerHTML = h1.innerHTML.split(/<br\s*\/?>/i).map(line =>
      line.trim().split(/\s+/).map(w => `<span class="w"><span style="--i:${i++}">${w}</span></span>`).join(' ')).join('<br>');
  }
  requestAnimationFrame(() => requestAnimationFrame(() => $('.hero') && $('.hero').classList.add('ready')));

  // ── 제품 띠 ──
  const belt = $('#belt-track');
  if (belt) {
    const item = (p, hidden) => `<button type="button" class="belt-item" data-open="${p.key}" style="--t:${p.tint}"${hidden ? ' aria-hidden="true" tabindex="-1"' : ''}><span class="plate"><img src="${p.img}" alt="" loading="eager"></span><b>${esc(p.name)}</b><small>${esc(p.role)}</small></button>`;
    // 화면보다 짧으면 반복해서 채운다 (끊김 없이 돌도록 같은 묶음을 두 번)
    let one = P.map(p => item(p, false)).join('');
    let rep = P.length < 7 ? P.map(p => item(p, true)).join('') : '';
    belt.innerHTML = one + rep + P.map(p => item(p, true)).join('') + rep;
    belt.style.setProperty('--belt-dur', Math.max(40, P.length * 9) + 's');
  }

  // ── 라인업 카드 ──
  const gt = $('#g-track');
  if (gt) {
    gt.innerHTML = P.map((p, i) => `
      <article class="card" style="--t:${p.tint}" aria-label="${esc(p.name)}">
        <span class="role">${esc(p.role)}</span>
        <div class="ph"><img src="${p.img}" alt="${esc(p.alt || p.name)}" loading="lazy"></div>
        <h3>${esc(p.name)}</h3>
        <p class="one">${esc(p.one)}</p>
        <div class="row-btn"><button type="button" class="info-btn" data-open="${p.key}">자세히</button>${buyA(p.buy, '구매하기', 'lineup')}</div>
      </article>`).join('');
    const c = $('.gallery-head .count'); if (c) c.textContent = `${P.length}가지`;
  }

  // 넓은 화면에서는 세로 스크롤을 가로 이동으로 바꾼다
  const gal = $('.gallery');
  if (gal && gt) {
    const vp = $('.g-viewport', gal), bar = $('.g-progress i', gal);
    const wide = matchMedia('(min-width: 900px)');
    let dist = 0;
    function measure() {
      const on = wide.matches && !reduce && !gal.hasAttribute("data-nopin");
      gal.classList.toggle('pin', on);
      if (!on) { gal.style.removeProperty('--pin-h'); gt.style.removeProperty('--x'); return; }
      const pad = parseFloat(getComputedStyle(vp).paddingLeft);
      dist = Math.max(0, gt.scrollWidth - (innerWidth - pad * 2));
      gal.style.setProperty('--pin-h', `calc(100svh + ${dist}px)`);
      onScroll();
    }
    function onScroll() {
      if (gal.classList.contains('pin')) {
        const r = gal.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
        gt.style.setProperty('--x', `${-p * dist}px`);
        bar && bar.style.setProperty('--p', p.toFixed(3));
      } else {
        const p = vp.scrollLeft / Math.max(1, vp.scrollWidth - vp.clientWidth);
        bar && bar.style.setProperty('--p', p.toFixed(3));
      }
    }
    addEventListener('scroll', onScroll, { passive: true });
    vp.addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', measure);
    addEventListener('load', measure);
    measure();
  }

  // ── 자세히 보기 ──
  const dlg = $('#detail');
  function open(key, from) {
    const p = byKey[key]; if (!p || !dlg) return;
    dlg.style.setProperty('--t', p.tint);
    const X = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>';
    const CHECK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg>';
    dlg.innerHTML = `
      <button class="d-close" type="button" aria-label="닫기">${X}</button>
      <div class="d-media"><img src="${p.img}" alt="${esc(p.alt || p.name)}"></div>
      <div class="d-text">
        <h3>${esc(p.name)}</h3>
        <p class="d-one">${esc(p.one)}</p>
        ${p.facts ? `<ul class="d-chips"><li class="role-chip">${esc(p.role)}</li>${p.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}
        <p class="d-desc">${esc(p.desc)}</p>
        ${p.points ? `<section class="d-sec"><h4>이런 점이 달라요</h4><ul class="d-check">${p.points.map(f => `<li>${CHECK}<span>${esc(f)}</span></li>`).join('')}</ul></section>` : ''}
        ${p.how ? `<section class="d-sec"><h4>이렇게 주세요</h4><ol class="d-steps">${p.how.map(f => `<li><span>${esc(f)}</span></li>`).join('')}</ol></section>` : ''}
        <p class="d-src">놀로 스토어 상품 페이지 안내를 옮겼어요. 가격과 혜택은 스토어에서 확인해 주세요.</p>
      </div>
      <div class="d-foot"><span>${esc(p.name)}</span>${buyA(p.buy, p.buyLabel || '구매하기', 'detail')}</div>`;
    $('.d-close', dlg).addEventListener('click', () => dlg.close());
    dlg.showModal();
    setSticky(p.stickyName || p.name, p.buy);
    track('detail_open', { product: key, from });
  }
  if (dlg) dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-open]');
    if (b) { e.preventDefault(); open(b.dataset.open, b.closest('[data-track]')?.dataset.track || ''); }
  });
  window.careOpen = open;

  // ── 세트 ──
  const sg = $('#set-grid');
  if (sg && data.sets) {
    sg.innerHTML = data.sets.map(s => `
      <article class="set">
        <div class="stack">${s.items.map(k => byKey[k] || (data.extra || {})[k]).filter(Boolean).map(p => `<span style="--t:${p.tint}"><img src="${p.img}" alt="" loading="lazy"></span>`).join('')}</div>
        ${s.tag ? `<span class="tag">${esc(s.tag)}</span>` : ''}
        <h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p>
        ${buyA(s.buy, '세트 보러 가기', 'sets', 'more')}
      </article>`).join('');
  }

  // ── 구역 안내 칩: 지금 보는 구역 표시 ──
  const jump = $('.jump');
  if (jump) {
    const links = $$('a', jump), secs = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      links.forEach(a => {
        const on = a.getAttribute('href') === '#' + en.target.id;
        a.classList.toggle('on', on);
        if (on) a.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
      });
    }), { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(s => io.observe(s));
  }

  // ── 숫자 올라가기 ──
  $$('[data-count]').forEach(el => {
    const to = +el.dataset.count, suf = el.dataset.suffix || '';
    if (reduce) { el.textContent = to.toLocaleString() + suf; return; }
    const io = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      const step = now => { const k = Math.min(1, (now - t0) / 1400), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * e).toLocaleString() + suf; if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
    io.observe(el);
  });

  // ── 아래 고정 구매 바 ──
  const sticky = $('#sticky'), sName = $('#s-name'), sBuy = $('#s-buy');
  function setSticky(name, key, option) {
    if (!sticky) return;
    sName.textContent = name; sBuy.dataset.buyLink = key; sBuy.href = BUY[key] || '#';
    if (option) sBuy.dataset.option = option; else delete sBuy.dataset.option;
  }
  window.careSticky = setSticky;
  if (sticky) {
    const first = data.sticky || P[0];
    setSticky(first.name, first.buy);
    const vis = new Map();
    const io = new IntersectionObserver(es => {
      es.forEach(en => vis.set(en.target, en.isIntersecting));
      const hide = [...vis.values()].some(Boolean);
      sticky.classList.toggle('on', !hide);
      sticky.setAttribute('aria-hidden', String(hide));
      sBuy.tabIndex = hide ? -1 : 0;
    });
    $$('.hero, #result, #final, .gallery').forEach(el => io.observe(el));
  }
})();
