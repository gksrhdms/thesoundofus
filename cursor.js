// ── 커서: 기본 화살표 대신 가는 원이 마우스를 따라다닌다 ──
// 마우스가 있는 기기(PC)에서만 켜진다. 터치 기기에서는 아무것도 하지 않는다.
// <script src="cursor.js" data-pen> 처럼 data-pen을 붙이면,
// 누르고 있는 동안(밑줄 긋기) 원이 초록 점으로 줄어든다.
(function () {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  var penMode = document.currentScript && document.currentScript.hasAttribute('data-pen');

  var cursor = document.createElement('div');
  cursor.className = 'cursor';
  cursor.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cursor);
  document.documentElement.classList.add('has-cursor');

  document.addEventListener('mousemove', function (e) {
    cursor.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
    cursor.classList.add('visible');
  });

  // 창 밖으로 나가면 숨김
  document.addEventListener('mouseout', function (e) {
    if (!e.relatedTarget) cursor.classList.remove('visible');
  });

  // 링크·버튼·입력칸 위에서는 원이 조금 커진다
  document.addEventListener('mouseover', function (e) {
    var t = e.target.closest ? e.target.closest('a, button, input') : null;
    cursor.classList.toggle('hover', !!t);
  });

  if (penMode) {
    document.addEventListener('mousedown', function () { cursor.classList.add('pen'); });
    document.addEventListener('mouseup',   function () { cursor.classList.remove('pen'); });
  }
})();
