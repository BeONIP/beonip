/* ─────────────────────────────────────────────────────────────
   비온 — GA4 상담 전환 이벤트
   전화·이메일·카카오톡 클릭을 전 페이지에서 공통으로 집계한다.
   상담 양식 제출은 index.html 의 제출 핸들러에서 window.beonTrack 으로 직접 호출한다.
   GA4 관리화면에서 아래 이벤트를 '주요 이벤트'로 표시해야 전환으로 집계된다.
     contact_form_submit  상담 양식 제출
     contact_phone_click  전화번호 클릭
     contact_email_click  이메일 클릭
     contact_kakao_click  카카오톡 채널 클릭
   ───────────────────────────────────────────────────────────── */
(function () {
  function isQA() {
    if (window.__beonQA) return true;
    try { return localStorage.getItem('beon_qa') === '1'; } catch (e) { return false; }
  }

  function send(name, params) {
    if (typeof window.gtag !== 'function') return;
    var p = params || {};
    // 점검용 방문(qa=1)은 내부 트래픽으로 표시해 GA4 필터에서 걸러지게 한다.
    // 홈 밖의 페이지에는 qa 플래그 로직이 없으므로 여기서 직접 읽는다.
    if (window.__beonQA || isQA()) p.traffic_type = 'internal';
    try { window.gtag('event', name, p); } catch (e) {}
  }

  window.beonTrack = send;

  document.addEventListener('click', function (e) {
    var el = e.target;
    if (!el || !el.closest) return;
    var a = el.closest('a');
    if (!a) return;

    var href = a.getAttribute('href') || '';
    var page = window.location.pathname;

    if (href.indexOf('tel:') === 0) {
      send('contact_phone_click', { link_url: href, page_path: page });
    } else if (href.indexOf('mailto:') === 0) {
      send('contact_email_click', { link_url: href, page_path: page });
    } else if (href.indexOf('pf.kakao.com') > -1) {
      send('contact_kakao_click', { link_url: href, page_path: page });
    }
  }, true);
})();
