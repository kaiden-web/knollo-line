// 영양제 + 노령견 한 페이지: 나이(10살 전 / 10살 이상)에 따라 고민 칸·문장·간식을 바꾼다.
// 조합은 lineup-data.js(상품팀 라인업) 그대로, 노령견 문장·간식 정보는 senior-data.js에서 옮김.
(function () {
  const B = window.BYREF;
  B.products.seniorTreat = { name: '시니어 이지트릿', img: 'c-senior', tint: '#E7E1F3', role: '노령 영양 간식', one: '영양제 대신 간식으로, 부드러운 한입.' };
  B.products.honeycomb = { name: '허니콤츄 SOFT', img: 'cut-chew', tint: '#F6C48C', role: '말랑한 덴탈껌', one: '이가 약해져도 씹을 수 있는 말랑한 덴탈껌.' };
  // 10살 이상일 때 보호자 말 (qs)
  const QS = { none: '점점 기력이 없어 보여요', joint: '산책이 짧아지고 계단을 망설여요', calm: '밤에 자주 깨고 예민해졌어요', breath: '기침이나 거친 숨소리를 내요' };
  B.rows.forEach(r => { if (QS[r.c]) r.qs = QS[r.c]; });
  B.rows.push(
    { c: 'treat', line: 'treat', q: '영양제를 줘도 안 먹어요', tag: '영양 간식', senior: ['seniorTreat'] },
    { c: 'teeth', line: 'treat', q: '이가 약해졌는데 양치가 걱정돼요', tag: '덴탈껌', senior: ['honeycomb'], tip: '말랑한 SOFT 제품은 칠면조 S와 야크치즈 S예요. 5kg이 넘는 아이는 30초 체크에서 맞는 사이즈를 확인해 주세요.' }
  );
  const SNACK = ['seniorTreat', 'honeycomb'];
  window.LINE = {
    ages: {
      adult: [
        { c: 'none', t: '골고루 기본' }, { c: 'joint', t: '관절' }, { c: 'gilong', t: '장 · 설사' },
        { c: 'skin', t: '피부 · 털' }, { c: 'oral', t: '입냄새' }, { c: 'calm', t: '불안 · 짖음' },
        { c: 'breath', t: '기침 · 기관지' }, { c: 'weight', t: '체중' }, { c: 'eye', t: '눈물 · 눈' }
      ],
      senior: [
        { c: 'none', t: '기력 · 노화' }, { c: 'joint', t: '관절 · 걸음' }, { c: 'calm', t: '밤잠 · 예민' },
        { c: 'treat', t: '안 먹어요' }, { c: 'teeth', t: '약해진 이' }, { c: 'breath', t: '기침 · 숨소리' },
        { c: 'oral', t: '입냄새' }, { c: 'eye', t: '눈물 · 눈' }, { c: 'weight', t: '체중' },
        { c: 'skin', t: '피부 · 털' }, { c: 'gi', t: '갑작스런 설사' }, { c: 'gilong', t: '오랜 장 고민' }
      ]
    },
    rvSenior: { multifit: ['15살 까다로운 아이를 돌보고 있는데 기호성이 좋은지 잘 먹어서 좋아요! 재구매할 의사 100%!', 'rlar****님'] },
    unit: ks => ks.some(k => SNACK.includes(k)) ? '' : '영양제 ',
    sub: '고른 고민에 맞춘 구성이에요. 하루 양은 몸무게에 맞췄어요.',
    why: {
      seniorTreat: w => ['', `${Math.round(w * 10) / 10}kg이라면 하루 ${w < 5 ? 16 : w < 7 ? 24 : 32}개까지 주세요. 개봉 후에는 냉장 보관해 주세요.`],
      honeycomb: w => ['', w <= 5 ? '칠면조 S나 야크치즈 S를 골라 주세요. 꼭 보호자가 보는 앞에서 주세요.' : '5kg이 넘으면 베지 M을 골라 주세요. M에는 SOFT 제품이 없으니 꼭 보는 앞에서 주세요.']
    },
    guide: {
      heads: ['10살 전이라면', '10살 이상이라면'],
      form: { seniorTreat: '한입 간식', honeycomb: '덴탈껌' },
      extra: { name: '간식 · 덴탈껌', rows: [
        ['영양제를 줘도 안 먹어요', '영양 간식', ['seniorTreat'], null],
        ['이가 약해졌는데 양치가 걱정돼요', '말랑한 덴탈껌', [['honeycomb', '칠면조·야크치즈 S']], null]
      ] }
    }
  };
})();
