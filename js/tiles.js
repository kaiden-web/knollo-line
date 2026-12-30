// 고민 타일: 누르면 바로 아래에 먹일 영양제의 특장점과 실제 후기를 펼친다.
// 조합 = 상품팀 라인업(261201_영양제 라인업 정리, lineup-data.js) · 특장점 = 상품 페이지 내용(care-data) · 후기 = 놀로 스토어 원문
(function () {
  const grid = document.getElementById('ct-grid');
  if (!grid || !window.BYREF) return;
  // 노령견·구강처럼 다른 페이지에서 쓸 때는 window.LINE 으로 칸·후기·세트를 바꿔 넣는다 (senior-data.js, oral-data.js)
  const L = window.LINE || {};
  const P = window.BYREF.products, ROWS = window.BYREF.rows || [];
  const CD = (() => { try { return JSON.parse(document.getElementById('care-data').textContent); } catch (e) { return { products: [] }; } })();
  const INFO = Object.fromEntries((CD.products || []).map(p => [p.key, p]));
  const BUY = window.KNOLLO_BUY || {};
  const url = k => /^https:\/\//.test(BUY[k] || '') ? BUY[k] : '';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const track = (n, d) => window.knolloTrack && window.knolloTrack(n, d);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STAR = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.6l1.9 4 4.4.5-3.3 3 .9 4.3L8 11.2l-3.9 2.2.9-4.3-3.3-3 4.4-.5z"/></svg>';
  // 놀로 스토어 후기 수·평점 (2026년 12월 10일 기준)
  const RANK = { byplaque: [690, '4.9'], multifit: [406, '4.9'], calmfit: [146, '4.8'], jointfit: [145, '4.9'], gifit: [95, '4.9'], breathfit: [83, '4.8'], energyfit: [66, '4.9'], cuttingfit: [59, '4.9'] };
  // 놀로 스토어 후기 원문
  const RV = {
    multifit: ['이것저것 사서 급여 하다가 이거 하나로 정착 했습니다.', '변**님'],
    energyfit: ['12살 노령견 위해 구매했어요! 기분 탓인지 이거 먹은 날에는 활력도 좋아지고 밤에도 잘 자는 것 같아요.', '코**님'],
    byplaque: ['구강, 장 유산균이 하나의 캡슐로 딱 되어 있어서 고민할 거 없이 바로 구매했습니다!!', '김**님'],
    jointfit: ['뒤쪽다리 둘다 수술해서 관리차원으로 열심히 복용하고 있습니다', '채**님'],
    calmfit: ['계속 먹이고 있어요. 사료에 떨어뜨려 주기에 좋아요', '김**님'],
    cuttingfit: ['병원에서도 체중관리가 필요해보인다 해서 급하게 이것저것 알아보다 구매했어요 사료에 뿌려줬는데 잘 먹네요', '밤**님'],
    gifit: ['장이 예민할 때 급여하기 좋아요. 기호성도 괜찮네요.', '젤**님'],
    breathfit: ['계속 써봐야 알겠지만 거부감 없이 잘 쓰고 있어요', '모**님']
  };
  Object.assign(RV, L.rv || {});
  const SETS = L.sets || [['setSlowAging', '슬로우 에이징 세트', ['multifit', 'energyfit']], ['setCalmMulti', '카밍핏 + 멀티핏 세트', ['calmfit', 'multifit']]];
  // 고민 9가지 (c = 라인업 표의 고민)
  // LINE.ages = { adult: [칸…], senior: [칸…] } 이면 나이 하나로 화면 전체를 바꾼다 (one-data.js)
  const AG = L.ages || null;
  let T = AG ? AG.adult : L.tiles || [
    { c: 'none', t: '골고루 기본' }, { c: 'joint', t: '관절' }, { c: 'gilong', t: '장 · 설사' },
    { c: 'skin', t: '피부 · 털' }, { c: 'oral', t: '입냄새' }, { c: 'calm', t: '불안 · 짖음' },
    { c: 'breath', t: '기침 · 기관지' }, { c: 'weight', t: '체중' }, { c: 'eye', t: '눈물 · 눈' }
  ];
  const rowOf = c => ROWS.find(r => r.c === c);
  const ks = (c, age) => { const r = rowOf(c); return r ? (r[age] || r.adult || []) : []; };
  const name = k => P[k].short || P[k].name;
  const grids = () => { grid.innerHTML = T.map(x => { const k0 = ks(x.c, st.age); return `
    <button type="button" class="ct" data-c="${x.c}" aria-pressed="false" aria-controls="pick" style="--t:${P[k0[0]].tint}">
      <span class="ct-img" aria-hidden="true">${k0.map(k => `<img src="./static/images/${P[k].img}.webp" alt="" loading="lazy">`).join('')}</span>
      <b>${x.t}</b>
      <span class="ct-p">${k0.map(name).join(' · ')}${k0.some(k => P[k].soon) ? ' <i>1월 출시</i>' : ''}</span>
    </button>`; }).join(''); };

  // 펼침 칸
  const sec = document.createElement('section');
  sec.className = 'sec tpick'; sec.id = 'pick'; sec.setAttribute('aria-labelledby', 'tp-h'); sec.setAttribute('data-track', 'tile-pick');
  document.getElementById('worries').after(sec);
  const st = { c: T[0].c, age: L.age || 'adult' };
  grids();

  const card = k => {
    const I = INFO[k] || {}, r = RANK[k], rv = (st.age === 'senior' && L.rvSenior && L.rvSenior[k]) || RV[k];
    return `<article class="tp-card" style="--t:${esc(P[k].tint)}">
      <div class="tp-ph"><img src="${esc(I.img || `./static/images/${P[k].img}.webp`)}" alt="${esc(P[k].name)}" loading="lazy"></div>
      <div>
        <p class="tp-role">${esc(I.role || P[k].role)}</p>
        <h3>${esc(P[k].name)}</h3>
        ${r ? `<p class="tp-rate">${STAR}${r[1]} <span>· 놀로 스토어 후기 ${r[0].toLocaleString('ko-KR')}개</span></p>` : ''}
        <p class="tp-one">${esc(I.one || P[k].one)}</p>
        ${I.desc ? `<p class="tp-desc">${esc(I.desc)}</p>` : ''}
        ${(I.points || []).length ? `<ul class="tp-pts">${I.points.slice(0, 2).map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
        ${(I.facts || []).length ? `<div class="tp-facts">${I.facts.map(t => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
        ${rv ? `<blockquote class="tp-rv"><p>“${esc(rv[0])}”</p><footer>${esc(name(k))} 후기 · ${esc(rv[1])} · 놀로 스토어</footer></blockquote>` : ''}
        <div class="tp-acts">${url(k) ? `<a class="buy" href="${esc(url(k))}" data-pos="tile-pick">${esc(name(k))} 구매하기</a>` : `<span class="tp-soon">${esc(P[k].soon ? P[k].soon.replace('출시', '출시 예정') : '준비 중')}</span>`}<a class="tp-more" href="#finder" data-k="${k}">${esc(L.more || '몸무게별 하루 양 보기')}</a></div>
      </div>
    </article>`;
  };

  function draw(focus) {
    const r = rowOf(st.c), list = ks(st.c, st.age), adult = ks(st.c, 'adult'), senior = ks(st.c, 'senior');
    const extra = senior.filter(k => !adult.includes(k));
    const set = SETS.find(([, , sk]) => sk.length === list.length && sk.every(k => list.includes(k)));
    const tile = T.find(x => x.c === st.c);
    let note = '';
    if (st.age === 'adult' && extra.length) note = `10살 이상이라면 <b>${extra.map(name).join(' · ')}</b>까지 함께 권해요.${AG ? ' <button type="button" class="tp-to" data-set-age="senior">10살 이상으로 보기</button>' : ''}`;
    if (st.age === 'senior' && r.note) note = `카밍핏은 ${esc(r.note)}이 돼요.`;
    if (r.tip) note = esc(r.tip);
    sec.innerHTML = `
      <div class="tp-head"><div><small>${AG ? (st.age === 'senior' ? '10살 이상 · ' : '10살 전 · ') : ''}${esc(tile.t)} 고민이라면</small><h2 id="tp-h">“${esc((st.age === 'senior' && r.qs) || r.q)}”</h2></div>
        ${L.age || AG ? '' : `<div class="tp-ages" role="group" aria-label="나이"><button type="button" data-age="adult" aria-pressed="${st.age === 'adult'}">3개월~10살</button><button type="button" data-age="senior" aria-pressed="${st.age === 'senior'}">10살 이상</button></div>`}</div>
      <div class="tp-list" style="--n:${Math.min(list.length, 2)}">${list.map(card).join('')}</div>
      ${note ? `<p class="tp-note">${note}</p>` : ''}
      ${set && url(set[0]) ? `<div class="tp-set"><span>${esc(L.setLead || '함께 먹일 둘을')} <b>${esc(set[1])}</b>로 한 번에 살 수 있어요.</span><a class="tp-more" href="${esc(url(set[0]))}">세트 보러 가기</a></div>` : ''}`;
    grid.querySelectorAll('.ct').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.c === st.c)));
    // 아래 고정 구매 바도 지금 고른 제품으로
    const kb = list.find(k => url(k)), sn = document.getElementById('s-name'), sb = document.getElementById('s-buy');
    if (kb && sn && sb) { sn.textContent = P[kb].name; sb.href = url(kb); }
    if (focus) sec.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
  grid.addEventListener('click', e => {
    const b = e.target.closest('.ct'); if (!b) return;
    st.c = b.dataset.c; draw(true);
    track('tile_pick', { concern: st.c });
    // 30초 체크의 고민 칸도 같이 채워 둔다
    const quiz = document.getElementById('quiz');
    const input = quiz && quiz.querySelector(((T.find(x => x.c === st.c) || {}).quiz) || `input[name="c"][value="${st.c}"]`);
    if (input) { input.checked = true; input.dispatchEvent(new Event('change', { bubbles: true })); }
  });
  sec.addEventListener('click', e => {
    const a = e.target.closest('[data-age]');
    if (a) { st.age = a.dataset.age; draw(false); const quiz = document.getElementById('quiz'); const i = quiz && quiz.querySelector(`input[name="a"][value="${st.age}"]`); if (i) { i.checked = true; i.dispatchEvent(new Event('change', { bubbles: true })); } }
  });
  draw(false);

  // ── 신제품 칸: 구매 링크가 생기면 저절로 구매 버튼과 새 제목으로 바뀐다 ──
  const nw = [...document.querySelectorAll('[data-nw-buy]')];
  nw.forEach(b => { const u = url(b.dataset.nwBuy); if (u) { b.href = u; b.hidden = false; } });
  const nh = document.querySelector('[data-nw-after]');
  if (nh && nw.length && nw.every(b => url(b.dataset.nwBuy))) nh.innerHTML = nh.dataset.nwAfter;
  // 신제품을 보는 동안은 다른 제품의 아래 고정 구매 바를 숨긴다
  const nsec = document.getElementById('new');
  if (nsec && 'IntersectionObserver' in window) new IntersectionObserver(es => document.body.classList.toggle('at-new', es[0].isIntersecting), { rootMargin: '-35% 0px -35% 0px' }).observe(nsec);
  document.querySelectorAll('[data-nw-c]').forEach(b => b.addEventListener('click', () => { const t = grid.querySelector(`.ct[data-c="${b.dataset.nwC}"]`); if (t) t.click(); }));

  // ── 나이 하나로 전체 바꾸기 ──
  if (AG) {
    const quiz = document.getElementById('quiz');
    const setAge = (age, fromQuiz) => {
      const same = st.age === age && document.body.dataset.age === age;
      if (!same) {
        st.age = age; T = AG[age]; document.body.dataset.age = age;
        if (!T.some(x => x.c === st.c)) st.c = T[0].c;
        grids(); draw(false);
        document.querySelectorAll('.age-sw [data-set-age], .hero [data-set-age]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setAge === age)));
        document.querySelectorAll('[data-age-text]').forEach(n => { n.textContent = n.dataset[age]; });
      }
      if (!quiz) return;
      // 10살 이상에게만 있는 고민은 숨기면서 답도 비운다
      let cleared = null;
      quiz.querySelectorAll('label[data-only="senior"]').forEach(l => { l.hidden = age !== 'senior'; const i = l.querySelector('input'); if (l.hidden && i.checked) { i.checked = false; cleared = i; } });
      const r = quiz.querySelector(`input[name="a"][value="${age}"]`);
      if (!fromQuiz && r && !r.checked) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
      else if (cleared) cleared.dispatchEvent(new Event('change', { bubbles: true }));
    };
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-set-age]'); if (!b) return;
      setAge(b.dataset.setAge); track('age_pick', { age: b.dataset.setAge });
      if (b.dataset.go) document.querySelector(b.dataset.go).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
    if (quiz) quiz.addEventListener('change', e => { if (e.target.name === 'a' && AG[e.target.value]) setAge(e.target.value, true); });
    // 노령견 광고·메시지용 주소: ?age=senior 또는 #senior
    // 고르기 전 기본은 10살 전. 이때는 30초 체크의 나이 답을 대신 채우지 않는다.
    const want = /[?&]age=senior/.test(location.search) || location.hash === '#senior';
    setAge(want ? 'senior' : 'adult', !want);
  }
})();
