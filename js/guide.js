// 고민별 영양제 표 (기준: 상품팀 "261201_영양제 라인업 정리.xlsx" 그대로)
// 문장·조합을 바꿀 땐 이 파일의 ROWS만 고치면 된다.
(function () {
  const box = document.getElementById('pg-table');
  if (!box || !window.BYREF) return;
  const P = window.BYREF.products, BUY = window.KNOLLO_BUY || {};
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // 제형: 상품 정보(용량·형태)에서 옮김
  const FORM = { multifit: '가루 · 스틱', energyfit: '액상', omegafit: '오일 · 펌프', jointfit: '캡슐', byplaque: '캡슐',
    breathfit: '스프레이', calmfit: '액상 · 드롭', cuttingfit: '가루 · 스틱', gifit: '캡슐', probiofit: '액상 · 드롭' };
  // [고민 문장, 분류, 어덜트, 시니어(null = 나이 무관 한 칸), 꼬리표]
  const ROWS = {
    supp: [
      ['한번에 골고루 챙기고 싶어요', '종합영양', ['multifit'], ['energyfit', 'multifit'], 1],
      ['노화로 인한 눈건강 걱정돼요.<br>눈물과 눈곱이 자주 생겨요.', '안구건강', ['multifit'], ['energyfit', 'multifit'], 1],
      ['피부를 자주 긁고 털이 푸석해요.', '피모 집중', ['multifit', 'omegafit'], null, 1],
      ['노화로 인한 관절건강을 개선해주고 싶어요.', '관절 집중', ['jointfit'], ['jointfit', 'omegafit']],
      ['입냄새가 심해요.', '구강', ['byplaque'], ['byplaque', 'breathfit']],
      ['켁켁거리는 기침과 거위소리를 자주 내요.', '기관지 집중', ['breathfit'], null],
      ['불안도가 높아 낑낑거리고 짖어요.', '불안·초조함 개선', [['calmfit', '인지장애 증후군 도움']], null],
      ['건강하게 체중을 관리해주고 싶어요.', '다이어트', ['cuttingfit'], ['cuttingfit', 'energyfit']]
    ],
    gut: [
      ['구강과 장건강을 매일 챙겨주고 싶어요.', '데일리', [['byplaque', '구강 특화'], ['probiofit', '장 특화']], null, 0, 'or'],
      ['갑자기 배가 아프고 설사를 해요.', '급성 장 컨디션 저하', ['gifit'], null],
      ['오랜 장건강 고민이 있어요.', '만성 장 질환', ['gifit', 'probiofit'], null]
    ]
  };
  // 노령견 페이지: 시니어 조합 한 칸만 보여 주고, 간식·덴탈껌 줄을 더한다
  const G = (window.LINE || {}).guide || null;
  Object.assign(FORM, (G && G.form) || {});
  if (G && G.only === 'senior') ['supp', 'gut'].forEach(k => { ROWS[k] = ROWS[k].map(([q, t, a, s, n, or]) => [q, t, s || a, null, n, or]); });
  const ONLY = G && G.only;
  const ALL = ONLY ? '시니어' : '모든 나이';
  const item = it => {
    const [k, tag] = Array.isArray(it) ? it : [it, ''];
    const p = P[k], href = BUY[k];
    const inner = `<span class="pg-ph" style="--t:${p.tint}"><img src="./static/images/${p.img}.webp" alt="" loading="lazy"></span>
      <span class="pg-tx"><b>${esc(p.name)}</b><small>${esc(FORM[k])}${tag ? ` · ${esc(tag)}` : ''}${p.soon ? ` · <em>${esc(p.soon)}</em>` : ''}</small></span>`;
    return href ? `<a class="pg-it" href="${esc(href)}" data-buy-link="${k}" data-pos="guide">${inner}</a>` : `<span class="pg-it soon">${inner}</span>`;
  };
  const combo = (list, or) => `<div class="pg-combo">${list.map(item).join(`<i class="pg-j" aria-hidden="true">${or ? '또는' : '+'}</i>`)}</div>`;
  const row = ([q, tag, a, s, anti, or]) => `
    <div class="pg-row${anti ? ' anti' : ''}" role="row">
      <div class="pg-q" role="rowheader"><p>${q}</p><span>${esc(tag)}</span></div>
      ${s ? `<div class="pg-c" role="cell" data-age="어덜트">${combo(a)}</div><div class="pg-c" role="cell" data-age="시니어">${combo(s)}</div>`
          : `<div class="pg-c pg-all" role="cell" data-age="${ALL}">${combo(a, or)}</div>`}
    </div>`;
  const SH = '<div class="pg-row pg-h" role="row"><div role="columnheader">어떤 고민인가요?</div><div class="pg-all" role="columnheader">10살 이상이라면</div></div>';
  const head = ONLY ? SH : `<div class="pg-row pg-h" role="row"><div role="columnheader">어떤 고민인가요?</div><div role="columnheader">${(G && G.heads || [])[0] || '어덜트'}</div><div role="columnheader">${(G && G.heads || [])[1] || '시니어'}</div></div>`;
  box.innerHTML = `
    <div class="pg-line supp" role="table" aria-label="영양제 라인">
      <div class="pg-lh"><h3>영양제 라인</h3><span class="pg-key"><i></i>주황 테두리 = 항산화 라인</span></div>
      ${head}<div class="pg-anti">${ROWS.supp.slice(0, 3).map(row).join('')}</div>${ROWS.supp.slice(3).map(row).join('')}
    </div>
    <div class="pg-line gut" role="table" aria-label="유산균 라인">
      <div class="pg-lh"><h3>유산균 라인</h3></div>
      ${head}${ROWS.gut.map(row).join('')}
    </div>${G && G.extra ? `
    <div class="pg-line treat" role="table" aria-label="${esc(G.extra.name)}">
      <div class="pg-lh"><h3>${esc(G.extra.name)}</h3></div>
      ${SH}${G.extra.rows.map(row).join('')}
    </div>` : ''}`;
})();
