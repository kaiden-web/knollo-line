// 구매 링크는 여기 한 곳에서만 바꾸면 돼요. 비어 있으면 "준비 중" 안내가 떠요.
window.KNOLLO_BUY = {
  // 구강
  honeycomb: 'https://www.knollo.store/product/4PUYY7K8BTF9',
  honeycombL: 'https://www.knollo.store/product/T22YEQE4F7GT',
  byplaque: 'https://www.knollo.store/product/3FR85FWYWDGL',      // 바이플라그 유산균 (구강+장)
  toothpaste: 'https://www.knollo.store/product/UF629YMQ46NU',    // 치약 오랄겔 15g/90g
  toothbrush: 'https://www.knollo.store/product/HM55CFGQV7MC',    // 삼각 칫솔
  setBasic: 'https://www.knollo.store/product/5QKQ4RHUWE96',      // 칫솔+치약
  setHoney: 'https://www.knollo.store/product/4DH6JE6WF2XE',      // 허니콤츄+치약
  setDental: 'https://www.knollo.store/product/V8NK6F4AKCSX',     // 허니콤츄+유산균+치약+칫솔
  // 영양제
  multifit: 'https://www.knollo.store/product/HGZNWXKNT258',
  energyfit: 'https://www.knollo.store/product/6H4VXUWUFEZZ',
  breathfit: 'https://www.knollo.store/product/ZQWR3R7E5FY3',
  jointfit: 'https://www.knollo.store/product/6FYWLE9MFNW5',
  calmfit: 'https://www.knollo.store/product/D4KNB6X528PR',
  gifit: 'https://www.knollo.store/product/Z7NXANW5TEQP',
  cuttingfit: 'https://www.knollo.store/product/DQDP3ZWQGTK6',
  setSlowAging: 'https://www.knollo.store/product/EBJBR3PWUYMN',  // 멀티핏+에너지핏
  setCalmMulti: 'https://www.knollo.store/product/YKCKPWYLL4K8',  // 카밍핏+멀티핏
  // 신제품 (1월 11일 출시: 링크가 생기면 여기에)
  omegafit: '',
  probiofit: '',
  // 간식
  seniorTreat: 'https://www.knollo.store/product/JDU8A936SFMR'
};
// 지금 진행 중인 혜택 문구. 비워 두면 띠가 안 보여요. 예: '첫 구매 시 ○○ 쿠폰 (12/31까지)'
window.KNOLLO_OFFER = '';
(function () {
  const bar = document.getElementById('offer');
  if (bar && window.KNOLLO_OFFER) { bar.textContent = window.KNOLLO_OFFER; bar.hidden = false; }
})();

document.querySelectorAll('[data-buy-link]').forEach(a => {
  const url = window.KNOLLO_BUY[a.dataset.buyLink];
  if (url) { a.href = url; return; }
  // 링크가 없으면: 상품 페이지로 가는 버튼은 그대로 두고, 그 밖엔 안내만
  if (a.getAttribute('href') && a.getAttribute('href') !== '#') return;
  a.addEventListener('click', e => { e.preventDefault(); alert(/omegafit|probiofit/.test(a.dataset.buyLink) ? '1월 11일 출시 예정이에요. 출시되면 바로 살 수 있어요.' : '구매 링크를 준비하고 있어요.'); });
});
