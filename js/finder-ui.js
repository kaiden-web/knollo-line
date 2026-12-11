// 맞춤 찾기 화면 다듬기 (oral.js · supp.js 와 함께 씀)
// - 답한 질문 표시, 몇 개 답했는지, 몸무게 +/-·빠른 선택
// - 추천이 바뀌면 그 제품 사진을 결과 카드에 보여 준다 (구매 버튼의 data-buy-link 를 보고 판단)
(function () {
  const $ = s => document.querySelector(s);
  const quiz = $('#quiz');
  if (!quiz) return;
  const P = '../static/images/';
  const IMG = {
    toothbrush: ['c-brush', '#CFE6F5'], toothpaste: ['c-paste', '#D8EEF9'], honeycomb: ['cut-chew', '#F6C48C'],
    honeycombL: ['cut-chew', '#F6C48C'], byplaque: ['p-plaque', '#BFDDF3'], multifit: ['mf-cut-stick', '#F9C9A6'],
    energyfit: ['p-energy', '#F8D9A8'], jointfit: ['c-joint', '#FBE6A6'], calmfit: ['c-calm', '#E3DAF4'],
    gifit: ['c-gi', '#DDEDC8'], breathfit: ['p-breath', '#C9E3F4'], cuttingfit: ['p-cutting', '#F7C6B6'],
    seniorTreat: ['c-senior', '#E7E1F3'], omegafit: ['p-omega', '#FBDCC6'], probiofit: ['p-probio', '#CFE6F7']
  };
  const SETS = {
    setDental: ['honeycomb', 'toothpaste', 'byplaque'], setHoney: ['honeycomb', 'toothpaste'], setBasic: ['toothbrush', 'toothpaste'],
    setSlowAging: ['multifit', 'energyfit'], setCalmMulti: ['calmfit', 'multifit']
  };
  const items = k => (SETS[k] || [k]).filter(x => IMG[x]);
  const imgs = k => items(k).map(x => `<img src="${P + IMG[x][0]}.webp" alt="">`).join('');
  const tint = k => (IMG[items(k)[0]] || [, '#F4EDE3'])[1];

  // 진행 표시
  const sets = [...quiz.querySelectorAll('fieldset')];
  // 휴대폰: 다 답하면 아래 결과로 내려가는 버튼
  const go = document.createElement('button');
  go.type = 'button'; go.className = 'quiz-go'; go.hidden = true;
  go.innerHTML = '추천 결과 보기 <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M4 9l4 4 4-4"/></svg>';
  go.addEventListener('click', () => $('#result').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }));
  quiz.appendChild(go);
  const total = $('#re-total'), count = $('#re-count');
  if (total) total.textContent = sets.length;
  function progress() {
    let n = 0;
    sets.forEach(f => {
      const done = !!f.querySelector('input:checked') || (f.querySelector('input[type=number]')?.value > 0);
      f.classList.toggle('done', done); if (done) n++;
    });
    if (count) count.textContent = n;
    go.hidden = n < sets.length;
  }
  quiz.addEventListener('change', progress);
  quiz.addEventListener('input', progress);

  // 빈 결과: 이 페이지 라인업 사진을 살짝 깔아 둔다
  const stack = $('#re-stack');
  if (stack) {
    try {
      const d = JSON.parse($('#care-data').textContent);
      stack.innerHTML = d.products.slice(0, 4).map(p => `<span style="--t:${p.tint}"><img src="${p.img}" alt=""></span>`).join('');
    } catch (e) {}
  }

  // 몸무게
  const kg = $('#kg');
  const setKg = v => { kg.value = Math.min(80, Math.max(0.5, Math.round(v * 10) / 10)); kg.dispatchEvent(new Event('input', { bubbles: true })); kg.dispatchEvent(new Event('change', { bubbles: true })); };
  document.querySelectorAll('.kg-step').forEach(b => b.addEventListener('click', () => setKg((parseFloat(kg.value) || 5) + parseFloat(b.dataset.step))));
  document.querySelectorAll('.kg-quick button').forEach(b => b.addEventListener('click', () => setKg(parseFloat(b.dataset.kg))));

  // 결과 사진
  const card = $('#result-card'), media = $('#r-media'), buy = $('#r-buy');
  const plusImg = $('#r-plus-img'), plusBuy = $('#r-plus-buy');
  let last = '';
  function paint() {
    const k = buy.dataset.buyLink, pk = plusBuy && plusBuy.dataset.buyLink;
    media.innerHTML = buy.hidden ? '' : imgs(k);
    media.style.setProperty('--t', tint(k));
    media.dataset.n = items(k).length;
    if (plusImg && pk) { plusImg.innerHTML = imgs(pk); plusImg.style.setProperty('--t', tint(pk)); }
    const sig = k + '|' + $('#r-name').textContent;
    if (sig !== last && !card.hidden) {
      last = sig;
      card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap');
    }
  }
  new MutationObserver(paint).observe(buy, { attributes: true, attributeFilter: ['data-buy-link', 'hidden'] });
  new MutationObserver(paint).observe($('#r-name'), { childList: true, characterData: true, subtree: true });
  progress();
})();
