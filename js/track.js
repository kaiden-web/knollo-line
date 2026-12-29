// 놀로 라인 페이지 측정
// 1) 광고에서 붙어 온 utm·fbclid 같은 꼬리표를 기억해 두었다가, 스토어로 가는 링크에 그대로 붙여 준다.
//    그래서 이 페이지를 거쳐 가도 스토어에서 "어느 광고로 왔는지"가 끊기지 않는다.
// 2) 어떤 버튼을 눌렀는지, 어디까지 봤는지를 dataLayer(GTM)에 남기고, 구매 버튼 클릭은 메타 픽셀·GA4로도 보낸다.
// 주소 끝에 ?debug 를 붙이면 보내는 내용을 콘솔에서 볼 수 있다.
(function () {
  const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid', 'n_media', 'n_query', 'n_rank', 'n_ad', 'n_keyword'];
  const q = new URLSearchParams(location.search);
  const debug = q.has('debug');
  const page = document.body.dataset.page || location.pathname.split('/').filter(Boolean).slice(-2, -1)[0] || 'line';
  let saved = {};
  try { saved = JSON.parse(sessionStorage.getItem('knollo_utm') || '{}'); } catch (e) {}
  KEYS.forEach(k => { if (q.get(k)) saved[k] = q.get(k); });
  try { sessionStorage.setItem('knollo_utm', JSON.stringify(saved)); } catch (e) {}

  const GA4_ID = 'G-5E79CJ5XMB'; // 스토어와 같은 GA4
  function gtag() { window.dataLayer.push(arguments); }

  function track(name, data) {
    data = Object.assign({ page }, data || {});
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: 'knollo_' + name }, data));
    // 구매 버튼 클릭만 메타와 GA4로 바로 보낸다 (GTM에서 같은 이벤트를 또 GA4·메타로 연결하면 두 번 잡히니 주의)
    if (name === 'buy_click') {
      if (typeof window.fbq === 'function') window.fbq('trackCustom', 'knollo_buy_click', data);
      gtag('event', 'knollo_buy_click', Object.assign({ send_to: GA4_ID }, data));
    }
    if (debug) console.log('[knollo]', name, data);
  }
  window.knolloTrack = track;

  // 스토어로 가는 링크에 꼬리표 붙이기 (누르는 순간에 붙여서, 나중에 바뀐 링크도 빠짐없이)
  function decorate(a, pos) {
    let u;
    try { u = new URL(a.href, location.href); } catch (e) { return; }
    if (!/(^|\.)knollo\.store$/.test(u.hostname)) return;
    Object.entries(saved).forEach(([k, v]) => { if (!u.searchParams.has(k)) u.searchParams.set(k, v); });
    u.searchParams.set('lp', page);
    if (pos) u.searchParams.set('lp_pos', pos);
    a.href = u.toString();
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a) return;
    const pos = a.dataset.pos || (a.closest('[data-track]') || {}).dataset?.track || '';
    if (a.dataset.buyLink) track('buy_click', { product: a.dataset.buyLink, option: a.dataset.option || '', pos });
    decorate(a, pos);
  }, true);

  // 어디까지 봤는지: 구역마다 처음 화면에 들어올 때 한 번씩
  const seen = new Set();
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    const id = en.target.dataset.track;
    if (en.isIntersecting && !seen.has(id)) { seen.add(id); track('section_view', { section: id }); }
  }), { threshold: 0.35 });
  document.querySelectorAll('[data-track]').forEach(s => io.observe(s));

  // 자주 묻는 질문: 어떤 질문을 열어 봤는지 (보호자가 무엇을 망설이는지 알 수 있다)
  document.querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => {
    if (d.open) track('faq_open', { question: d.querySelector('summary').textContent.trim() });
  }));
})();
