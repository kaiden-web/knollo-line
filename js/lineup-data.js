// 바이레프 영양제 고민별 라인업 (기준: 261201_영양제 라인업 정리.xlsx · 영양제 라인업_최종)
// 라인업 표(lineup.js)와 맞춤 찾기(supp.js)가 같이 쓴다. 조합이 바뀌면 여기만 고치면 된다.
window.BYREF = {
  products: {
    multifit:   { name: '멀티핏',        img: 'mf-cut-stick', tint: '#F9C9A6', role: '종합' , one: '오메가3·핵산·항산화를 한 포에 담은 기본 영양' },
    energyfit:  { name: '에너지핏',      img: 'p-energy',     tint: '#F8D9A8', role: '노령 항산화' , one: '나이 든 몸을 위한 항산화 집중' },
    omegafit:   { name: '오메가핏',      img: 'p-omega',      tint: '#FBDCC6', role: '미세조류 오메가3', soon: '1월 11일 출시' , one: '미세조류 오메가3로 피부와 털을 촉촉하게' },
    jointfit:   { name: '조인트핏',      img: 'c-joint',      tint: '#FBE6A6', role: '관절' , one: '관절 구조를 만들고 지키는 단계별 성분' },
    byplaque:   { name: '바이플라그 프로바이오 캡슐', short: '바이플라그', img: 'p-plaque', tint: '#BFDDF3', role: '구강 유산균' , one: '하루 한 알, 입속부터 장까지 유산균' },
    breathfit:  { name: '브레스핏',      img: 'p-breath',     tint: '#C9E3F4', role: '기관지' , one: '입 안에 칙 뿌리는 기관지 영양' },
    calmfit:    { name: '카밍핏',        img: 'c-calm',       tint: '#E3DAF4', role: '안정' , one: 'L-테아닌·L-트립토판 액상 안정 영양' },
    cuttingfit: { name: '커팅핏',        img: 'p-cutting',    tint: '#F7C6B6', role: '체중 관리' , one: '사료는 그대로, 식사 때 섞는 체중 관리' },
    gifit:      { name: '지아이핏',      img: 'c-gi',         tint: '#DDEDC8', role: '급성 장' , one: '급할 때 꺼내 쓰는 효모균 캡슐' },
    probiofit:  { name: '프로바이오핏',  img: 'p-probio',     tint: '#CFE6F7', role: '장 유산균', soon: '1월 11일 출시' , one: '냉장고 없이 두는 액상 사균체 400억' }
  },
  // line: anti = 항산화 라인(매일 기본), focus = 고민 집중, gut = 유산균 라인
  // adult / senior: 함께 먹일 제품 순서대로. pick: 둘 중 하나를 고르는 경우
  rows: [
    { c: 'none',   line: 'anti',  q: '한 번에 골고루 챙기고 싶어요', tag: '종합 영양', adult: ['multifit'], senior: ['energyfit', 'multifit'] },
    { c: 'eye',    line: 'anti',  q: '나이 들며 눈 건강이 걱정돼요. 눈물과 눈곱이 자주 생겨요', tag: '안구 건강', adult: ['multifit'], senior: ['energyfit', 'multifit'] },
    { c: 'skin',   line: 'anti',  q: '피부를 자주 긁고 털이 푸석해요', tag: '피모 집중', adult: ['multifit', 'omegafit'], senior: ['multifit', 'omegafit'] },
    { c: 'joint',  line: 'focus', q: '나이 들며 관절 건강을 챙겨 주고 싶어요', tag: '관절 집중', adult: ['jointfit'], senior: ['jointfit', 'omegafit'] },
    { c: 'oral',   line: 'focus', q: '입냄새가 심해요', tag: '구강', adult: ['byplaque'], senior: ['byplaque', 'breathfit'] },
    { c: 'breath', line: 'focus', q: '켁켁거리는 기침과 거위 소리를 자주 내요', tag: '기관지 집중', adult: ['breathfit'], senior: ['breathfit'] },
    { c: 'calm',   line: 'focus', q: '불안도가 높아 낑낑거리고 짖어요', tag: '불안·초조함', adult: ['calmfit'], senior: ['calmfit'], note: '나이 든 아이의 인지장애 증후군 관리에도 도움' },
    { c: 'weight', line: 'focus', q: '건강하게 체중을 관리해 주고 싶어요', tag: '다이어트', adult: ['cuttingfit'], senior: ['cuttingfit', 'energyfit'] },
    { c: 'daily',  line: 'gut',   q: '구강과 장 건강을 매일 챙겨 주고 싶어요', tag: '데일리', pick: [['byplaque', '구강 특화'], ['probiofit', '장 특화']] },
    { c: 'gi',     line: 'gut',   q: '갑자기 배가 아프고 설사를 해요', tag: '급성 장 컨디션 저하', adult: ['gifit'], senior: ['gifit'] },
    { c: 'gilong', line: 'gut',   q: '오랜 장 건강 고민이 있어요', tag: '만성 장 고민', adult: ['gifit', 'probiofit'], senior: ['gifit', 'probiofit'] }
  ],
  lines: {
    anti:  { name: '항산화 라인', desc: '매일 먹는 기본. 나이가 들면 항산화(에너지핏)를 더해요.' },
    focus: { name: '고민 집중 케어', desc: '한 가지 고민에 맞춰 설계한 영양제. 시니어는 함께 챙길 것을 더했어요.' },
    gut:   { name: '유산균 라인', desc: '입속부터 장까지. 매일 먹는 유산균과, 급할 때 꺼내는 장 케어.' }
  }
};
