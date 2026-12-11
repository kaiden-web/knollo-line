// 고민별 맞춤 라인업: 고민을 고르고, 어덜트/시니어를 바꾸면 조합이 바로 바뀐다 (데이터: lineup-data.js)
(function () {
  const root = document.querySelector('section.match');
  if (!root || !window.BYREF) return;
  const { products: P, rows: R, lines: L } = window.BYREF;
  const BUY = window.KNOLLO_BUY || {};
  const track = (n, d) => window.knolloTrack && window.knolloTrack(n, d);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const img = k => `../static/images/${P[k].img}.webp`;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PLUS = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M3 8h10"/></svg>';
  const ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  let age = 'adult', cur = 'none';

  const list = root.querySelector('#m-list'), out = root.querySelector('#m-result');
  const items = r => r.pick ? r.pick.map(p => p[0]) : r[age];
  const adds = r => !r.pick && r.senior.length > r.adult.length ? r.senior.filter(k => !r.adult.includes(k)) : [];

  // 고민 목록: 라인별로 묶고, 각 고민 옆에 지금 나이의 조합을 작은 사진으로
  function paintList() {
    list.innerHTML = ['anti', 'focus', 'gut'].map(line => `
      <div class="m-group m-${line}">
        <div class="m-ghead"><b>${esc(L[line].name)}</b><span>${esc(L[line].desc)}</span></div>
        ${R.filter(r => r.line === line).map(r => `
          <button type="button" class="m-tile" data-c="${r.c}" aria-pressed="${r.c === cur}">
            <span class="m-q">${esc(r.q)}</span>
            <span class="m-tag">${esc(r.tag)}</span>
            <span class="m-mini" aria-hidden="true">${items(r).map(k => `<i style="--t:${P[k].tint}"><img src="${img(k)}" alt=""></i>`).join('')}</span>
          </button>`).join('')}
      </div>`).join('');
  }

  function card(k, opt) {
    const p = P[k];
    const buy = BUY[k] ? `<a class="m-buy" href="${esc(BUY[k])}" data-buy-link="${k}" data-pos="match">구매하기 ${ARROW}</a>`
                       : `<span class="m-soon-btn">${esc(p.soon || '준비 중')}</span>`;
    return `<article class="m-item${opt.added ? ' added' : ''}" style="--t:${p.tint}">
      <div class="m-plate"><img src="${img(k)}" alt="${esc(p.name)}"></div>
      ${opt.label ? `<span class="m-flag">${esc(opt.label)}</span>` : opt.added ? '<span class="m-flag sr">시니어에 더해요</span>' : ''}
      <h4>${esc(p.name)}</h4>
      <p>${esc(p.one)}</p>
      ${buy}
    </article>`;
  }

  function paintResult(swap) {
    const r = R.find(x => x.c === cur);
    const ks = items(r), add = adds(r);
    let body;
    if (r.pick) {
      body = r.pick.map(([k, lab]) => card(k, { label: lab })).join('<span class="m-join or">또는</span>');
    } else {
      body = ks.map(k => card(k, { added: age === 'senior' && add.includes(k) })).join(`<span class="m-join">${PLUS}</span>`);
    }
    const same = !r.pick && r.adult.join() === r.senior.join();
    const hint = r.pick ? '입냄새가 먼저 신경 쓰이면 바이플라그, 변 상태가 먼저면 프로바이오핏을 골라 주세요.'
      : age === 'adult' && add.length ? `10살이 넘으면 ${add.map(k => P[k].name).join('·')}을 더해요.`
      : same ? '어덜트와 시니어 모두 같은 구성이에요.' : '';
    const sentence = r.pick ? '둘 중 하나를 골라 매일' : ks.length > 1 ? `${ks.map(k => P[k].short || P[k].name).join(' + ')}` : `${P[ks[0]].short || P[ks[0]].name} 하나로`;
    out.innerHTML = `
      <div class="m-rhead">
        <h3>${esc(sentence)}</h3>
        <p class="m-rq"><b>${r.pick || same ? '어덜트·시니어' : age === 'adult' ? '어덜트' : '시니어'}</b> · “${esc(r.q)}”</p>
      </div>
      <div class="m-items" data-n="${r.pick ? 2 : ks.length}">${body}</div>
      ${r.note ? `<p class="m-note">${esc(r.note)}</p>` : ''}
      ${hint ? `<p class="m-hint">${esc(hint)}</p>` : ''}
      <a class="m-go" href="#finder" data-quiz-preset="a:${age},c:${r.c}" data-pos="match">몸무게 넣고 하루 양까지 보기 ${ARROW}</a>`;
    if (swap) { out.classList.remove('swap'); void out.offsetWidth; out.classList.add('swap'); }
    // 아래 고정 구매 바도 지금 보고 있는 조합의 첫 제품(살 수 있는 것)으로 맞춘다
    const buyable = ks.find(k => BUY[k]);
    if (buyable && window.careSticky) window.careSticky(P[buyable].name, buyable);
  }

  function setAge(a, from) {
    if (a === age) return;
    age = a;
    root.querySelectorAll('button[data-age]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.age === age)));
    root.dataset.age = age;
    paintList(); paintResult(true);
    track('match_age', { age, from });
  }

  root.addEventListener('click', e => {
    const a = e.target.closest('button[data-age]');
    if (a) { setAge(a.dataset.age, 'toggle'); return; }
    const g = e.target.closest('.m-go');
    if (g) {
      // 맞춤 찾기에 나이·고민을 미리 골라 두고, 몸무게만 넣게 한다
      const quiz = document.getElementById('quiz');
      if (quiz) {
        g.dataset.quizPreset.split(',').forEach(pair => { const [k, v] = pair.split(':'); const i = quiz.querySelector(`input[name="${k}"][value="${v}"]`); if (i) i.checked = true; });
        quiz.dispatchEvent(new Event('change', { bubbles: true }));
        setTimeout(() => { const kg = document.getElementById('kg'); kg && kg.focus({ preventScroll: true }); }, 500);
      }
      track('match_to_finder', { concern: cur, age });
      return;
    }
    const t = e.target.closest('.m-tile');
    if (t) {
      cur = t.dataset.c;
      list.querySelectorAll('.m-tile').forEach(x => x.setAttribute('aria-pressed', String(x === t)));
      paintResult(true);
      track('match_pick', { concern: cur, age });
      if (matchMedia('(max-width: 899px)').matches) out.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  });

  // 전체 조합 표 (엑셀 표와 같은 모양)
  const name = ks => ks.map(k => esc(P[k].short || P[k].name)).join(' <em>+</em> ');
  root.querySelector('#m-table').innerHTML = `
    <div class="mt-row mt-head" role="row"><span role="columnheader">어떤 고민인가요?</span><span role="columnheader">어덜트 <small>3개월~10살</small></span><span role="columnheader">시니어 <small>10살 이상</small></span></div>
    ${['anti', 'focus', 'gut'].map(line => `<div class="mt-line m-${line}" role="row"><span role="cell">${esc(L[line].name)}</span></div>` +
      R.filter(r => r.line === line).map(r => {
        const both = r.pick ? r.pick.map(([k, lab]) => `${esc(P[k].short || P[k].name)} <small>${esc(lab)}</small>`).join(' · ') : null;
        const same = r.pick || r.adult.join() === r.senior.join();
        return `<div class="mt-row m-${line}" role="row"><span role="cell"><b>${esc(r.q)}</b><small>${esc(r.tag)}</small></span>${
          same ? `<span role="cell" class="span2">${both || name(r.adult)}${r.note ? ` <small>${esc(r.note)}</small>` : ''}</span>`
               : `<span role="cell">${name(r.adult)}</span><span role="cell">${name(r.senior)}</span>`}</div>`;
      }).join('')).join('')}`;

  paintList(); paintResult(false);

  // 아직 링크가 없는 신제품 버튼(맞춤 찾기 결과 포함)은 출시 안내만
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-buy-link]');
    if (!a || BUY[a.dataset.buyLink]) return;
    if (P[a.dataset.buyLink] && P[a.dataset.buyLink].soon) { e.preventDefault(); alert(`${P[a.dataset.buyLink].name}은 ${P[a.dataset.buyLink].soon} 예정이에요. 출시되면 바로 살 수 있어요.`); }
  });
})();
