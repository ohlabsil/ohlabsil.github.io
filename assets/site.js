(function () {
  var root = document.documentElement;
  var toggle = document.querySelector(".theme-toggle");
  var system = window.matchMedia("(prefers-color-scheme: dark)");

  function isDark() {
    var chosen = root.getAttribute("data-theme");
    return chosen ? chosen === "dark" : system.matches;
  }
  function sync() { toggle.setAttribute("aria-pressed", String(isDark())); }

  toggle.addEventListener("click", function () {
    var next = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    sync();
  });
  if (system.addEventListener) system.addEventListener("change", sync);
  sync();
})();

// 「함께하는 사람」 숫자는 멤버 카드·명단 행을 세서 채운다 — 사람을 추가해도 손댈 필요 없음
(function () {
  var n = document.querySelectorAll(".member, .roster-row").length;
  var el = document.querySelector("[data-count-members]");
  if (el && n) el.textContent = n;
})();

(function () {
  var copy = document.querySelector(".copy");
  if (!copy) return;
  if (!navigator.clipboard) { copy.hidden = true; return; }
  copy.addEventListener("click", function () {
    navigator.clipboard.writeText(copy.getAttribute("data-copy")).then(function () {
      copy.textContent = "copied";
      copy.classList.add("done");
      setTimeout(function () { copy.textContent = "copy"; copy.classList.remove("done"); }, 1600);
    });
  });
})();
// 섹션 라벨 맨 앞 # 링크 — 누르면 주소에 #섹션이 붙고, 그 주소가 클립보드에 복사된다
(function () {
  document.querySelectorAll(".band[id]").forEach(function (band) {
    var label = band.querySelector(".eyebrow");
    if (!label) return;
    var id = band.id;
    var a = document.createElement("a");
    a.className = "anchor";
    a.href = "#" + id;
    a.textContent = "#";
    a.title = "#" + id + " 링크 복사";
    a.setAttribute("aria-label", "이 섹션 링크 (#" + id + ")");
    label.appendChild(a);
    a.addEventListener("click", function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(location.origin + location.pathname + "#" + id).then(function () {
        a.textContent = "✓";
        a.classList.add("done");
        setTimeout(function () { a.textContent = "#"; a.classList.remove("done"); }, 1600);
      });
    });
  });
})();

// 멤버 소개 — 모바일에선 이름만 보이고 누르면 펼친다. HTML은 펼친 상태라 스크립트가 없어도 다 읽힌다
(function () {
  var rows = document.querySelectorAll("details.roster-row");
  var narrow = window.matchMedia("(max-width: 34rem)");
  function sync() {
    rows.forEach(function (row) {
      row.open = !narrow.matches;
      row.firstElementChild.tabIndex = narrow.matches ? 0 : -1;
    });
  }
  rows.forEach(function (row) {
    row.firstElementChild.addEventListener("click", function (e) { if (!narrow.matches) e.preventDefault(); });
  });
  if (narrow.addEventListener) narrow.addEventListener("change", sync);
  sync();
})();
