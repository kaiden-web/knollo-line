// 영양제 맞춤 찾기 (care.js와 함께 씀, 노령견 페이지도 같이 씀)
// 기준: 놀로 스토어 상품 페이지의 급여 대상·급여량·자주 묻는 질문
(function () {
  const $ = s => document.querySelector(s);
  const BUY = window.KNOLLO_BUY || {};
  const track = (n, d) => window.knolloTrack && window.knolloTrack(n, d);
  const fmt = w => (Math.round(w * 10) / 10) + 'kg';

  const dose = {
    multifit: w => w < 5 ? '하루 1포 이내' : w <= 10 ? '하루 1포' : '하루 1~2포',
    energyfit: w => w <= 4 ? '아침·저녁 6~8방울씩' : w <= 8 ? '아침·저녁 8~12방울씩' : w <= 15 ? '아침·저녁 12~15방울씩' : '아침·저녁 18~20방울씩',
    jointfit: w => w <= 8 ? '처음 3~6주는 하루 2캡슐(아침·저녁 1캡슐씩), 그다음은 하루 1캡슐' : w < 20 ? '하루 2캡슐(아침·저녁 1캡슐씩)' : '하루 2캡슐에서 10kg마다 1캡슐씩 늘려서',
    calmfit: w => w < 9 ? '아침·저녁 7~10방울씩' : w < 15 ? '아침·저녁 12~15방울씩' : '아침·저녁 18~20방울씩',
    gifit: w => w <= 10 ? '증상이 있을 땐 하루 2캡슐(아침·저녁), 괜찮아지면 하루 1캡슐' : w < 20 ? '하루 2캡슐(아침·저녁 1캡슐씩)' : '하루 2캡슐에서 10kg마다 1캡슐씩 늘려서'
  };

  const P = {
    multi: { name: '멀티핏', buy: 'multifit' },
    slow: { name: '슬로우 에이징 세트', buy: 'setSlowAging' },
    joint: { name: '조인트핏', buy: 'jointfit' },
    calm: { name: '카밍핏', buy: 'calmfit' },
    gi: { name: '지아이핏', buy: 'gifit' },
    breath: { name: '브레스핏', buy: 'breathfit' },
    plaque: { name: '바이플라그 유산균', buy: 'byplaque' },
    energy: { name: '에너지핏', buy: 'energyfit' }
  };
  const PLUS = {
    multi: { name: '멀티핏 · 하루 한 포', text: '기본 영양도 함께 챙기고 싶다면. 다른 영양제와 같이 먹여도 괜찮고, 성분이 겹치면 양만 조절해 주세요.', buy: 'multifit' },
    slow: { name: '슬로우 에이징 세트', text: '10살이 넘었다면 기본 영양(멀티핏)과 노령견 항산화(에너지핏)도 함께 챙겨 보세요.', buy: 'setSlowAging' },
    calmMulti: { name: '카밍핏 + 멀티핏 세트', text: '안정 영양과 기본 영양을 함께. 스토어에서 세트로 판매해요.', buy: 'setCalmMulti' },
    plaque: { name: '바이플라그 유산균 · 하루 한 알', text: '입속과 장을 함께 챙기는 하루 한 알 유산균이에요. 치약과는 2~3시간, 지아이핏과는 10~15분 간격을 두세요.', buy: 'byplaque' },
    gi: { name: '지아이핏 · 상비용 장 케어', text: '급할 때 꺼내 쓰는 10캡슐 상비용. 바이플라그 유산균과는 10~15분 간격을 두면 좋아요.', buy: 'gifit' }
  };

  // ── 고민별 라인업(lineup-data.js)이 있으면 그 조합을 따른다 ──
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
  const ALSO = {
    omegafit: '미세조류 오메가3로 피부·털, 나이 든 아이의 관절까지 함께 챙겨요.',
    energyfit: '나이 든 몸을 위한 항산화. 하루 한 번이면 오전에 주세요.',
    multifit: '기본 영양을 함께. 하루 한 포를 사료에 뿌려 주세요.',
    breathfit: '나이 들며 잦아지는 기침·거친 숨소리까지 함께 챙겨요.',
    probiofit: '매일 먹는 액상 유산균으로 장 환경을 꾸준히 챙겨요.',
    gifit: '급할 땐 지아이핏을 함께. 바이플라그와는 10~15분 간격을 두세요.'
  };
  const SET_OF = { 'energyfit+multifit': 'setSlowAging', 'multifit+energyfit': 'setSlowAging' };
  function fromRow(row, a, c, w) {
    const P = window.BYREF.products, soon = k => P[k].soon ? ` · ${P[k].soon} 예정` : '';
    const ks = row.pick ? row.pick.map(p => p[0]) : row[a === 'senior' ? 'senior' : 'adult'];
    const main = ks[0], why = WHY[main](w).slice();
    if (c === 'calm' && a === 'senior' && row.note) why.push(row.note + '이 돼요.');
    if (row.pick) why.push('입냄새가 먼저 신경 쓰이면 바이플라그(구강 특화), 변 상태가 먼저면 프로바이오핏(장 특화)을 골라 주세요.');
    const set = ks.length > 1 && SET_OF[ks.join('+')];
    const name = row.pick ? P[main].name : ks.map(k => P[k].name).join(' + ');
    let plus = null;
    if (ks.length > 1) {
      const k2 = ks[1];
      plus = { name: (row.pick ? '장 특화를 원한다면 · ' : '함께 · ') + P[k2].name, text: (row.pick ? P[k2].one + '.' : (ALSO[k2] || P[k2].one)) + ' ' + WHY[k2](w)[1] + soon(k2), buy: k2 };
    }
    const option = P[main].soon ? `${P[main].soon} 예정이에요. 출시되면 바로 살 수 있어요.` : set ? '두 제품을 세트로 판매해요. 세트 상품 페이지로 이어져요.' : row.tag + ' · 강아지·고양이 생후 3개월부터';
    return { name, buy: set || main, why, option, plus };
  }

  function recommend(a, c, w) {
    if (a === 'baby') return { baby: true };
    const row = window.BYREF && window.BYREF.rows.find(r => r.c === (c === 'aging' ? 'none' : c));
    if (row) return fromRow(row, a, c, w);
    const why = []; let p, option = '', plus = null;
    switch (c) {
      case 'joint':
        p = P.joint;
        why.push('관절 구조를 만드는 난각막 추출분말, 유지하는 DL-메치오닌, 관절 속 만성 염증 완화를 돕는 복합버섯 추출분말을 단계별로 담은 캡슐이에요.');
        why.push(`${fmt(w)}이라면 ${dose.jointfit(w)} 주세요. 캡슐째 주거나, 열어서 사료·간식에 뿌려도 돼요.`);
        why.push('간·심장·신장에 만성 질환이 있다면 오래 먹이기 전에 주치의와 상담해 주세요.');
        option = '30캡슐 · 강아지·고양이 생후 3개월부터'; plus = a === 'senior' ? 'slow' : 'multi'; break;
      case 'calm':
        p = P.calm;
        why.push('L-테아닌·L-트립토판·포스파티딜세린을 담은 액상 안정 영양제예요. 분리불안, 낯선 소리, 차 타기, 밤잠이 어려운 아이에게 권해요.');
        why.push(`${fmt(w)}이라면 ${dose.calmfit(w)} 주세요.`);
        why.push('여행·미용·호텔링처럼 하루 일이라면 2~3시간 전에, 늘 불안한 환경이라면 아침·저녁 꾸준히 주세요.');
        option = '30ml · 개봉 후 실온 보관 가능'; plus = 'calmMulti'; break;
      case 'gi':
        p = P.gi;
        why.push('사카로마이세스 보울라디 효모균을 담은 캡슐이에요. 급성 설사엔 상비용으로, 예민한 장엔 데일리로 써요.');
        why.push(`${fmt(w)}이라면 ${dose.gifit(w)} 주세요. 위가 예민하면 식후에 주세요.`);
        why.push('심한 구토나 고열이 함께 있다면 먼저 병원에 가 주세요.');
        option = '10캡슐 · 실온 보관'; plus = 'plaque'; break;
      case 'breath':
        p = P.breath;
        why.push('입 안에 칙 뿌려 주는 기관지 영양제예요. 그린프로폴리스·도라지·감초 추출물을 담았어요.');
        why.push('몸무게와 상관없이 한 번에 4~6펌프, 하루 3~5번 뿌려 주세요.');
        why.push('심장 질환 등으로 숨쉬기 힘들어하는 아이라면 수의사와 먼저 상담해 주세요.');
        option = '30ml · 한 병으로 1~2개월'; plus = a === 'senior' ? 'slow' : 'multi'; break;
      case 'oral':
        p = P.plaque;
        why.push('특허받은 구강 유산균과 장 유산균을 함께 담은 캡슐이에요. 입안에 직접 작용해 몸무게와 상관없이 하루 한 알이에요.');
        why.push('캡슐째 주거나 쪼개서 사료에 뿌려 주세요. 처음 먹고 변이 묽어지면 반 알부터 시작하세요.');
        option = '칫솔·치약·덴탈껌은 구강 케어 페이지에서 함께 볼 수 있어요.'; plus = a === 'senior' ? 'slow' : 'multi'; break;
      case 'weight': {
        p = { name: '커팅핏', buy: 'cuttingfit' };
        why.push('지금 먹는 사료에 섞어 주는 체중 관리 영양제예요. 알파사이클로덱스트린·L-카르니틴·L-라이신을 담았고, 사료를 바꾸지 않아도 돼요.');
        const d = w <= 8 ? '식사 때 1포 (하루 2포)' : w <= 15 ? '식사 때 1.5포 (하루 3포)' : w <= 25 ? '식사 때 2포 (하루 4포)' : null;
        why.push(d ? `${fmt(w)}이라면 ${d}가 권장량이에요. 처음엔 절반부터 시작해 천천히 늘려 주세요.`
                   : '25kg 이상 아이의 양은 상품 페이지 안내를 확인해 주세요. 처음엔 적은 양부터 시작해 주세요.');
        why.push('한 달에 체중의 5~8% 안팎으로 줄어드는 게 자연스러운 속도예요.');
        option = '포만감은 다음 날부터, 체중 변화는 4주 이상 꾸준히 먹였을 때 보이는 경우가 많아요.';
        plus = a === 'senior' ? 'slow' : 'multi'; break;
      }
      case 'treat': {
        p = { name: '시니어 이지트릿', buy: 'seniorTreat' };
        why.push('영양제를 잘 안 먹는 아이를 위한 노령견 영양 간식이에요. 프로폴리스·후코이단·포스파티딜세린·MCT 오일을 칠면조 고기에 담았어요.');
        why.push('부드러운 1cm 한입 크기 소프트 저키라 이가 약한 아이도 먹기 편해요.');
        why.push(`${fmt(w)}이라면 하루 ${w < 5 ? '16' : w < 7 ? '24' : '32'}개까지 주세요.`);
        option = '30g · 한 봉지 평균 42개 정도 · 개봉 후 냉장 권장'; plus = 'slow'; break;
      }
      case 'teeth': {
        const s = w <= 5;
        p = { name: s ? '허니콤츄 칠면조 S' : '허니콤츄 베지 M', buy: 'honeycomb' };
        why.push(s ? '칠면조 S는 힘줄과 연골 두 가지로만 만든 말랑한 SOFT 제품이에요. 입맛 없는 노령견에게 권하는 맛이에요.'
                   : 'M 사이즈에는 SOFT 제품이 없어요. 딱딱하지 않아 노령견도 먹을 수 있지만, 꼭 보는 앞에서 주세요.');
        why.push('벌집 구멍에 치약을 발라 주면 칫솔 없이도 씹는 동안 치약이 이에 닿아요.');
        why.push('아픈 곳이 있거나 이가 많이 약하다면 수의사와 먼저 상담해 주세요.');
        option = `구매 페이지 옵션에서 ‘${s ? '칠면조 S' : '베지 M'}’을 골라 주세요.`; plus = 'plaque'; break;
      }
      default:
        if (a === 'senior') {
          p = P.slow;
          why.push('10살이 넘었다면 기본 영양(멀티핏)에 노령견 항산화(에너지핏)를 더해 주세요. 두 제품을 세트로 판매해요.');
          why.push(`${fmt(w)}이라면 멀티핏 ${dose.multifit(w)}, 에너지핏 ${dose.energyfit(w)}이에요.`);
          if (c === 'aging') why.push('에너지핏을 하루 한 번만 준다면 오전에 주세요.');
          if (c === 'picky') why.push('입이 짧아 사료를 남기면 빠지기 쉬운 영양을 멀티핏으로 채워요.');
          option = '멀티핏 + 에너지핏 세트 상품 페이지로 이어져요.';
        } else {
          p = P.multi;
          why.push({
            none: '오메가3·핵산·항산화 성분을 한 포에 담아, 여러 통을 따로 먹이지 않아도 기본을 챙길 수 있어요.',
            picky: '입이 짧아 사료를 남기거나 화식·자연식을 먹으면 필수 영양을 놓치기 쉬워요. 그 빈자리를 채워요.',
            aging: '10살 전에는 몸이 스스로 항산화 물질을 만들어서, 에너지핏보다 멀티핏을 먼저 권해요.'
          }[c]);
          why.push(`${fmt(w)}이라면 ${dose.multifit(w)}를 사료에 뿌리거나 물·펫밀크에 타 주세요. 처음이라면 1/3포부터 천천히 늘려 주세요.`);
          option = '1g × 30포 · 단백질을 넣지 않아 알러지가 있는 아이도 먹을 수 있어요.';
        }
    }
    return { name: p.name, buy: p.buy, why, option, plus: plus && PLUS[plus] };
  }

  const quiz = $('#quiz');
  if (!quiz) return;
  let started = false;
  function update() {
    const fd = new FormData(quiz);
    const a = fd.get('a'), c = fd.get('c'), w = parseFloat(fd.get('w'));
    if (!(a && c && w > 0)) return;
    const r = recommend(a, c, w);
    $('#result-empty').hidden = true; $('#result-card').hidden = false;
    const b = $('#r-buy');
    if (r.baby) {
      $('#r-name').textContent = '조금만 기다려 주세요';
      $('#r-why').innerHTML = '<li>놀로 영양제는 생후 3개월부터 먹일 수 있어요. 그 전에는 수의사와 먼저 상담해 주세요.</li>';
      $('#r-option').hidden = true; b.hidden = true; $('#r-plus').hidden = true;
      track('quiz_result', { result: 'too_young', age: a, concern: c, weight: w });
      return;
    }
    $('#r-name').textContent = r.name;
    $('#r-why').innerHTML = r.why.map(t => `<li>${t}</li>`).join('');
    $('#r-option').hidden = !r.option; $('#r-option').textContent = r.option;
    b.hidden = false; b.dataset.buyLink = r.buy; b.dataset.option = r.name; b.href = BUY[r.buy] || '#';
    b.firstChild.textContent = r.name + ' 구매하기 ';
    $('#r-plus').hidden = !r.plus;
    if (r.plus) {
      $('#r-plus-name').textContent = r.plus.name; $('#r-plus-text').textContent = r.plus.text;
      const pb = $('#r-plus-buy'); pb.dataset.buyLink = r.plus.buy; pb.href = BUY[r.plus.buy] || '#';
    }
    window.careSticky && window.careSticky(r.name, r.buy, r.name);
    track('quiz_result', { result: r.name, age: a, concern: c, weight: w });
  }
  quiz.addEventListener('change', e => {
    if (!started) { started = true; track('quiz_start', {}); }
    track('quiz_answer', { q: e.target.name, a: e.target.value });
    update();
  });
  $('#kg').addEventListener('input', update);
  document.querySelectorAll('[data-quiz-preset]').forEach(el => el.addEventListener('click', () => {
    el.dataset.quizPreset.split(',').forEach(pair => {
      const [k, v] = pair.split(':');
      const input = quiz.querySelector(`input[name="${k}"][value="${v}"]`);
      if (input) input.checked = true;
    });
    update();
  }));
})();
