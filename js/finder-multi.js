// 30초 체크 (고민 여러 개): 상품팀 라인업(261201_영양제 라인업 정리) 조합을 합쳐 보여 주고,
// 스토어 세트(슬로우 에이징 · 카밍핏+멀티핏)로 살 수 있으면 세트/하나씩 중에 고르게 한다.
// 급여량 문구는 supp.js와 같은 상품 페이지 기준.
(function () {
  const $ = s => document.querySelector(s);
  const quiz = $('#quiz'); if (!quiz || !window.BYREF) return;
  const BP = window.BYREF.products, ROWS = window.BYREF.rows;
  const BUY = window.KNOLLO_BUY || {};
  const url = k => /^https:\/\//.test(BUY[k] || '') ? BUY[k] : '';
  const track = (n, d) => window.knolloTrack && window.knolloTrack(n, d);
  const fmt = w => (Math.round(w * 10) / 10) + 'kg';
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const MAX = 3, L = window.LINE || {};
  const josa = (w, a, b) => { const c = w.charCodeAt(w.length - 1) - 0xAC00; return w + (c >= 0 && c < 11172 && c % 28 ? a : b); };
  const dose = {
    multifit: w => w < 5 ? '하루 1포 이내' : w <= 10 ? '하루 1포' : '하루 1~2포',
    energyfit: w => w <= 4 ? '아침·저녁 6~8방울씩' : w <= 8 ? '아침·저녁 8~12방울씩' : w <= 15 ? '아침·저녁 12~15방울씩' : '아침·저녁 18~20방울씩',
    jointfit: w => w <= 8 ? '처음 3~6주는 하루 2캡슐(아침·저녁 1캡슐씩), 그다음은 하루 1캡슐' : w < 20 ? '하루 2캡슐(아침·저녁 1캡슐씩)' : '하루 2캡슐에서 10kg마다 1캡슐씩 늘려서',
    calmfit: w => w < 9 ? '아침·저녁 7~10방울씩' : w < 15 ? '아침·저녁 12~15방울씩' : '아침·저녁 18~20방울씩',
    gifit: w => w <= 10 ? '증상이 있을 땐 하루 2캡슐(아침·저녁), 괜찮아지면 하루 1캡슐' : w < 20 ? '하루 2캡슐(아침·저녁 1캡슐씩)' : '하루 2캡슐에서 10kg마다 1캡슐씩 늘려서'
  };

  const WHY = {
    multifit: w => ['오메가3·핵산·항산화 성분을 한 포에 담은 종합영양제예요.', `${fmt(w)}이라면 ${dose.multifit(w)}를 사료에 뿌리거나 물·펫밀크에 타 주세요. 처음이라면 1/3포부터 천천히.`],
    energyfit: w => ['노령견 항산화에 집중한 액상 영양제예요. 소나무껍질·밀크씨슬·헤마토코쿠스 추출물을 담았어요.', `${fmt(w)}이라면 ${dose.energyfit(w)} 주세요. 하루 한 번만 준다면 오전에.`],
    omegafit: w => ['생선 대신 바다 미세조류에서 얻은 오메가3 오일이에요. 비린내 걱정 없이 사료 위에 펌프로 뿌려요.', w <= 12 ? `${fmt(w)}이라면 하루 ${w < 4 ? '2~3' : w <= 8 ? '3~4' : '4~5'}펌프예요.` : '12kg 이상 아이의 양은 출시 때 상품 페이지에서 알려 드려요.'],
    jointfit: w => ['관절 구조를 만드는 난각막 추출분말, 유지하는 DL-메치오닌, 관절 속 만성 염증 완화를 돕는 복합버섯 추출분말을 담은 캡슐이에요.', `${fmt(w)}이라면 ${dose.jointfit(w)} 주세요.`],
    byplaque: () => ['특허받은 구강 유산균과 장 유산균을 함께 담은 캡슐이에요. 몸무게와 상관없이 하루 한 알이에요.', '캡슐째 주거나 쪼개서 사료에 뿌려 주세요. 치약과는 2~3시간 간격을 두세요.'],
    breathfit: () => ['입 안에 칙 뿌려 주는 기관지 영양제예요. 그린프로폴리스·도라지·감초 추출물을 담았어요.', '몸무게와 상관없이 한 번에 4~6펌프, 하루 3~5번 뿌려 주세요.'],
    calmfit: w => ['L-테아닌·L-트립토판·포스파티딜세린을 담은 액상 안정 영양제예요.', `${fmt(w)}이라면 ${dose.calmfit(w)} 주세요. 미용·여행 같은 날엔 2~3시간 전에.`],
    cuttingfit: w => { const d = w <= 8 ? '식사 때 1포 (하루 2포)' : w <= 15 ? '식사 때 1.5포 (하루 3포)' : w <= 25 ? '식사 때 2포 (하루 4포)' : null;
      return ['지금 먹는 사료에 섞어 주는 체중 관리 영양제예요. 사료를 바꾸지 않아도 돼요.', d ? `${fmt(w)}이라면 ${d}가 권장량이에요. 처음엔 절반부터.` : '25kg 이상 아이의 양은 상품 페이지 안내를 확인해 주세요.']; },
    gifit: w => ['사카로마이세스 보울라디 효모균 캡슐이에요. 급할 때 꺼내 쓰는 상비용이에요.', `${fmt(w)}이라면 ${dose.gifit(w)} 주세요. 심한 구토나 고열이 함께 있다면 먼저 병원에 가 주세요.`],
    probiofit: w => ['열처리 유산균 사균체를 1ml에 400억 이상 담은 액상 유산균이에요. 냉장고 없이 실온에 둬요.', w <= 12 ? `${fmt(w)}이라면 하루 ${w < 4 ? 10 : w <= 8 ? 15 : 20}방울을 사료 위에 떨어뜨려 주세요.` : '12kg 이상 아이의 양은 출시 때 상품 페이지에서 알려 드려요.']
  };
  Object.assign(WHY, L.why || {});
  const SETS = [
    { key: 'setSlowAging', name: '슬로우 에이징 세트', items: ['multifit', 'energyfit'], senior: true },
    { key: 'setCalmMulti', name: '카밍핏 + 멀티핏 세트', items: ['calmfit', 'multifit'] }
  ];
  const img = k => `./static/images/${BP[k].img}.webp`;
  const name = k => BP[k].name;
  let st = { on: {}, extra: [], mode: 'set' }, lastSig = '';

  // ── 진행 표시 · 휴대폰 '결과 보기' · 몸무게 ──
  const sets = [...quiz.querySelectorAll('fieldset')];
  const go = document.createElement('button');
  go.type = 'button'; go.className = 'quiz-go'; go.hidden = true;
  go.innerHTML = '추천 결과 보기 <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M4 9l4 4 4-4"/></svg>';
  go.addEventListener('click', () => $('#result').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }));
  quiz.appendChild(go);
  if ($('#re-total')) $('#re-total').textContent = sets.length;
  function progress() {
    let n = 0;
    sets.forEach(f => { const d = !!f.querySelector('input:checked') || (f.querySelector('input[type=number]')?.value > 0); f.classList.toggle('done', d); if (d) n++; });
    if ($('#re-count')) $('#re-count').textContent = n;
    go.hidden = n < sets.length;
  }
  const stack = $('#re-stack');
  if (stack) { try { const d = JSON.parse($('#care-data').textContent); stack.innerHTML = d.products.slice(0, 4).map(p => `<span style="--t:${p.tint}"><img src="${p.img}" alt=""></span>`).join(''); } catch (e) {} }
  const kg = $('#kg');
  const setKg = v => { kg.value = Math.min(80, Math.max(0.5, Math.round(v * 10) / 10)); kg.dispatchEvent(new Event('input', { bubbles: true })); };
  document.querySelectorAll('.kg-step').forEach(b => b.addEventListener('click', () => setKg((parseFloat(kg.value) || 5) + parseFloat(b.dataset.step))));
  document.querySelectorAll('.kg-quick button').forEach(b => b.addEventListener('click', () => setKg(parseFloat(b.dataset.kg))));

  // ── 조합 계산 ──
  function combo(a, cs) {
    const list = [], covers = {}, add = (k, c, on) => { if (!list.find(x => x.k === k)) list.push({ k, on }); if (c) (covers[k] = covers[k] || []).push(c); };
    cs.forEach(c => {
      const r = ROWS.find(x => x.c === c); if (!r) return;
      const q = ((a === 'senior' && r.qs) || r.q).replace(/[.。]$/, '');
      if (r.pick) { add(r.pick[0][0], q, true); add(r.pick[1][0], '장을 더 챙기고 싶다면', false); return; }
      (r[a] || r.adult || []).forEach(k => add(k, q, true));
    });
    list.forEach(x => { const own = list.filter(y => y.k === x.k); if (own.some(y => y.on)) x.on = true; });
    return { list, covers };
  }

  function render() {
    progress();
    const fd = new FormData(quiz), a = fd.get('a'), cs = fd.getAll('c'), w = parseFloat(fd.get('w'));
    const card = $('#result-card');
    if (!(a && cs.length && w > 0)) { $('#result-empty').hidden = false; card.hidden = true; lastSig = ''; return; }
    $('#result-empty').hidden = true; card.hidden = false;
    const sig = a + cs.join(',');
    if (sig !== lastSig) { st = { on: {}, extra: [], mode: 'set' }; lastSig = sig; card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap'); }
    if (a === 'baby') {
      card.innerHTML = '<div class="mr-head"><p class="kicker">우리 아이에게는</p><h3>조금만 기다려 주세요</h3><p class="mr-sub">놀로 영양제는 생후 3개월부터 먹일 수 있어요. 그 전에는 수의사와 먼저 상담해 주세요.</p></div>';
      track('quiz_result', { result: 'too_young' }); return;
    }
    const { list, covers } = combo(a, cs);
    st.extra.forEach(k => { if (!list.find(x => x.k === k)) list.push({ k, on: true, extra: true }); });
    list.forEach(x => { if (x.k in st.on) x.on = st.on[x.k]; });
    const chosen = list.filter(x => x.on).map(x => x.k);
    // 세트: 고른 것 중 두 제품이 다 들어 있는 스토어 세트 (나이에 맞는 것만)
    const okAge = s => !s.senior || a === 'senior';
    const fit = SETS.filter(s => okAge(s) && s.items.every(k => chosen.includes(k)) && url(s.key));
    const useSet = st.mode === 'set' && fit.length ? fit[0] : null;
    // 세트 제안: 세트가 아직 없고, 한 제품만 들어 있을 때 하나만
    const near = fit.length ? [] : SETS.filter(s => okAge(s) && url(s.key) && s.items.filter(k => chosen.includes(k)).length === 1 && !list.some(x => s.items.includes(x.k) && !x.on && !chosen.includes(x.k) && x.k in st.on)).slice(0, 1);
    const units = [];
    if (useSet) units.push({ key: useSet.key, label: useSet.name, ks: useSet.items });
    chosen.filter(k => !(useSet && useSet.items.includes(k))).forEach(k => units.push({ key: k, label: name(k), ks: [k] }));
    const notes = [];
    if (a === 'senior' && cs.includes('calm')) { const r = ROWS.find(x => x.c === 'calm'); if (r.note) notes.push(`카밍핏은 ${r.note}이 돼요.`); }
    if (chosen.includes('byplaque') && chosen.includes('gifit')) notes.push('바이플라그와 지아이핏은 10~15분 간격을 두고 주세요.');
    if (chosen.length > 1) notes.push('여러 개를 함께 먹여도 괜찮아요. 성분이 겹치면 한 번에 주는 양만 조절해 주세요.');
    const off = list.filter(x => !x.on);
    const ARR = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
    const buyRow = u => url(u.key)
      ? `<a class="mr-row" href="${esc(url(u.key))}" data-pos="finder-multi"><span class="mr-thumbs">${u.ks.map(k => `<img src="${img(k)}" alt="" style="--t:${BP[k].tint}">`).join('')}</span><span><b>${esc(u.label)}</b>${u.ks.length > 1 ? `<small>${u.ks.map(name).join(' + ')} 한 번에</small>` : ''}</span><em>구매하기 ${ARR}</em></a>`
      : `<div class="mr-row soon"><span class="mr-thumbs"><img src="${img(u.ks[0])}" alt="" style="--t:${BP[u.ks[0]].tint}"></span><span><b>${esc(u.label)}</b><small>${esc((BP[u.ks[0]].soon || '').replace('출시', '출시 예정'))}이에요</small></span></div>`;

    card.innerHTML = `
      <div class="mr-head"><p class="kicker">${a === 'senior' ? '10살 이상' : '3개월~10살'} · ${fmt(w)} 아이에게는</p>
        <h3>${chosen.length ? `${typeof L.unit === 'function' ? L.unit(chosen) : L.unit ?? '영양제 '}${chosen.length}가지면 돼요` : '담은 영양제가 없어요'}</h3>
        <p class="mr-sub">${L.sub || '고른 고민마다 설채현 수의사가 짜 둔 조합이에요. 하루 양은 몸무게에 맞췄어요.'}</p></div>
      <ol class="mr-list">${list.filter(x => x.on).map(x => `<li class="mr-item">
        <span class="mr-ph" style="--t:${BP[x.k].tint}"><img src="${img(x.k)}" alt=""></span>
        <span class="mr-tx"><small>${esc((x.extra ? ['세트로 함께 챙기기'] : (covers[x.k] || []).map(t => `“${t}”`)).join(' · '))}</small>
          <b>${esc(name(x.k))}${BP[x.k].soon ? ` <i>${esc(BP[x.k].soon)}</i>` : ''}</b>
          <span><strong>하루 양</strong> ${esc(WHY[x.k] ? WHY[x.k](w)[1] : '')}</span></span>
        ${chosen.length > 1 ? `<button type="button" class="mr-x" data-off="${x.k}" aria-label="${esc(name(x.k))} 빼기">빼기</button>` : ''}</li>`).join('')}</ol>
      ${off.length ? `<p class="mr-off">${off.map(x => `<button type="button" data-on="${x.k}">+ ${esc(name(x.k))}${x.extra || !(x.k in st.on) ? ` <span>${esc((covers[x.k] || ['함께'])[0])}</span>` : ' 다시 담기'}</button>`).join('')}</p>` : ''}
      ${near.length ? near.map(s => { const miss = s.items.find(k => !chosen.includes(k)); return `<div class="mr-near"><span>${esc(josa(name(s.items.find(k => chosen.includes(k))), '과', '와'))} <b>${esc(name(miss))}</b>${josa(name(miss), '은', '는').slice(-1)} <b>${esc(s.name)}</b>로 함께 팔아요.</span><button type="button" class="mr-add" data-add="${miss}">${esc(name(miss))}도 담기</button></div>`; }).join('') : ''}
      <div class="mr-buy"><p class="mr-buy-h">이렇게 사면 돼요</p>
        ${fit.length ? `<div class="mr-mode" role="group" aria-label="구매 방법"><button type="button" data-mode="set" aria-pressed="${!!useSet}">세트 포함</button><button type="button" data-mode="each" aria-pressed="${!useSet}">하나씩</button></div>` : ''}
        <div class="mr-rows">${units.map(buyRow).join('')}</div>
        ${useSet ? `<p class="mr-buy-n">${esc(useSet.items.map(name).join('·'))}은 세트 한 번에 살 수 있어요.</p>` : ''}</div>
      ${notes.length ? `<ul class="mr-notes">${notes.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}`;
    const first = units.find(u => url(u.key));
    if (first && window.careSticky) window.careSticky(first.label, first.key, first.label);
    track('quiz_result', { result: chosen.join('+'), set: useSet ? useSet.key : '', age: a, concerns: cs.join(','), weight: w });
  }

  quiz.addEventListener('change', e => {
    const t = e.target;
    if (t.name === 'c' && t.checked && quiz.querySelectorAll('input[name="c"]:checked').length > MAX) {
      t.checked = false;
      const h = $('#c-hint'); if (h) { h.textContent = `고민은 ${MAX}개까지 고를 수 있어요. 하나를 풀고 다시 골라 주세요.`; h.classList.add('warn'); }
    } else if (t.name === 'c') { const h = $('#c-hint'); if (h) { h.textContent = `여러 개 골라도 돼요 (${MAX}개까지)`; h.classList.remove('warn'); } }
    track('quiz_answer', { q: t.name, a: t.value });
    render();
  });
  kg.addEventListener('input', render);
  $('#result').addEventListener('click', e => {
    const o = e.target.closest('[data-off]'); if (o) { st.on[o.dataset.off] = false; render(); return; }
    const n = e.target.closest('[data-on]'); if (n) { st.on[n.dataset.on] = true; render(); return; }
    const m = e.target.closest('[data-mode]'); if (m) { st.mode = m.dataset.mode; render(); return; }
    const ad = e.target.closest('[data-add]'); if (ad) { st.extra.push(ad.dataset.add); st.on[ad.dataset.add] = true; st.mode = 'set'; render(); }
  });
  progress();
})();
