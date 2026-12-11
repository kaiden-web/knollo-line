// 구강 케어 맞춤 찾기 (care.js와 함께 씀)
// 기준: 놀로 스토어 상품 페이지 (허니콤츄 사이즈 S 5kg 이하 · M 5kg 이상 · L 15kg 이상, 맛별 설명, 치약·유산균·칫솔 안내)
(function () {
  const $ = s => document.querySelector(s);
  const BUY = window.KNOLLO_BUY || {};
  const track = (n, d) => window.knolloTrack && window.knolloTrack(n, d);

  const FLAVOR = {
    s: {
      none:    ['치킨', '가장 많이 찾는 BEST 맛이에요. 가수분해 닭고기로 만들었어요.'],
      senior:  ['칠면조', '말랑한 SOFT 제품이라 이가 약한 아이도 씹기 편해요. 입맛 없는 노령견에게 권하는 맛이에요.'],
      allergy: ['야크치즈', '저알러지 제품이에요. 육류 대신 히말라야 야크 우유 치즈로 만들었어요.'],
      breath:  ['베지', '바질·스피루리나·클로렐라를 넣은 채소 베이스예요.'],
      calm:    ['카밍', 'L-테아닌·L-트립토판·블루베리를 넣은, 편안한 밤을 위한 맛이에요.', 'M']
    },
    m: {
      none:    ['베지', 'M 사이즈에서 가장 많이 찾는 BEST 맛이에요.'],
      senior:  ['베지', 'M 사이즈에는 SOFT 제품이 없어요. 딱딱하지 않아 노령견도 먹을 수 있지만, 꼭 보는 앞에서 주세요.'],
      allergy: ['황태', '육류 대신 생선 단백질이라 육류 알러지가 걱정될 때 좋아요.'],
      breath:  ['베지', '바질·스피루리나·클로렐라를 넣은 채소 베이스예요.'],
      calm:    ['카밍', 'L-테아닌·L-트립토판·블루베리를 넣은, 편안한 밤을 위한 맛이에요.']
    }
  };
  const SIZE_WHY = { S: '5kg 이하 아이에게 맞춘 S 사이즈(12개입)예요.', M: '5kg 이상 아이에게 맞춘 M 사이즈(8개입)예요.', L: '15kg 이상 대형견용 L 사이즈(8개입)예요.' };

  function recommend(w, c, b) {
    let flavor, size, why = [], buy = 'honeycomb';
    if (w === 'l') {
      flavor = '치킨'; size = 'L'; buy = 'honeycombL';
      why.push(SIZE_WHY.L, 'L은 치킨 맛만 있어요.');
      if (c === 'allergy') why.push('8,000달톤 이하로 가수분해한 닭고기를 써요. 알러지가 심하다면 수의사와 먼저 상담해 주세요.');
      if (c === 'senior') why.push('노령견은 보호자가 보는 앞에서 주세요.');
    } else {
      const f = FLAVOR[w][c];
      flavor = f[0]; size = f[2] || w.toUpperCase();
      if (w === 's' && size === 'M') why.push('카밍은 M 사이즈(8개입)만 있어요. 소형견도 M을 먹어도 괜찮고, 먹는 시간이 조금 길어져요.');
      else why.push(SIZE_WHY[size]);
      why.push(f[1]);
    }
    why.push(b === 'no'
      ? '벌집 구멍에 바이플라그 치약을 발라 주세요. 칫솔 없이도 씹는 동안 치약이 이에 닿아요.'
      : '칫솔질은 지금처럼 하고, 허니콤츄는 칫솔이 닿기 어려운 안쪽을 위한 보조로 주세요.');

    // 함께 챙길 구성
    let plus;
    if (b === 'yes') plus = { name: '베이직 케어 세트 · 칫솔 + 치약', text: '칫솔질을 하고 있다면 각도 잡기 쉬운 삼각 칫솔과, 허니콤츄에도 함께 바를 수 있는 겔 치약을 더해 보세요.', buy: 'setBasic' };
    else if (c === 'breath' || c === 'senior') plus = { name: '바이플라그 유산균 · 하루 한 알', text: '씹는 게 어렵거나 입냄새가 신경 쓰인다면, 하루 한 알로 입속 유산균까지 챙겨 보세요. 치약과는 2~3시간 간격을 두세요.', buy: 'byplaque' };
    else plus = { name: '덴탈 종합 케어 세트', text: '허니콤츄에 바를 치약, 하루 한 알 유산균까지 한 번에. 칫솔 없이 시작하는 구성이에요. 세트의 맛·구성은 스토어에서 확인해 주세요.', buy: 'setDental' };

    const name = `허니콤츄 ${flavor} ${size}`;
    return { name, why, buy, plus,
      option: buy === 'honeycombL' ? '대형견용 치킨 L 상품 페이지로 바로 이어져요.' : `구매 페이지 옵션에서 ‘${flavor} ${size}’을 골라 주세요.` };
  }

  const quiz = $('#quiz');
  let started = false;
  function update() {
    const fd = new FormData(quiz);
    const w = fd.get('w'), c = fd.get('c'), b = fd.get('b');
    if (!(w && c && b)) return;
    const r = recommend(w, c, b);
    $('#result-empty').hidden = true;
    $('#result-card').hidden = false;
    $('#r-name').textContent = r.name;
    $('#r-why').innerHTML = r.why.map(t => `<li>${t}</li>`).join('');
    $('#r-option').textContent = r.option;
    const a = $('#r-buy');
    a.dataset.buyLink = r.buy; a.dataset.option = r.name; a.href = BUY[r.buy] || '#';
    $('#r-plus').hidden = false;
    $('#r-plus-name').textContent = r.plus.name;
    $('#r-plus-text').textContent = r.plus.text;
    const pb = $('#r-plus-buy'); pb.dataset.buyLink = r.plus.buy; pb.href = BUY[r.plus.buy] || '#';
    window.careSticky && window.careSticky(r.name, r.buy, r.name);
    track('quiz_result', { result: r.name, plus: r.plus.buy, weight: w, concern: c, brush: b });
  }
  quiz.addEventListener('change', e => {
    if (!started) { started = true; track('quiz_start', {}); }
    track('quiz_answer', { q: e.target.name, a: e.target.value });
    update();
  });
  document.querySelectorAll('[data-quiz-preset]').forEach(a => a.addEventListener('click', () => {
    const [k, v] = a.dataset.quizPreset.split(':');
    const input = quiz.querySelector(`input[name="${k}"][value="${v}"]`);
    if (input) { input.checked = true; update(); }
  }));
})();
