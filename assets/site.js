/* 날짜가 지나면 저절로 바뀌는 값들.
   HTML 에도 작성 시점의 값을 미리 적어 두어서, JS 가 꺼져 있거나 검색 로봇이 읽어도 내용이 비지 않습니다.

   사용법
   - <span data-career="2021-05..2023-01, 2023-05..2023-11, 2023-11..">  → 기간들의 합집합("N년 M개월")
   - <span data-career="2023-11..">                                       → 한 기간. 끝을 비우면 '지금'까지
   - <span data-year></span>                                              → 올해 연도
   기간은 시작 달과 끝 달을 모두 포함해서 세고, 겹치는 달은 한 번만 셉니다.
   (이력서의 '총 경력 4년 8개월' 계산 방식과 같습니다.) */
(function () {
  function monthIndex(s) {
    var p = s.split('-');
    return parseInt(p[0], 10) * 12 + (parseInt(p[1], 10) - 1);
  }
  var now = new Date();
  var nowIdx = now.getFullYear() * 12 + now.getMonth();

  function totalMonths(spec) {
    var set = {};
    spec.split(',').forEach(function (part) {
      var r = part.trim().split('..');
      if (!r[0]) return;
      var a = monthIndex(r[0].trim());
      var b = r[1] && r[1].trim() ? monthIndex(r[1].trim()) : nowIdx;
      for (var m = a; m <= b; m++) set[m] = true;
    });
    return Object.keys(set).length;
  }

  function format(months) {
    var y = Math.floor(months / 12), m = months % 12;
    if (y && m) return y + '년 ' + m + '개월';
    if (y) return y + '년';
    return m + '개월';
  }

  document.querySelectorAll('[data-career]').forEach(function (el) {
    var n = totalMonths(el.getAttribute('data-career'));
    el.textContent = el.hasAttribute('data-years-only') ? Math.max(1, Math.round(n / 12)) + '년 차' : format(n);
  });
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = now.getFullYear();
  });
})();
