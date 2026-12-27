/* 일반물리 코넬 노트(PHYS 1410 Applied Physics) — 메타인지 학습 앱 (의존성 없음, 정적 호스팅용) */
(function () {
  'use strict';

  // ---------- 데이터 ----------
  var SK = ['mc', 'wv', 'ea'];
  var AREA_ORDER = ['측정·운동', '힘·에너지·운동량', '물질·유체·열', '진동', '파동·소리', '경계·도플러·빔', '전기·자기', '빛·전자기파', '초음파 물리 연결'];
  var TOPICS = (window.TOPICS || []).map(function (t, i) { return [t, i]; }).sort(function (a, b) {
    function k(t) { return SK.indexOf(t.s) * 100 + (AREA_ORDER.indexOf(t.area) < 0 ? 99 : AREA_ORDER.indexOf(t.area)); }
    return k(a[0]) - k(b[0]) || a[1] - b[1];
  }).map(function (x) { return x[0]; });
  var BY = {};
  TOPICS.forEach(function (t, i) { t.idx = i; BY[t.id] = t; });
  var SUBJ = { mc: '역학·물질·열', wv: '진동·파동·소리', ea: '전기·빛·초음파 연결' };
  var SCOLOR = { mc: 'var(--mc)', wv: 'var(--wv)', ea: 'var(--ea)' };
  var AREAS = { mc: [], wv: [], ea: [] };
  TOPICS.forEach(function (t) { if (AREAS[t.s].indexOf(t.area) < 0) AREAS[t.s].push(t.area); });
  var TOTAL_CUES = TOPICS.reduce(function (a, t) { return a + t.cues.length; }, 0);
  var TOTAL_PROBS = TOPICS.reduce(function (a, t) { return a + (t.probs || []).length; }, 0);
  var TOTAL_TRAPS = TOPICS.reduce(function (a, t) { return a + (t.traps || []).length; }, 0);
  var LVL = ['', '기본', '표준', '응용'];

  var KEY = 'phys-v1';
  var DAY = 86400000;
  var INTERVALS = [0, 1, 3, 7, 14, 30]; // Leitner 상자별 복습 간격(일)
  var GRADE_LABEL = ['모름', '애매', '기억'];

  // ---------- 상태 ----------
  function blank() {
    return { v: 1, cues: {}, sessions: [], essays: {}, drafts: {}, memos: {}, reflections: {}, seen: {}, probs: {}, traps: {}, theme: null };
  }
  var S = (function () {
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (raw && typeof raw === 'object') { var b = blank(); for (var k in b) if (raw[k] === undefined) raw[k] = b[k]; return raw; }
    } catch (e) {}
    return blank();
  })();
  var saveTimer = null;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('브라우저 저장 공간에 기록하지 못했습니다'); }
    updateBadge();
  }
  function saveSoon() { clearTimeout(saveTimer); saveTimer = setTimeout(save, 400); }

  // ---------- 유틸 ----------
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function inline(s) { return esc(s).replace(/(^|[^)\w])\*\*(?!\s)(.+?)(?<!\s)\*\*/g, '$1<b>$2</b>').replace(/\n/g, '<br>'); }
  function now() { return Date.now(); }
  function pct(x) { return Math.round(x * 100); }
  function ago(t) {
    if (!t) return '없음';
    var d = Math.floor((now() - t) / DAY);
    if (d <= 0) return '오늘';
    if (d === 1) return '어제';
    if (d < 30) return d + '일 전';
    return Math.floor(d / 30) + '달 전';
  }
  function inDays(t) {
    var d = Math.ceil((t - now()) / DAY);
    return d <= 0 ? '지금' : d + '일 후';
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function avg(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : 0; }
  function norm(s) { return String(s).toLowerCase().replace(/[\s·\-_.,:;'"()\[\]{}\/]/g, ''); }
  var toastTimer = null;
  function toast(msg) {
    var el = document.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
    el.textContent = msg; el.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.hidden = true; }, 2200);
  }

  // ---------- 미니 마크다운 ----------
  function md(src, runs) {
    var lines = String(src).split('\n');
    var out = [], i = 0, para = [], list = null, pyn = 0;
    function flushPara() { if (para.length) { out.push('<p>' + para.map(inline).join('<br>') + '</p>'); para = []; } }
    function flushList() { if (list) { out.push('<ul>' + list.join('') + '</ul>'); list = null; } }
    function flush() { flushPara(); flushList(); }
    while (i < lines.length) {
      var l = lines[i];
      if (/^\s*~~~/.test(l)) {
        var lang = (l.match(/^\s*~~~\s*([\w.+-]*)/) || [])[1] || '';
        flush(); var code = []; i++;
        while (i < lines.length && !/^\s*~~~/.test(lines[i])) { code.push(lines[i]); i++; }
        if (lang === 'python') {
          var ro = runs && runs[pyn] != null ? runs[pyn] : null; pyn++;
          out.push('<div class="pyblk"><div class="pyhead"><span>Python 검산</span><button class="btn sm" type="button" data-act="copy">복사</button></div><pre class="code">' + esc(code.join('\n')) + '</pre>' +
            (ro !== null ? '<div class="pyout"><div class="pyhead"><span>실행 결과 (Python 3.13에서 실제 실행)</span></div><pre>' + esc(ro || '(출력 없음)') + '</pre></div>' : '') + '</div>');
        } else out.push('<pre class="steps">' + esc(code.join('\n')) + '</pre>');
        i++; continue;
      }
      if (/^###\s/.test(l)) { flush(); out.push('<h4>' + inline(l.replace(/^###\s+/, '')) + '</h4>'); i++; continue; }
      if (/^##\s/.test(l)) { flush(); out.push('<h3>' + inline(l.replace(/^##\s+/, '')) + '</h3>'); i++; continue; }
      if (/^\s*\|/.test(l)) {
        flush(); var rows = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) { rows.push(lines[i]); i++; }
        out.push(table(rows)); continue;
      }
      if (/^>\s?/.test(l)) {
        flush(); var tip = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) { tip.push(lines[i].replace(/^>\s?/, '')); i++; }
        out.push('<div class="tip">' + tip.map(inline).join('<br>') + '</div>'); continue;
      }
      var m = l.match(/^(\s*)[-*]\s+(.*)$/);
      if (m) { flushPara(); if (!list) list = []; list.push('<li' + (m[1].length >= 2 ? ' class="sub"' : '') + '>' + inline(m[2]) + '</li>'); i++; continue; }
      if (!l.trim()) { flush(); i++; continue; }
      flushList(); para.push(l.trim()); i++;
    }
    flush();
    return out.join('\n');
  }
  function cells(r) { return r.trim().replace(/^\|/, '').replace(/\|\s*$/, '').split('|').map(function (c) { return c.trim(); }); }
  function table(rows) {
    var head = null, body = [];
    function isSep(r) { return /^[\s|:\-]+$/.test(r) && /-{2,}/.test(r); }
    rows.forEach(function (r, k) {
      if (isSep(r)) return;
      if (k === 0 && rows[1] && isSep(rows[1])) head = cells(r); else body.push(cells(r));
    });
    var h = '<div class="tbl"><table>';
    if (head) h += '<thead><tr>' + head.map(function (c) { return '<th>' + inline(c) + '</th>'; }).join('') + '</tr></thead>';
    h += '<tbody>' + body.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + inline(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    return h;
  }

  // ---------- 학습 지표 ----------
  function ck(t, i) { return t.id + '#' + i; }
  function cueState(t, i) { return S.cues[ck(t, i)] || null; }
  function grade(t, i, g, conf) {
    var k = ck(t, i), c = S.cues[k] || { box: 0, hist: [] };
    if (g === 0) c.box = 1;
    else if (g === 1) c.box = Math.max(1, c.box);
    else c.box = Math.min(5, c.box + 1);
    var days = INTERVALS[c.box];
    if (g === 1) days = Math.max(1, Math.round(days / 2));
    c.due = now() + days * DAY;
    c.last = now();
    var h = { t: now(), g: g };
    if (conf === 0 || conf === 1) h.c = conf;
    c.hist.push(h);
    if (c.hist.length > 40) c.hist = c.hist.slice(-40);
    S.cues[k] = c;
  }
  function mastery(t) { return avg(t.cues.map(function (_, i) { var c = cueState(t, i); return c ? c.box / 5 : 0; })); }
  function studiedCount(t) { return t.cues.filter(function (_, i) { return cueState(t, i); }).length; }
  function dueList(t) {
    var n = now(), r = [];
    t.cues.forEach(function (_, i) { var c = cueState(t, i); if (c && c.due <= n) r.push(i); });
    return r;
  }
  function totalDue() { return TOPICS.reduce(function (a, t) { return a + dueList(t).length; }, 0); }
  function lastTouched(t) {
    var m = S.seen[t.id] || 0;
    t.cues.forEach(function (_, i) { var c = cueState(t, i); if (c && c.last > m) m = c.last; });
    return m;
  }
  function lastStudied(t) {
    var m = 0;
    t.cues.forEach(function (_, i) { var c = cueState(t, i); if (c && c.last > m) m = c.last; });
    return m;
  }
  function level(t) {
    if (!studiedCount(t)) return 0;
    var m = mastery(t);
    return m < 0.4 ? 1 : m < 0.75 ? 2 : 3;
  }
  function topicSessions(t) { return S.sessions.filter(function (s) { return s.topic === t.id; }); }
  function topicGap(t) {
    var ss = topicSessions(t).filter(function (s) { return s.mode !== 'review'; });
    return ss.length ? avg(ss.map(function (s) { return s.conf - s.actual; })) : null;
  }
  function verdict(gap) {
    if (gap > 15) return { cls: 'over', text: '과신: 예상보다 ' + Math.round(gap) + '%p 덜 기억했습니다. 안다고 느낀 부분을 다시 확인하세요.' };
    if (gap < -15) return { cls: 'under', text: '과소평가: 예상보다 ' + Math.round(-gap) + '%p 더 기억했습니다. 생각보다 잘 알고 있습니다.' };
    return { cls: 'ok', text: '보정 적정: 예상과 실제 차이가 ' + Math.round(Math.abs(gap)) + '%p 이내입니다.' };
  }
  function allHist() {
    var r = [];
    Object.keys(S.cues).forEach(function (k) { (S.cues[k].hist || []).forEach(function (h) { r.push(h); }); });
    return r;
  }
  function matrix() {
    var m = { sr: 0, sw: 0, ur: 0, uw: 0 };
    allHist().forEach(function (h) {
      if (h.c !== 0 && h.c !== 1) return;
      var right = h.g === 2;
      if (h.c === 1) right ? m.sr++ : m.sw++; else right ? m.ur++ : m.uw++;
    });
    m.n = m.sr + m.sw + m.ur + m.uw;
    m.acc = m.n ? (m.sr + m.uw) / m.n : null;
    return m;
  }
  function weakTopics(n) {
    return TOPICS.filter(function (t) { return studiedCount(t); })
      .sort(function (a, b) { return mastery(a) - mastery(b); }).slice(0, n);
  }
  function staleTopics(n) {
    return TOPICS.filter(function (t) { return lastStudied(t); })
      .sort(function (a, b) { return lastStudied(a) - lastStudied(b); }).slice(0, n);
  }
  function overTopics(n) {
    return TOPICS.map(function (t) { return { t: t, g: topicGap(t) }; })
      .filter(function (x) { return x.g !== null && x.g > 10; })
      .sort(function (a, b) { return b.g - a.g; }).slice(0, n);
  }

  // ---------- 라우터 ----------
  var app = document.getElementById('app');
  var view = { on: {}, key: null, input: null, leave: null };
  function route() {
    if (view.leave) try { view.leave(); } catch (e) {}
    view = { on: {}, key: null, input: null, leave: null };
    var parts = (location.hash.replace(/^#\/?/, '') || '').split('/').map(decodeURIComponent);
    var name = parts[0] || 'home', nav = name;
    if (name === 'home') Home();
    else if (name === 'list') List();
    else if (name === 'topic' && BY[parts[1]]) {
      nav = 'list';
      if (parts[2] === 'recall') Recall(BY[parts[1]]);
      else if (parts[2] === 'essay') Essay(BY[parts[1]]);
      else if (parts[2] === 'probs') Probs(BY[parts[1]]);
      else if (parts[2] === 'traps') Traps(BY[parts[1]]);
      else Topic(BY[parts[1]]);
    }
    else if (name === 'review') Review();
    else if (name === 'meta') Meta();
    else if (name === 'guide') Guide();
    else { nav = ''; app.innerHTML = '<div class="card"><h1>페이지를 찾을 수 없습니다</h1><p><a href="#/">홈으로</a></p></div>'; }
    document.querySelectorAll('#nav a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-nav') === nav); });
    window.scrollTo(0, 0);
    updateBadge();
  }
  function go(h) { if (location.hash === h) route(); else location.hash = h; }
  window.addEventListener('hashchange', route);
  app.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (el && view.on[el.getAttribute('data-act')]) { e.preventDefault(); view.on[el.getAttribute('data-act')](el, e); }
  });
  app.addEventListener('input', function (e) { if (view.input) view.input(e.target, e); });
  app.addEventListener('change', function (e) { if (view.change) view.change(e.target, e); });
  document.addEventListener('keydown', function (e) {
    if (!view.key || e.ctrlKey || e.metaKey || e.altKey) return;
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'textarea' || tag === 'input' || tag === 'select') return;
    view.key(e);
  });

  function updateBadge() {
    var b = document.getElementById('dueBadge');
    if (!b) return;
    var n = totalDue();
    b.hidden = !n; b.textContent = n > 99 ? '99+' : n;
  }

  // ---------- 공통 조각 ----------
  function tag(t) { return '<span class="tag ' + t.s + '">' + SUBJ[t.s] + '</span>'; }
  function bar(v, color) { return '<div class="bar"><i style="width:' + pct(v) + '%' + (color ? ';background:' + color : '') + '"></i></div>'; }
  function tile(t) {
    var d = dueList(t).length;
    return '<a class="tile lvl-' + level(t) + '" href="#/topic/' + t.id + '"><div class="t">' + esc(t.title) + '</div>' +
      '<div class="m"><span>숙달 ' + pct(mastery(t)) + '%</span>' + (d ? '<span class="due">복습 ' + d + '</span>' : '<span>' + (lastTouched(t) ? ago(lastTouched(t)) : '미학습') + '</span>') + '</div></a>';
  }
  function topicLinks(list, extra) {
    if (!list.length) return '<p class="empty">아직 기록이 없습니다.</p>';
    return '<ul class="plain">' + list.map(function (x) {
      var t = x.t || x;
      return '<li class="row"><a href="#/topic/' + t.id + '">' + esc(t.title) + '</a><span class="spacer"></span><span class="muted small">' + extra(x) + '</span></li>';
    }).join('') + '</ul>';
  }
  function subjectMastery(s) { return avg(TOPICS.filter(function (t) { return t.s === s; }).map(mastery)); }

  // ---------- 홈 ----------
  function cnt(s) { return TOPICS.filter(function (t) { return t.s === s; }).length; }
  function Home() {
    var studied = TOPICS.filter(function (t) { return studiedCount(t); }).length;
    var cuesSeen = Object.keys(S.cues).length;
    var due = totalDue();
    var gaps = S.sessions.filter(function (s) { return s.mode !== 'review'; }).map(function (s) { return s.conf - s.actual; });
    var gapTxt = gaps.length ? (avg(gaps) > 0 ? '+' : '') + Math.round(avg(gaps)) + '%p' : '—';
    var h = '';
    h += '<section class="hero">';
    h += '<div class="card"><h1>아는 것과 안다고 착각하는 것을 구분하는 일반물리(Applied Physics) 학습</h1>' +
      '<p class="muted">오스틴 ACC 초음파(Sonography) 과정의 필수 선수과목 <b>PHYS 1410 Applied Physics</b> 범위를 ' + TOPICS.length + '개 주제(역학·물질·열 ' + cnt('mc') + ', 진동·파동·소리 ' + cnt('wv') + ', 전기·빛·초음파 연결 ' + cnt('ea') + ')의 코넬 노트로 정리했습니다. 공식 암기가 아니라 <b>왜 그런지, 무엇이 무엇을 결정하는지, 어떤 원리를 먼저 쓰는지, 어디서 오개념에 빠지는지</b>를 설명할 수 있는지 점검하세요. 물리 용어는 미국 강의에 맞춰 영어를 함께 적었고, 초음파 물리(SPI)로 이어지는 다리를 곳곳에 놓았습니다.</p>' +
      '<div class="loop"><span>예측</span><b>→</b><span>회상</span><b>→</b><span>채점</span><b>→</b><span>보정</span><b>→</b><span>풀이 연습</span><b>→</b><span>함정 점검</span><b>→</b><span>간격 복습</span></div>' +
      '<div class="row mt"><a class="btn primary" href="#/review">' + (due ? '오늘 복습 ' + due + '문항' : '복습·퀴즈 시작') + '</a>' +
      '<a class="btn" href="#/topic/' + pickNext().id + '">다음 주제 학습</a><a class="btn" href="#/guide">사용법</a></div></div>';
    h += '<div class="card"><div class="grid g2">' +
      stat(studied + '/' + TOPICS.length, '학습한 주제') + stat(cuesSeen + '/' + TOTAL_CUES, '점검한 단서 문항') +
      stat(due, '지금 복습할 문항') + stat(gapTxt, '평균 보정 오차(예상−실제)') + stat(Object.keys(S.probs).length + '/' + TOTAL_PROBS, '푼 풀이 문제') + stat(Object.keys(S.traps).length + '/' + TOTAL_TRAPS, '점검한 함정') + '</div>' +
      '<p class="small muted mt">보정 오차가 + 이면 과신, − 이면 과소평가 경향입니다.</p></div>';
    h += '</section>';

    h += '<section class="grid g2 mt">';
    h += '<div class="card"><h2>약점 주제</h2>' + topicLinks(weakTopics(5), function (t) { return '숙달 ' + pct(mastery(t)) + '%'; }) + '</div>';
    var ov = overTopics(5);
    h += '<div class="card"><h2>' + (ov.length ? '과신 주의 주제' : '오래 안 본 주제') + '</h2>' +
      (ov.length ? topicLinks(ov, function (x) { return '+' + Math.round(x.g) + '%p'; }) : topicLinks(staleTopics(5), function (t) { return ago(lastStudied(t)); })) + '</div>';
    h += '</section>';

    SK.forEach(function (s) {
      h += '<div class="subj-head"><span class="tag ' + s + '">' + SUBJ[s] + '</span><h2 style="margin:0">' + SUBJ[s] + '</h2><span class="spacer"></span><span class="muted small">평균 숙달 ' + pct(subjectMastery(s)) + '%</span></div>';
      AREAS[s].forEach(function (a) {
        var ts = TOPICS.filter(function (t) { return t.s === s && t.area === a; });
        h += '<div class="area"><h3>' + esc(a) + ' · ' + ts.length + '</h3><div class="tiles">' + ts.map(tile).join('') + '</div></div>';
      });
    });
    app.innerHTML = h;
  }
  function stat(v, l) { return '<div><div class="stat">' + esc(v) + '</div><div class="stat-label">' + esc(l) + '</div></div>'; }
  function pickNext() {
    var un = TOPICS.filter(function (t) { return !lastTouched(t); });
    return un[0] || weakTopics(1)[0] || TOPICS[0];
  }

  // ---------- 주제 목록 ----------
  var listState = { q: '', s: 'all', sort: 'def' };
  function List() {
    app.innerHTML = '<h1>주제 목록</h1>' +
      '<div class="list-filters"><input type="search" id="q" placeholder="주제·키워드·영어 용어 검색 (예: domain, 외근, 로그, matrix, 데시벨)" value="' + esc(listState.q) + '">' +
      '<div class="seg" id="seg">' + [['all', '전체'], ['mc', '역학·물질·열'], ['wv', '진동·파동·소리'], ['ea', '전기·빛·초음파']].map(function (x) { return '<button type="button" data-act="seg" data-v="' + x[0] + '" class="' + (listState.s === x[0] ? 'on' : '') + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      '<select id="sort"><option value="def">기본 순서</option><option value="weak">숙달 낮은 순</option><option value="stale">오래 안 본 순</option><option value="due">복습 많은 순</option></select></div>' +
      '<div class="card tlist" id="tl"></div>';
    document.getElementById('sort').value = listState.sort;
    function draw() {
      var q = norm(listState.q);
      var ts = TOPICS.filter(function (t) {
        if (listState.s !== 'all' && t.s !== listState.s) return false;
        if (!q) return true;
        var hay = norm([t.title, t.area, t.kw.join(' '), t.sum, t.cues.map(function (c) { return c[0]; }).join(' '), (t.terms || []).map(function (x) { return x.en + ' ' + x.ko; }).join(' ')].join(' '));
        return hay.indexOf(q) >= 0;
      });
      if (listState.sort === 'weak') ts.sort(function (a, b) { return mastery(a) - mastery(b); });
      if (listState.sort === 'stale') ts.sort(function (a, b) { return lastTouched(a) - lastTouched(b); });
      if (listState.sort === 'due') ts.sort(function (a, b) { return dueList(b).length - dueList(a).length; });
      document.getElementById('tl').innerHTML = ts.length ? ts.map(function (t) {
        var d = dueList(t).length;
        return '<div class="li"><div>' + tag(t) + ' <a href="#/topic/' + t.id + '">' + esc(t.title) + '</a><div class="small muted">' + esc(t.area) + ' · 단서 ' + t.cues.length + ' · 풀이 ' + t.probs.length + ' · 함정 ' + t.traps.length + (d ? ' · <span style="color:var(--bad)">복습 ' + d + '</span>' : '') + '</div></div>' +
          bar(mastery(t)) + '<div class="small muted" style="text-align:right">' + pct(mastery(t)) + '%</div></div>';
      }).join('') : '<p class="empty">검색 결과가 없습니다.</p>';
    }
    view.input = function (el) { if (el.id === 'q') { listState.q = el.value; draw(); } };
    view.change = function (el) { if (el.id === 'sort') { listState.sort = el.value; draw(); } };
    view.on.seg = function (el) {
      listState.s = el.getAttribute('data-v');
      document.querySelectorAll('#seg button').forEach(function (b) { b.classList.toggle('on', b === el); });
      draw();
    };
    draw();
  }

  // ---------- 주제(코넬 노트) ----------
  function tabs(t, on) {
    return '<nav class="tabs">' +
      '<a href="#/topic/' + t.id + '" class="' + (on === 'note' ? 'on' : '') + '">코넬 노트</a>' +
      '<a href="#/topic/' + t.id + '/recall" class="' + (on === 'recall' ? 'on' : '') + '">회상 점검</a>' +
      '<a href="#/topic/' + t.id + '/probs" class="' + (on === 'probs' ? 'on' : '') + '">풀이 연습</a>' +
      '<a href="#/topic/' + t.id + '/traps" class="' + (on === 'traps' ? 'on' : '') + '">함정 점검</a>' +
      '<a href="#/topic/' + t.id + '/essay" class="' + (on === 'essay' ? 'on' : '') + '">답안 연습</a></nav>';
  }
  function head(t) {
    return '<div class="crumbs">' + tag(t) + ' ' + esc(t.area) + '</div><h1>' + esc(t.title) + '</h1>' +
      '<div>' + t.kw.map(function (k) { return '<span class="chip">' + esc(k) + '</span>'; }).join('') + '</div>';
  }
  var coverNotes = false;
  function Topic(t) {
    S.seen[t.id] = now(); saveSoon();
    var d = dueList(t).length, ls = lastStudied(t), gap = topicGap(t);
    var h = head(t) + tabs(t, 'note');
    h += '<div class="topic-side">' +
      mini(pct(mastery(t)) + '%', '숙달도 (' + studiedCount(t) + '/' + t.cues.length + ' 점검)') +
      mini(d ? d + '문항' : nextDueText(t), '복습') +
      mini(ago(ls), '마지막 회상') +
      mini(gap === null ? '—' : (gap > 0 ? '+' : '') + Math.round(gap) + '%p', '보정 오차') +
      mini(probRate(t) === null ? '—' : pct(probRate(t)) + '%', '풀이 정답 (' + probDone(t) + '/' + t.probs.length + ')') +
      mini(trapRate(t) === null ? '—' : pct(trapRate(t)) + '%', '함정 발견 (' + trapDone(t) + '/' + t.traps.length + ')') + '</div>';
    if (!ls) h += '<div class="warn-box mb">처음이라면 노트를 읽기 전에 <a href="#/topic/' + t.id + '/recall">회상 점검</a>으로 지금 아는 만큼을 먼저 확인해 보세요. 모르는 상태를 확인하고 읽으면 더 오래 남습니다.</div>';
    h += '<section class="cornell">';
    h += '<div class="cue-col"><div class="row" style="margin-bottom:8px"><div class="col-title" style="margin:0">단서 · 질문</div><span class="spacer"></span>' +
      '<button class="btn sm" data-act="cover" type="button">' + (coverNotes ? '노트 보이기' : '노트 가리기') + '</button></div>' +
      '<ol class="cue-list">' + t.cues.map(function (c, i) {
        var st = cueState(t, i);
        return '<li><button class="cue-q" type="button" data-act="cue" data-i="' + i + '">' + esc(c[0]) + '</button>' +
          '<div class="cue-a" id="ca' + i + '" hidden>' + inline(c[1]) +
          '<div class="grades">' + [0, 1, 2].map(function (g) { return '<button class="btn sm g' + g + '" type="button" data-act="cg" data-i="' + i + '" data-g="' + g + '">' + GRADE_LABEL[g] + '</button>'; }).join('') + '</div></div>' +
          (st ? '<div class="cue-hint">상자 ' + st.box + '/5 · ' + GRADE_LABEL[st.hist[st.hist.length - 1].g] + ' · ' + ago(st.last) + '</div>' : '') + '</li>';
      }).join('') + '</ol><p class="cue-hint">질문을 보고 먼저 답을 떠올린 다음 눌러서 확인하고, 스스로 채점하세요.</p></div>';
    h += '<div class="note-col"><div class="col-title">노트</div><div id="notes">' + (coverNotes ? covered() : '<div class="md">' + md(t.notes, t.runs) + '</div>' + termsHTML(t)) + '</div></div>';
    h += '<div class="sum-col"><div class="col-title">요약</div>' +
      '<label class="small muted" for="memo">내 말로 3문장 요약 (자동 저장)</label>' +
      '<textarea id="memo" placeholder="노트를 덮고, 핵심을 내 말로 써 보세요.">' + esc(S.memos[t.id] || '') + '</textarea>' +
      '<details class="mt"><summary>모범 요약 보기</summary><p>' + inline(t.sum) + '</p></details></div>';
    h += '</section>';
    if (t.rel && t.rel.length) h += '<div class="mt"><span class="muted small">관련 주제 </span>' + t.rel.filter(function (r) { return BY[r]; }).map(function (r) { return '<a class="chip" href="#/topic/' + r + '">' + esc(BY[r].title) + '</a>'; }).join('') + '</div>';
    h += pager(t);
    app.innerHTML = h;
    view.on.cue = function (el) {
      var a = document.getElementById('ca' + el.getAttribute('data-i'));
      a.hidden = !a.hidden;
    };
    view.on.cg = function (el) {
      var i = +el.getAttribute('data-i'), g = +el.getAttribute('data-g');
      grade(t, i, g); save();
      el.parentNode.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b === el); });
      toast('Q' + (i + 1) + ' ' + GRADE_LABEL[g] + ' 기록 · 다음 복습 ' + inDays(cueState(t, i).due));
    };
    view.on.copy = copyCode;
    view.on.cover = function (el) {
      coverNotes = !coverNotes;
      document.getElementById('notes').innerHTML = coverNotes ? covered() : '<div class="md">' + md(t.notes, t.runs) + '</div>' + termsHTML(t);
      el.textContent = coverNotes ? '노트 보이기' : '노트 가리기';
    };
    view.input = function (el) { if (el.id === 'memo') { S.memos[t.id] = el.value; saveSoon(); } };
  }
  function covered() { return '<div class="covered"><div><b>노트를 가렸습니다</b><br>왼쪽 질문마다 답을 소리 내어 설명해 본 뒤 눌러서 확인하세요.</div></div>'; }
  function mini(v, l) { return '<div class="mini"><div class="v">' + esc(v) + '</div><div class="l">' + esc(l) + '</div></div>'; }
  function nextDueText(t) {
    var m = Infinity;
    t.cues.forEach(function (_, i) { var c = cueState(t, i); if (c && c.due < m) m = c.due; });
    return m === Infinity ? '예정 없음' : inDays(m);
  }
  function pager(t) {
    var p = TOPICS[t.idx - 1], n = TOPICS[t.idx + 1];
    return '<div class="pager">' + (p ? '<a class="btn" href="#/topic/' + p.id + '">← ' + esc(p.title) + '</a>' : '<span></span>') +
      (n ? '<a class="btn" href="#/topic/' + n.id + '">' + esc(n.title) + ' →</a>' : '<span></span>') + '</div>';
  }

  // ---------- 영어 용어·풀이·함정 공통 ----------
  function termsHTML(t) {
    if (!t.terms || !t.terms.length) return '';
    return '<div class="md terms"><h3>영어 물리 용어 (미국 강의·WebAssign·SPI 표현)</h3><div class="tbl"><table><thead><tr><th>English</th><th>한국어</th><th>설명</th></tr></thead><tbody>' +
      t.terms.map(function (x) { return '<tr><td><b>' + esc(x.en) + '</b></td><td>' + esc(x.ko) + '</td><td>' + inline(x.d) + '</td></tr>'; }).join('') + '</tbody></table></div></div>';
  }
  function copyCode(el) {
    var pre = el.closest('.pyblk').querySelector('pre.code');
    var txt = pre ? pre.textContent : '';
    function ok() { toast('코드를 복사했습니다'); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, function () { toast('복사하지 못했습니다'); });
    else { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (e) {} ta.remove(); }
  }
  function pk(t, k) { return t.id + '#' + k; }
  function probState(t, k) { return S.probs[pk(t, k)] || null; }
  function probDone(t) { return t.probs.filter(function (_, k) { return probState(t, k); }).length; }
  function probRate(t) {
    var r = t.probs.map(function (_, k) { return probState(t, k); }).filter(Boolean);
    return r.length ? avg(r.map(function (x) { return x.ok ? 1 : 0; })) : null;
  }
  function trapState(t, k) { return S.traps[pk(t, k)] || null; }
  function trapDone(t) { return t.traps.filter(function (_, k) { return trapState(t, k); }).length; }
  function trapRate(t) {
    var r = t.traps.map(function (_, k) { return trapState(t, k); }).filter(Boolean);
    return r.length ? avg(r.map(function (x) { return x.ok ? 1 : 0; })) : null;
  }
  function allProbHist() { var r = []; Object.keys(S.probs).forEach(function (k) { (S.probs[k].hist || []).forEach(function (h) { r.push(h); }); }); return r; }
  function allTrapHist() { var r = []; Object.keys(S.traps).forEach(function (k) { (S.traps[k].hist || []).forEach(function (h) { r.push(h); }); }); return r; }
  function record(store, key, ok, extra) {
    var c = store[key] || { hist: [] };
    var h = { t: now(), ok: ok ? 1 : 0 };
    for (var k in extra) h[k] = extra[k];
    c.ok = !!ok; c.last = now(); c.hist.push(h);
    if (c.hist.length > 30) c.hist = c.hist.slice(-30);
    store[key] = c;
  }

  // ---------- 풀이 연습 ----------
  function Probs(t) {
    S.seen[t.id] = now(); saveSoon();
    var P = t.probs.map(function () { return { step: 0, sure: null, open: false }; });
    function one(p, k) {
      var st = P[k], rec = probState(t, k);
      var h = '<div class="card prob" id="pb' + k + '"><div class="row"><span class="lvl l' + p.lvl + '">' + LVL[p.lvl] + '</span><b>문제 ' + (k + 1) + '</b><span class="spacer"></span>' +
        (rec ? '<span class="small ' + (rec.ok ? 'okc' : 'badc') + '">' + (rec.ok ? '최근 맞음' : '최근 틀림') + ' · ' + ago(rec.last) + ' · ' + rec.hist.length + '회</span>' : '<span class="small muted">미풀이</span>') + '</div>' +
        '<div class="pq">' + inline(p.q) + '</div>' +
        '<textarea class="pans" data-k="' + k + '" placeholder="풀이와 답을 직접 써 보세요 (저장되지 않음)"></textarea>';
      if (st.sure === null && !st.open) {
        h += '<div class="row small"><span class="muted">답을 확인하기 전에, 맞혔다고 확신하나요?</span><button class="btn sm" data-act="psure" data-k="' + k + '" data-v="1" type="button">확신 있음</button><button class="btn sm" data-act="psure" data-k="' + k + '" data-v="0" type="button">확신 없음</button>' +
          '<span class="spacer"></span><button class="btn sm" data-act="phint" data-k="' + k + '" type="button">힌트: 다음 단계 (' + st.step + '/' + p.steps.length + ')</button></div>';
      } else if (!st.open) {
        h += '<div class="row"><button class="btn primary sm" data-act="popen" data-k="' + k + '" type="button">풀이·답 확인</button><button class="btn sm" data-act="phint" data-k="' + k + '" type="button">힌트: 다음 단계 (' + st.step + '/' + p.steps.length + ')</button></div>';
      }
      var shown = st.open ? p.steps.length : st.step;
      if (shown) h += '<ol class="psteps">' + p.steps.slice(0, shown).map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ol>';
      if (st.open) {
        h += '<div class="pansw"><b>답</b> ' + inline(p.ans) + '</div>' +
          '<details class="mt"><summary class="small">파이썬 검산 코드 (빌드 때 실행해 답을 확인함)</summary><div class="pyblk"><div class="pyhead"><span>Python</span><button class="btn sm" type="button" data-act="copy">복사</button></div><pre class="code">' + esc(p.py) + '</pre></div></details>' +
          (st.graded ? '<p class="small muted">기록했습니다' + (st.sure !== null ? ' · 판단: ' + (st.sure ? '확신 있음' : '확신 없음') : '') + (st.hintUsed ? ' · 힌트 ' + st.hintUsed + '단계 사용' : '') + '</p>' :
          '<div class="row mt"><span class="small muted">스스로 채점:</span><button class="btn sm g2" data-act="pg" data-k="' + k + '" data-v="1" type="button">맞음</button><button class="btn sm g0" data-act="pg" data-k="' + k + '" data-v="0" type="button">틀림</button></div>');
      }
      return h + '</div>';
    }
    function draw() {
      var r = probRate(t);
      var h = head(t) + tabs(t, 'probs');
      h += '<p class="muted">문제를 먼저 직접 풀고, 답을 보기 전에 <b>확신</b>을 고르세요. 막히면 힌트로 한 단계씩 엽니다. 힌트 없이 맞힌 문제가 진짜 아는 문제입니다.' +
        (r !== null ? ' <b>이 주제 풀이 정답률 ' + pct(r) + '%</b> (' + probDone(t) + '/' + t.probs.length + ')' : '') + '</p>';
      h += t.probs.map(one).join('');
      h += pager(t);
      app.innerHTML = h;
    }
    function redraw(k) { var el = document.getElementById('pb' + k); var ta = el.querySelector('textarea'); var v = ta ? ta.value : ''; var d = document.createElement('div'); d.innerHTML = one(t.probs[k], k); el.replaceWith(d.firstChild); var nt = document.getElementById('pb' + k).querySelector('textarea'); if (nt) nt.value = v; }
    view.on.psure = function (el) { var k = +el.getAttribute('data-k'); P[k].sure = +el.getAttribute('data-v'); redraw(k); };
    view.on.phint = function (el) { var k = +el.getAttribute('data-k'), st = P[k]; if (st.step < t.probs[k].steps.length) { st.step++; st.hintUsed = st.step; } if (st.step >= t.probs[k].steps.length) st.open = true; redraw(k); };
    view.on.popen = function (el) { var k = +el.getAttribute('data-k'); P[k].open = true; redraw(k); };
    view.on.pg = function (el) {
      var k = +el.getAttribute('data-k'), ok = +el.getAttribute('data-v'), st = P[k];
      var ex = { h: st.hintUsed || 0 }; if (st.sure === 0 || st.sure === 1) ex.c = st.sure;
      record(S.probs, pk(t, k), ok, ex); save(); st.graded = true; redraw(k);
      toast('문제 ' + (k + 1) + ' ' + (ok ? '맞음' : '틀림') + ' 기록');
    };
    view.on.copy = copyCode;
    draw();
  }

  // ---------- 함정 점검 ----------
  function Traps(t) {
    S.seen[t.id] = now(); saveSoon();
    var O = t.traps.map(function () { return { open: false, graded: false }; });
    function one(p, k) {
      var st = O[k], rec = trapState(t, k);
      var h = '<div class="card trap" id="tp' + k + '"><div class="row"><b>함정 ' + (k + 1) + '</b><span class="spacer"></span>' +
        (rec ? '<span class="small ' + (rec.ok ? 'okc' : 'badc') + '">' + (rec.ok ? '최근 찾음' : '최근 못 찾음') + ' · ' + ago(rec.last) + '</span>' : '<span class="small muted">미점검</span>') + '</div>' +
        '<div class="wrong"><div class="small muted">어느 학생의 풀이</div>' + inline(p.wrong) + '</div>' +
        '<textarea class="pans" placeholder="어디가, 왜 틀렸는지 먼저 써 보세요 (저장되지 않음)"></textarea>';
      if (!st.open) h += '<button class="btn primary sm" data-act="topen" data-k="' + k + '" type="button">오류 확인</button>';
      else {
        h += '<div class="why"><b>무엇이 틀렸나</b><br>' + inline(p.why) + '</div><div class="fix"><b>바른 방법</b><br>' + inline(p.fix) + '</div>';
        if (p.py) h += '<details class="mt"><summary class="small">파이썬 검산 코드</summary><div class="pyblk"><div class="pyhead"><span>Python</span><button class="btn sm" type="button" data-act="copy">복사</button></div><pre class="code">' + esc(p.py) + '</pre></div></details>';
        h += st.graded ? '<p class="small muted">기록했습니다</p>' : '<div class="row mt"><span class="small muted">오류를 스스로 찾았나요?</span><button class="btn sm g2" data-act="tg" data-k="' + k + '" data-v="1" type="button">찾음</button><button class="btn sm g0" data-act="tg" data-k="' + k + '" data-v="0" type="button">못 찾음</button></div>';
      }
      return h + '</div>';
    }
    function draw() {
      var r = trapRate(t);
      var h = head(t) + tabs(t, 'traps');
      h += '<p class="muted">시험에서 잃는 점수의 대부분은 몰라서가 아니라 익숙한 실수에서 나옵니다. 그럴듯한 틀린 풀이를 보고 <b>어디가 왜 틀렸는지</b> 먼저 말해 본 뒤 확인하세요.' +
        (r !== null ? ' <b>이 주제 함정 발견율 ' + pct(r) + '%</b>' : '') + '</p>';
      h += t.traps.map(one).join('') + pager(t);
      app.innerHTML = h;
    }
    function redraw(k) { var el = document.getElementById('tp' + k); var ta = el.querySelector('textarea'); var v = ta ? ta.value : ''; var d = document.createElement('div'); d.innerHTML = one(t.traps[k], k); el.replaceWith(d.firstChild); var nt = document.getElementById('tp' + k).querySelector('textarea'); if (nt) nt.value = v; }
    view.on.topen = function (el) { var k = +el.getAttribute('data-k'); O[k].open = true; redraw(k); };
    view.on.tg = function (el) { var k = +el.getAttribute('data-k'), ok = +el.getAttribute('data-v'); record(S.traps, pk(t, k), ok, {}); save(); O[k].graded = true; redraw(k); toast('함정 ' + (k + 1) + ' ' + (ok ? '찾음' : '못 찾음') + ' 기록'); };
    view.on.copy = copyCode;
    draw();
  }

  // ---------- 회상 점검 ----------
  function Recall(t) {
    var R = { phase: 'pre', conf: 60, i: 0, shown: false, g: [], tries: [] };
    function draw() {
      var h = head(t) + tabs(t, 'recall');
      if (R.phase === 'pre') {
        h += '<div class="card predict"><h2>1단계 · 예측</h2><p>노트를 보지 않고 단서 질문 ' + t.cues.length + '개에 답합니다. 시작 전에, 몇 %를 맞힐 수 있을지 예상해 보세요. 예상과 실제의 차이가 당신의 <b>보정 오차</b>입니다.</p>' +
          '<div class="val" id="cv">' + R.conf + '%</div><input type="range" id="conf" min="0" max="100" step="5" value="' + R.conf + '" aria-label="예상 정답률">' +
          '<div class="row small muted"><span>전혀 모름</span><span class="spacer"></span><span>완벽히 앎</span></div>' +
          '<div class="row mt"><button class="btn primary" data-act="start" type="button">회상 시작</button></div></div>';
      } else if (R.phase === 'q') {
        var c = t.cues[R.i];
        h += '<div class="small muted">문항 ' + (R.i + 1) + ' / ' + t.cues.length + ' · 예상 ' + R.conf + '%</div><div class="progress"><i style="width:' + pct(R.i / t.cues.length) + '%"></i></div>';
        h += '<div class="rc-item"><div class="rc-q"><b>Q' + (R.i + 1) + '.</b> ' + esc(c[0]) + '</div>' +
          '<textarea id="try" placeholder="먼저 떠올린 답을 적어 보세요 (선택). 적어 보면 착각을 더 잘 잡아냅니다.">' + esc(R.tries[R.i] || '') + '</textarea>' +
          (R.shown ? '<div class="rc-a"><b>모범 답</b><br>' + inline(c[1]) + '</div><div class="grades">' +
            [0, 1, 2].map(function (g) { return '<button class="btn g' + g + '" type="button" data-act="g" data-g="' + g + '">' + GRADE_LABEL[g] + ' <span class="kbd">' + (g + 1) + '</span></button>'; }).join('') + '</div>' :
            '<div class="row mt"><button class="btn primary" type="button" data-act="show">답 확인 <span class="kbd">Space</span></button></div>') + '</div>';
        h += '<p class="small muted">채점 기준: <b>기억</b> 핵심을 빠짐없이 말함 · <b>애매</b> 일부만 또는 확신 없이 맞힘 · <b>모름</b> 떠올리지 못함</p>';
      } else {
        var actual = Math.round((R.g.filter(function (g) { return g === 2; }).length + 0.5 * R.g.filter(function (g) { return g === 1; }).length) / R.g.length * 100);
        var v = verdict(R.conf - actual);
        h += '<div class="card"><h2>결과 · 보정</h2><div class="result-big">' + stat(R.conf + '%', '예상') + stat(actual + '%', '실제') + stat((R.conf - actual > 0 ? '+' : '') + (R.conf - actual) + '%p', '보정 오차') + '</div>' +
          '<div class="verdict ' + v.cls + '">' + esc(v.text) + '</div>';
        h += '<h3 class="mt">문항별 결과</h3><ul class="plain">' + t.cues.map(function (c, i) {
          return '<li class="row"><span>' + esc(c[0]) + '</span><span class="spacer"></span><span class="chip ' + (R.g[i] === 2 ? 'hit' : R.g[i] === 0 ? 'miss' : '') + '">' + GRADE_LABEL[R.g[i]] + '</span></li>';
        }).join('') + '</ul>';
        h += '<h3 class="mt">성찰</h3><p class="small muted">무엇을 안다고 착각했나요? 다음엔 무엇을 다르게 공부할까요?</p><textarea id="refl" placeholder="예: 캐시 주소 분할은 안다고 생각했는데 인덱스 비트 계산을 틀렸다. 계산 예제를 직접 풀어 보자."></textarea>' +
          '<div class="row mt"><button class="btn primary" data-act="refl" type="button">성찰 저장</button><a class="btn" href="#/topic/' + t.id + '">노트 다시 보기</a><a class="btn" href="#/topic/' + t.id + '/essay">답안 연습</a><button class="btn" data-act="again" type="button">다시 점검</button></div>';
        var prev = (S.reflections[t.id] || []).slice(-3).reverse();
        if (prev.length) h += '<h3 class="mt">지난 성찰</h3><ul class="plain">' + prev.map(function (r) { return '<li><span class="small muted">' + ago(r.t) + '</span><br>' + inline(r.text) + '</li>'; }).join('') + '</ul>';
        h += '</div>';
      }
      app.innerHTML = h;
      if (R.phase === 'q' && !R.shown) { var ta = document.getElementById('try'); if (ta && window.innerWidth > 860) ta.focus(); }
    }
    function finish() {
      var actual = Math.round((R.g.filter(function (g) { return g === 2; }).length + 0.5 * R.g.filter(function (g) { return g === 1; }).length) / R.g.length * 100);
      S.sessions.push({ t: now(), topic: t.id, conf: R.conf, actual: actual, mode: 'recall' });
      if (S.sessions.length > 500) S.sessions = S.sessions.slice(-500);
      save();
    }
    function doGrade(g) {
      R.g[R.i] = g; grade(t, R.i, g, null);
      R.i++; R.shown = false;
      if (R.i >= t.cues.length) { R.phase = 'res'; finish(); } else save();
      draw();
    }
    view.input = function (el) {
      if (el.id === 'conf') { R.conf = +el.value; document.getElementById('cv').textContent = R.conf + '%'; }
      if (el.id === 'try') R.tries[R.i] = el.value;
    };
    view.on.start = function () { R.phase = 'q'; draw(); };
    view.on.show = function () { R.shown = true; draw(); };
    view.on.g = function (el) { doGrade(+el.getAttribute('data-g')); };
    view.on.again = function () { R = { phase: 'pre', conf: R.conf, i: 0, shown: false, g: [], tries: [] }; draw(); };
    view.on.refl = function () {
      var v = document.getElementById('refl').value.trim();
      if (!v) { toast('성찰 내용을 적어 주세요'); return; }
      (S.reflections[t.id] = S.reflections[t.id] || []).push({ t: now(), text: v });
      save(); toast('성찰을 저장했습니다'); draw();
    };
    view.key = function (e) {
      if (R.phase !== 'q') return;
      if (!R.shown && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); R.shown = true; draw(); }
      else if (R.shown && /^[123]$/.test(e.key)) doGrade(+e.key - 1);
    };
    draw();
  }

  // ---------- 답안 연습 ----------
  function kwHit(kw, text) {
    var n = norm(text);
    var alts = String(kw).split(/[()\/]/).map(norm).filter(function (x) { return x.length >= 2; });
    if (!alts.length) alts = [norm(kw)];
    return alts.some(function (a) { return n.indexOf(a) >= 0; });
  }
  var RUBRIC = ['구조: 개요-본론-결론 흐름과 분량 균형', '정확성: 정의·원리·수치가 정확함', '키워드·도식: 핵심 용어와 표·그림 활용', '차별화: 최신 동향·실무 사례·자기 견해'];
  function Essay(t) {
    var E = t.essay;
    var D = S.drafts[t.id] || { intro: '', body: '', concl: '' };
    var Z = { mode: 25, secs: 0, run: false, graded: false, pre: 60, self: [0, 0, 0, 0] };
    var tick = null;
    function timerTxt() {
      var left = Z.mode * 60 - Z.secs, neg = left < 0; left = Math.abs(left);
      return (neg ? '+' : '') + String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0');
    }
    function draw() {
      var h = head(t) + tabs(t, 'essay');
      h += '<div class="card"><div class="small muted">개념 설명형 서술 문제 (원리·판단·검산을 말로 설명)</div><div class="essay-q">' + esc(E.q) + '</div>' +
        '<div class="row mt"><select id="mode" style="width:auto"><option value="10">단답형 10분</option><option value="25">서술형 25분</option></select>' +
        '<span class="timer' + (Z.secs > Z.mode * 60 ? ' over' : '') + '" id="tm">' + timerTxt() + '</span>' +
        '<button class="btn sm" data-act="tgl" type="button">' + (Z.run ? '일시정지' : '타이머 시작') + '</button><button class="btn sm" data-act="rst" type="button">초기화</button></div>' +
        '<p class="small muted">답안지에 쓰듯 도입(정의·무엇을 묻는가) → 전개(원리·풀이 절차·예시·흔한 실수) → 결론(판단 기준·검산) 순서로 씁니다. 초안은 자동 저장됩니다.</p></div>';
      h += '<div class="card mt essay-sec">' +
        '<label for="e-intro">1. 개요</label><textarea id="e-intro" placeholder="정의, 이 개념이 필요한 이유, 영어 용어">' + esc(D.intro) + '</textarea>' +
        '<label for="e-body">2. 본론</label><textarea id="e-body" class="body" placeholder="원리, 풀이 절차, 짧은 예시 계산, 비교, 흔한 실수">' + esc(D.body) + '</textarea>' +
        '<label for="e-concl">3. 결론</label><textarea id="e-concl" placeholder="유형 판별 기준, 검산 방법, 초음파 응용 한 줄">' + esc(D.concl) + '</textarea>';
      if (!Z.graded) {
        h += '<div class="predict mt"><b>채점 전 예측</b> · 모범 답안 키워드를 몇 % 담았다고 생각하나요? <span id="pv" style="font-weight:800;color:var(--accent)">' + Z.pre + '%</span>' +
          '<input type="range" id="pre" min="0" max="100" step="5" value="' + Z.pre + '" aria-label="예상 키워드 커버율"></div>' +
          '<div class="row mt"><button class="btn primary" data-act="grade" type="button">채점하고 모범 답안 보기</button></div>';
      }
      h += '</div>';
      if (Z.graded) h += gradeView();
      var att = (S.essays[t.id] || []).slice().reverse();
      if (att.length) h += '<div class="card mt"><h3>지난 시도</h3><ul class="plain">' + att.slice(0, 8).map(function (a) {
        return '<li class="row"><span>' + ago(a.t) + '</span><span class="spacer"></span><span class="small muted">키워드 ' + a.kwHit + '/' + a.kwTotal + ' · 자기평가 ' + (a.self ? avg(a.self).toFixed(1) : '—') + '/5 · ' + Math.round(a.secs / 60) + '분 · ' + a.len + '자</span></li>';
      }).join('') + '</ul></div>';
      app.innerHTML = h;
      document.getElementById('mode').value = String(Z.mode);
    }
    function text() { return [D.intro, D.body, D.concl].join('\n'); }
    function gradeView() {
      var tx = text(), hits = E.kw.filter(function (k) { return kwHit(k, tx); });
      var cov = Math.round(hits.length / E.kw.length * 100);
      var v = verdict(Z.pre - cov);
      var h = '<div class="card mt"><h2>채점</h2><div class="result-big">' + stat(Z.pre + '%', '예상 커버율') + stat(cov + '%', '실제 키워드 커버율') + stat(tx.replace(/\s/g, '').length + '자', '분량') + '</div>' +
        '<div class="verdict ' + v.cls + '">' + esc(v.text) + '</div>' +
        '<h3 class="mt">키워드</h3><div>' + E.kw.map(function (k) { return '<span class="chip ' + (kwHit(k, tx) ? 'hit' : 'miss') + '">' + esc(k) + '</span>'; }).join('') + '</div>' +
        '<p class="small muted">자동 키워드 확인은 글자 일치만 봅니다. 같은 뜻을 다른 말로 썼다면 자기평가에 반영하세요.</p>';
      h += '<h3 class="mt">모범 답안 구성</h3><div class="outline"><p><b>1. 개요</b><br>' + inline(E.intro) + '</p><p><b>2. 본론</b></p><ol>' + E.body.map(function (b) { return '<li>' + inline(b) + '</li>'; }).join('') + '</ol><p><b>3. 결론</b><br>' + inline(E.concl) + '</p></div>';
      h += '<h3 class="mt">자기평가 (1~5)</h3>' + RUBRIC.map(function (r, i) {
        return '<div class="rubric-row"><span class="n">' + esc(r) + '</span><span class="dots">' + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-act="rb" data-i="' + i + '" data-n="' + n + '" class="' + (Z.self[i] === n ? 'on' : '') + '">' + n + '</button>'; }).join(' ') + '</span></div>';
      }).join('');
      h += '<div class="row mt"><button class="btn primary" data-act="saveatt" type="button">이 시도 저장</button><button class="btn" data-act="regrade" type="button">답안 고치고 다시 채점</button><button class="btn" data-act="clear" type="button">새 답안 쓰기</button></div></div>';
      return h;
    }
    function stopTick() { if (tick) { clearInterval(tick); tick = null; } Z.run = false; }
    view.leave = stopTick;
    view.input = function (el) {
      if (el.id === 'e-intro') D.intro = el.value;
      else if (el.id === 'e-body') D.body = el.value;
      else if (el.id === 'e-concl') D.concl = el.value;
      else if (el.id === 'pre') { Z.pre = +el.value; document.getElementById('pv').textContent = Z.pre + '%'; return; }
      else return;
      S.drafts[t.id] = D; saveSoon();
    };
    view.change = function (el) { if (el.id === 'mode') { Z.mode = +el.value; var tm = document.getElementById('tm'); tm.textContent = timerTxt(); } };
    view.on.tgl = function (el) {
      if (Z.run) { stopTick(); el.textContent = '타이머 시작'; return; }
      Z.run = true; el.textContent = '일시정지';
      tick = setInterval(function () {
        Z.secs++;
        var tm = document.getElementById('tm');
        if (!tm) { stopTick(); return; }
        tm.textContent = timerTxt(); tm.classList.toggle('over', Z.secs > Z.mode * 60);
      }, 1000);
    };
    view.on.rst = function () { stopTick(); Z.secs = 0; draw(); };
    view.on.grade = function () {
      if (!text().trim()) { toast('답안을 먼저 써 보세요'); return; }
      stopTick(); Z.graded = true;
      var tx = text(), cov = Math.round(E.kw.filter(function (k) { return kwHit(k, tx); }).length / E.kw.length * 100);
      S.sessions.push({ t: now(), topic: t.id, conf: Z.pre, actual: cov, mode: 'essay' });
      save(); draw();
    };
    view.on.rb = function (el) { Z.self[+el.getAttribute('data-i')] = +el.getAttribute('data-n'); draw(); };
    view.on.saveatt = function () {
      if (Z.self.some(function (x) { return !x; })) { toast('자기평가 네 항목을 모두 골라 주세요'); return; }
      var tx = text();
      (S.essays[t.id] = S.essays[t.id] || []).push({ t: now(), kwHit: E.kw.filter(function (k) { return kwHit(k, tx); }).length, kwTotal: E.kw.length, self: Z.self.slice(), secs: Z.secs, len: tx.replace(/\s/g, '').length });
      save(); toast('시도를 저장했습니다'); draw();
    };
    view.on.regrade = function () { Z.graded = false; draw(); };
    view.on.clear = function () {
      D = { intro: '', body: '', concl: '' }; S.drafts[t.id] = D; save();
      Z = { mode: Z.mode, secs: 0, run: false, graded: false, pre: 60, self: [0, 0, 0, 0] }; draw();
    };
    draw();
  }

  // ---------- 복습(간격 반복 + 확신 판단) ----------
  function allCards() { var r = []; TOPICS.forEach(function (t) { t.cues.forEach(function (_, i) { r.push([t, i]); }); }); return r; }
  function Review() {
    var Q = null;
    function deck(kind) {
      var all = allCards(), n = now();
      if (kind === 'due') return shuffle(all.filter(function (x) { var c = cueState(x[0], x[1]); return c && c.due <= n; })).slice(0, 40);
      if (kind === 'weak') {
        var w = all.filter(function (x) { var c = cueState(x[0], x[1]); return c && (c.box <= 2 || c.hist[c.hist.length - 1].g < 2); });
        return shuffle(w).sort(function (a, b) { return cueState(a[0], a[1]).box - cueState(b[0], b[1]).box; }).slice(0, 10);
      }
      if (kind === 'new') return all.filter(function (x) { return !cueState(x[0], x[1]); }).slice(0, 10);
      if (SK.indexOf(kind) >= 0) return shuffle(all.filter(function (x) { return x[0].s === kind; })).slice(0, 10);
      return shuffle(all).slice(0, 10);
    }
    function menu() {
      var counts = { due: deck('due').length, weak: deck('weak').length, new: allCards().filter(function (x) { return !cueState(x[0], x[1]); }).length };
      var h = '<h1>복습 · 퀴즈</h1><p class="muted">답을 보기 전에 <b>확신 있음 / 확신 없음</b>을 먼저 고릅니다. 확신했는데 틀린 문항이 바로 착각입니다.</p>';
      h += '<div class="grid g2"><div class="card mode-list"><h2>세트 고르기</h2><div class="grid">' +
        modeBtn('due', '오늘 복습할 문항', counts.due ? counts.due + '문항' : '없음', !counts.due) +
        modeBtn('weak', '약점 집중 10문', counts.weak ? '상자 1~2 또는 최근 오답' : '기록 없음', !counts.weak) +
        modeBtn('new', '아직 안 본 문항 10문', counts.new + '문항 남음', !counts.new) +
        modeBtn('rand', '전체 무작위 10문', TOTAL_CUES + '문항 중') +
        SK.map(function (s) { return modeBtn(s, SUBJ[s] + ' 무작위 10문', ''); }).join('') + '</div></div>';
      h += '<div class="card"><h2>간격 반복 규칙</h2><p class="small">각 문항은 1~5번 상자에 있습니다. <b>기억</b>이면 다음 상자로, <b>애매</b>면 그대로(간격 절반), <b>모름</b>이면 1번 상자로 돌아갑니다.</p>' +
        '<div class="tbl md"><table><thead><tr><th>상자</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead><tbody><tr><td>다음 복습</td><td>1일</td><td>3일</td><td>7일</td><td>14일</td><td>30일</td></tr><tr><td>문항 수</td>' +
        [1, 2, 3, 4, 5].map(function (b) { return '<td>' + Object.keys(S.cues).filter(function (k) { return S.cues[k].box === b; }).length + '</td>'; }).join('') + '</tr></tbody></table></div>' +
        '<p class="small muted mt">단축키: <span class="kbd">Y</span> 확신 있음 · <span class="kbd">N</span> 확신 없음 · <span class="kbd">1</span><span class="kbd">2</span><span class="kbd">3</span> 모름·애매·기억</p></div></div>';
      app.innerHTML = h;
    }
    function modeBtn(k, label, sub, dis) { return '<button class="btn" type="button" data-act="mode" data-k="' + k + '"' + (dis ? ' disabled' : '') + '><span>' + label + '</span><span class="small muted">' + sub + '</span></button>'; }
    function card() {
      var x = Q.cards[Q.i], t = x[0], c = t.cues[x[1]];
      var h = '<div class="flash"><div class="row small muted"><span>' + (Q.i + 1) + ' / ' + Q.cards.length + '</span><span class="spacer"></span><button class="btn sm" data-act="quit" type="button">그만하기</button></div>' +
        '<div class="progress"><i style="width:' + pct(Q.i / Q.cards.length) + '%"></i></div>' +
        '<div class="card fc"><div class="fc-topic">' + tag(t) + ' <a href="#/topic/' + t.id + '">' + esc(t.title) + '</a></div><div class="fc-q">' + esc(c[0]) + '</div>';
      if (Q.sure === null) {
        h += '<div class="fc-actions"><p class="small muted">답을 머릿속으로 떠올린 뒤, 맞힐 자신이 있는지 고르세요.</p><div class="row"><button class="btn primary" data-act="sure" data-v="1" type="button">확신 있음 <span class="kbd">Y</span></button><button class="btn" data-act="sure" data-v="0" type="button">확신 없음 <span class="kbd">N</span></button></div></div>';
      } else {
        h += '<div class="fc-a">' + inline(c[1]) + '</div><div class="fc-actions"><div class="small muted">판단: ' + (Q.sure ? '확신 있음' : '확신 없음') + '</div><div class="grades">' +
          [0, 1, 2].map(function (g) { return '<button class="btn g' + g + '" type="button" data-act="g" data-g="' + g + '">' + GRADE_LABEL[g] + ' <span class="kbd">' + (g + 1) + '</span></button>'; }).join('') + '</div></div>';
      }
      h += '</div></div>';
      app.innerHTML = h;
    }
    function result() {
      var n = Q.log.length;
      var right = Q.log.filter(function (l) { return l.g === 2; }).length, half = Q.log.filter(function (l) { return l.g === 1; }).length;
      var actual = n ? Math.round((right + 0.5 * half) / n * 100) : 0;
      var sure = n ? Math.round(Q.log.filter(function (l) { return l.c === 1; }).length / n * 100) : 0;
      var m = { sr: 0, sw: 0, ur: 0, uw: 0 };
      Q.log.forEach(function (l) { var r = l.g === 2; if (l.c) r ? m.sr++ : m.sw++; else r ? m.ur++ : m.uw++; });
      var illusions = Q.log.filter(function (l) { return l.c === 1 && l.g < 2; });
      var h = '<h1>세트 결과</h1><div class="card"><div class="result-big">' + stat(n + '문항', '푼 문항') + stat(actual + '%', '정답률') + stat(sure + '%', '확신 비율') + '</div>' +
        '<h3 class="mt">메타인지 2×2</h3>' + matrixHTML(m) +
        '<h3 class="mt">착각 문항 (확신했는데 틀림)</h3>' + (illusions.length ? '<ul class="plain">' + illusions.map(function (l) { return '<li><a href="#/topic/' + l.t.id + '">' + esc(l.t.title) + '</a><br><span class="small">' + esc(l.t.cues[l.i][0]) + '</span></li>'; }).join('') + '</ul>' : '<p class="empty">없습니다. 확신과 실제가 잘 맞았습니다.</p>') +
        '<div class="row mt"><button class="btn primary" data-act="menu" type="button">다른 세트</button><a class="btn" href="#/meta">메타인지 대시보드</a></div></div>';
      app.innerHTML = h;
    }
    function doGrade(g) {
      var x = Q.cards[Q.i];
      grade(x[0], x[1], g, Q.sure);
      Q.log.push({ t: x[0], i: x[1], g: g, c: Q.sure });
      Q.i++; Q.sure = null;
      if (Q.i >= Q.cards.length) {
        var n = Q.log.length;
        S.sessions.push({ t: now(), topic: null, conf: Math.round(Q.log.filter(function (l) { return l.c === 1; }).length / n * 100), actual: Math.round((Q.log.filter(function (l) { return l.g === 2; }).length + 0.5 * Q.log.filter(function (l) { return l.g === 1; }).length) / n * 100), mode: 'review' });
        save(); result();
      } else { save(); card(); }
    }
    view.on.mode = function (el) {
      var cards = deck(el.getAttribute('data-k'));
      if (!cards.length) { toast('해당 세트에 문항이 없습니다'); return; }
      Q = { cards: cards, i: 0, sure: null, log: [] }; card();
    };
    view.on.sure = function (el) { Q.sure = +el.getAttribute('data-v'); card(); };
    view.on.g = function (el) { doGrade(+el.getAttribute('data-g')); };
    view.on.quit = function () { if (Q.log.length) result(); else menu(); };
    view.on.menu = function () { Q = null; menu(); };
    view.key = function (e) {
      if (!Q || Q.i >= Q.cards.length) return;
      var k = e.key.toLowerCase();
      if (Q.sure === null && (k === 'y' || k === 'n')) { Q.sure = k === 'y' ? 1 : 0; card(); }
      else if (Q.sure !== null && /^[123]$/.test(k)) doGrade(+k - 1);
    };
    menu();
  }
  function matrixHTML(m) {
    return '<div class="matrix"><div class="h"></div><div class="h">맞음</div><div class="h">틀림·애매</div>' +
      '<div class="h">확신 있음</div><div class="good"><b>' + m.sr + '</b>아는 것</div><div class="bad"><b>' + m.sw + '</b>착각</div>' +
      '<div class="h">확신 없음</div><div class="warn"><b>' + m.ur + '</b>불안한 앎</div><div><b>' + m.uw + '</b>아는 줄 아는 모름</div></div>';
  }

  // ---------- 메타인지 대시보드 ----------
  function Meta() {
    var ss = S.sessions.filter(function (s) { return s.mode !== 'review'; });
    var m = matrix();
    var gaps = ss.map(function (s) { return s.conf - s.actual; });
    var h = '<h1>메타인지 대시보드</h1><p class="muted">기억한 양보다 <b>내 판단이 얼마나 정확한지</b>를 봅니다. 예상과 실제가 같아질수록 시험장에서 시간을 어디에 쓸지 정확히 고를 수 있습니다.</p>';
    h += '<div class="grid g4">' + [
      stat(ss.length, '예측 세션 수'),
      stat(gaps.length ? (avg(gaps) > 0 ? '+' : '') + Math.round(avg(gaps)) + '%p' : '—', '평균 보정 오차'),
      stat(gaps.length ? Math.round(avg(gaps.map(Math.abs))) + '%p' : '—', '평균 절대 오차'),
      stat(m.acc === null ? '—' : pct(m.acc) + '%', '확신 판단 정확도')
    ].map(function (x) { return '<div class="card">' + x + '</div>'; }).join('') + '</div>';
    h += '<div class="grid g2 mt"><div class="card"><h2>보정 그래프</h2><p class="small muted">점이 대각선 아래에 있으면 과신(예상 &gt; 실제), 위에 있으면 과소평가입니다.</p>' + scatter(ss) + '</div>';
    h += '<div class="card"><h2>확신 판단 2×2</h2><p class="small muted">복습에서 답을 보기 전에 고른 확신과 실제 결과입니다. 정확도 = (아는 것 + 아는 줄 아는 모름) / 전체</p>' + matrixHTML(m) +
      '<p class="small muted mt">착각(확신했는데 틀림)이 많으면 읽기만 하고 넘어간 주제입니다. 회상 점검과 답안 연습으로 다시 확인하세요.</p></div></div>';
    var ph = allProbHist(), th2 = allTrapHist();
    var pm = { sr: 0, sw: 0, ur: 0, uw: 0 };
    ph.forEach(function (x) { if (x.c !== 0 && x.c !== 1) return; if (x.c === 1) x.ok ? pm.sr++ : pm.sw++; else x.ok ? pm.ur++ : pm.uw++; });
    var weakP = TOPICS.filter(function (t) { return probRate(t) !== null; }).sort(function (a, b) { return probRate(a) - probRate(b); }).slice(0, 6);
    var weakT = TOPICS.filter(function (t) { return trapRate(t) !== null; }).sort(function (a, b) { return trapRate(a) - trapRate(b); }).slice(0, 6);
    h += '<div class="grid g4 mt">' + [
      stat(Object.keys(S.probs).length + '/' + TOTAL_PROBS, '푼 풀이 문제'),
      stat(ph.length ? pct(avg(ph.map(function (x) { return x.ok; }))) + '%' : '—', '풀이 정답률(전체 시도)'),
      stat(ph.length ? pct(ph.filter(function (x) { return x.ok && !x.h; }).length / ph.length) + '%' : '—', '힌트 없이 맞힌 비율'),
      stat(th2.length ? pct(avg(th2.map(function (x) { return x.ok; }))) + '%' : '—', '함정 발견율')
    ].map(function (x) { return '<div class="card">' + x + '</div>'; }).join('') + '</div>';
    h += '<div class="grid g3 mt"><div class="card"><h2>풀이 확신 2×2</h2><p class="small muted">풀이 연습에서 답을 보기 전에 고른 확신과 채점 결과입니다.</p>' + matrixHTML(pm) + '</div>' +
      '<div class="card"><h2>풀이가 약한 주제</h2>' + topicLinks(weakP, function (t) { return pct(probRate(t)) + '%'; }) + '</div>' +
      '<div class="card"><h2>함정에 약한 주제</h2>' + topicLinks(weakT, function (t) { return pct(trapRate(t)) + '%'; }) + '</div></div>';
    h += '<div class="grid g3 mt"><div class="card"><h2>과신 주제</h2>' + topicLinks(overTopics(6), function (x) { return '+' + Math.round(x.g) + '%p'; }) + '</div>' +
      '<div class="card"><h2>약점 주제</h2>' + topicLinks(weakTopics(6), function (t) { return pct(mastery(t)) + '%'; }) + '</div>' +
      '<div class="card"><h2>오래 안 본 주제</h2>' + topicLinks(staleTopics(6), function (t) { return ago(lastStudied(t)); }) + '</div></div>';
    h += '<div class="card mt"><h2>영역별 숙달도</h2><div class="heat">' + SK.map(function (s) {
      return AREAS[s].map(function (a) {
        var ts = TOPICS.filter(function (t) { return t.s === s && t.area === a; }), v = avg(ts.map(mastery));
        return '<div class="hr"><span>' + tag({ s: s }).replace(SUBJ[s], s.toUpperCase()) + ' ' + esc(a) + '</span>' + bar(v, SCOLOR[s]) + '<span class="small muted">' + pct(v) + '%</span></div>';
      }).join('');
    }).join('') + '</div></div>';
    var refl = [];
    Object.keys(S.reflections).forEach(function (id) { (S.reflections[id] || []).forEach(function (r) { if (BY[id]) refl.push({ t: BY[id], r: r }); }); });
    refl.sort(function (a, b) { return b.r.t - a.r.t; });
    h += '<div class="card mt"><h2>최근 성찰</h2>' + (refl.length ? '<ul class="plain">' + refl.slice(0, 8).map(function (x) { return '<li><a href="#/topic/' + x.t.id + '">' + esc(x.t.title) + '</a> <span class="small muted">' + ago(x.r.t) + '</span><br>' + inline(x.r.text) + '</li>'; }).join('') + '</ul>' : '<p class="empty">회상 점검을 마치고 성찰을 남기면 여기에 모입니다.</p>') + '</div>';
    h += '<div class="card mt no-print"><h2>학습 기록 관리</h2><p class="small muted">기록은 이 브라우저에만 있습니다. 다른 기기로 옮기거나 백업하려면 내보내기 파일을 쓰세요.</p>' +
      '<div class="row"><button class="btn" data-act="export" type="button">내보내기 (JSON)</button><label class="btn" for="imp">가져오기</label><input type="file" id="imp" accept="application/json,.json" hidden><span class="spacer"></span><button class="btn g0" data-act="reset" type="button">기록 초기화</button></div></div>';
    app.innerHTML = h;
    view.on.export = function () {
      var blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'physics-cornell-notes-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    };
    view.change = function (el) {
      if (el.id !== 'imp' || !el.files[0]) return;
      var r = new FileReader();
      r.onload = function () {
        try {
          var d = JSON.parse(r.result);
          if (!d || typeof d !== 'object' || !d.cues) throw new Error('형식');
          if (!d.probs) d.probs = {}; if (!d.traps) d.traps = {};
          var b = blank(); for (var k in b) if (d[k] === undefined) d[k] = b[k];
          S = d; save(); toast('기록을 가져왔습니다'); route();
        } catch (e) { toast('이 앱에서 내보낸 JSON 파일이 아닙니다'); }
      };
      r.readAsText(el.files[0]);
    };
    view.on.reset = function () {
      if (!window.confirm('모든 학습 기록을 지울까요? 되돌릴 수 없습니다. 먼저 내보내기로 백업하는 것을 권합니다.')) return;
      var th = S.theme; S = blank(); S.theme = th; save(); route();
    };
  }
  function scatter(ss) {
    var W = 320, H = 260, P = 34, w = W - P - 10, hh = H - P - 10;
    function X(v) { return P + v / 100 * w; }
    function Y(v) { return 10 + hh - v / 100 * hh; }
    var g = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="예상 대비 실제 정답률 산점도">';
    [0, 25, 50, 75, 100].forEach(function (v) {
      g += '<line x1="' + X(0) + '" x2="' + X(100) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="var(--border)" stroke-width="1"/>';
      g += '<text x="' + (P - 6) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + v + '</text>';
      g += '<text x="' + X(v) + '" y="' + (H - 14) + '" text-anchor="middle">' + v + '</text>';
    });
    g += '<line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(100) + '" y2="' + Y(100) + '" stroke="var(--muted)" stroke-dasharray="4 4"/>';
    ss.slice(-120).forEach(function (s) {
      g += '<circle cx="' + X(s.conf).toFixed(1) + '" cy="' + Y(s.actual).toFixed(1) + '" r="5" fill="' + (s.mode === 'essay' ? 'var(--ds)' : 'var(--ca)') + '" fill-opacity=".7"><title>' + esc((BY[s.topic] ? BY[s.topic].title : '') + ' 예상 ' + s.conf + '% / 실제 ' + s.actual + '%') + '</title></circle>';
    });
    g += '<text x="' + (P + w / 2) + '" y="' + (H - 1) + '" text-anchor="middle">예상 %</text>';
    g += '<text x="10" y="' + (10 + hh / 2) + '" text-anchor="middle" transform="rotate(-90 10 ' + (10 + hh / 2) + ')">실제 %</text></svg>';
    g += '<div class="row small muted"><span><span style="color:var(--ca)">●</span> 회상 점검</span><span><span style="color:var(--ds)">●</span> 답안 연습 (키워드 커버율)</span></div>';
    if (!ss.length) g += '<p class="empty">회상 점검이나 답안 연습을 하면 점이 찍힙니다.</p>';
    return g;
  }

  // ---------- 사용법 ----------
  function Guide() {
    app.innerHTML = '<div class="card guide md">' +
      '<h1>사용법</h1><p>이 사이트는 문제를 많이 푸는 것보다 <b>내가 무엇을 알고 무엇을 안다고 착각하는지 정확히 아는 것</b>(메타인지)을 목표로 합니다. 물리 시험에서 점수를 잃는 곳은 대부분 처음 보는 공식이 아니라, 안다고 생각한 개념 속 오개념과 단위·왕복 2배 같은 익숙한 실수입니다.</p>' +
      '<h2>코넬 노트 읽는 법</h2><ul><li><b>왼쪽 단서·질문</b>: 원리형(왜, 무엇이 무엇을 결정하나), 판단형(어떤 원리를 먼저 쓰나), 계산 회상형 질문입니다. 노트를 보기 전에 먼저 답을 떠올리고, 눌러서 확인한 뒤 모름·애매·기억으로 채점합니다.</li>' +
      '<li><b>오른쪽 노트</b>: 원리와 모델, 문제 푸는 절차, 비교표, 흔한 오개념, 초음파로 가는 다리를 정리했습니다. <b>Python 검산</b> 상자의 코드는 사이트를 만들 때 Python 3.13에서 실제로 실행했고, 그 출력이 "실행 결과"에 그대로 들어 있습니다. 복사해서 직접 값을 바꿔 돌려 보세요. 노트 아래에는 미국 강의에서 쓰는 <b>영어 물리 용어</b> 표가 있습니다.</li>' +
      '<li><b>아래 요약</b>: 노트를 덮고 내 말로 3문장을 쓴 뒤 모범 요약과 비교합니다.</li></ul>' +
      '<h2>메타인지 학습 순환</h2><ul><li><b>예측</b>: 회상 점검을 시작하기 전에 몇 %를 맞힐지 예상합니다.</li><li><b>회상</b>: 노트 없이 단서 질문에 답합니다.</li>' +
      '<li><b>채점·보정</b>: 예상과 실제의 차이(보정 오차)를 확인합니다. +15%p 이상이면 과신입니다.</li>' +
      '<li><b>풀이 연습</b>: 단계형 문제를 직접 풀고, 답을 보기 전에 확신을 고릅니다. 막히면 힌트로 한 단계씩 엽니다. 모든 문제의 답은 빌드 때 파이썬 assert로 검증했습니다.</li>' +
      '<li><b>함정 점검</b>: 그럴듯하게 틀린 풀이·주장을 보고 어디가 왜 틀렸는지 먼저 말해 봅니다. 무거운 물체가 빨리 떨어진다, 경계에서 진동수가 바뀐다, 왕복 2배 누락, 10log와 20log 혼동처럼 실제로 많이 하는 오개념과 실수입니다.</li>' +
      '<li><b>간격 복습</b>: 단서 질문은 채점 결과에 따라 다음 복습일이 정해집니다(1·3·7·14·30일).</li><li><b>답안 연습</b>: 개념을 말로 설명하는 서술형입니다. 설명할 수 있어야 진짜 압니다.</li></ul>' +
      '<h2>확신 판단 2×2</h2><ul><li><b>아는 것</b>(확신 있음·맞음): 유지만 하면 됩니다.</li><li><b>착각</b>(확신 있음·틀림): 가장 위험합니다. 시험장에서 틀린 줄 모르고 넘어갑니다. 최우선으로 다시 보세요.</li>' +
      '<li><b>불안한 앎</b>(확신 없음·맞음): 반복해서 확신으로 바꿉니다.</li><li><b>아는 줄 아는 모름</b>(확신 없음·틀림): 판단은 정확합니다. 새로 공부하면 됩니다.</li></ul>' +
      '<p>풀이 연습의 확신 판단도 메타인지 화면에서 따로 2×2로 모아 보여 줍니다.</p>' +
      '<h2>시험 대비 메모</h2><ul><li>ACC PHYS 1410 강의계획서(2026 봄 분반 기준)는 공학용(과학) 계산기를 요구하고 휴대폰 계산기는 허용하지 않습니다. 한 분반은 실험 25%, 시험 2회 30%, 종합 기말 30%, 숙제 10%, 출석 5%이고 강의·실험 각각 70% 이상이어야 C입니다. 분반마다 다를 수 있으니 본인 강의계획서를 확인하세요.</li><li>강의계획서는 암기보다 개념 이해(conceptual understanding)를 강조합니다. "X가 2배면 Y는?" 같은 비례 판단과 단위·유효숫자(significant figures) 지시를 먼저 확인하세요.</li><li>이 과목 다음에는 초음파 과정 중 ARDMS SPI 시험(약 110문항, 2시간)이 있습니다. 도플러(34%)와 영상 최적화(26%) 비중이 큽니다.</li></ul>' +
      '<h2>추천 하루 루틴 (40분)</h2><ul><li>복습 화면에서 오늘 복습할 문항 처리 (10분)</li><li>새 주제 1개: 회상 점검 → 노트 읽기 → 풀이 연습 (20분)</li><li>함정 점검 1주제 (10분)</li></ul>' +
      '<h2>단축키</h2><ul><li>회상 점검: <span class="kbd">Space</span> 답 확인, <span class="kbd">1</span><span class="kbd">2</span><span class="kbd">3</span> 모름·애매·기억</li><li>복습: <span class="kbd">Y</span>/<span class="kbd">N</span> 확신 판단, <span class="kbd">1</span><span class="kbd">2</span><span class="kbd">3</span> 채점</li></ul>' +
      '<h2>기록 저장</h2><p>모든 기록은 이 브라우저의 localStorage에만 저장되고 어디에도 전송되지 않습니다. 브라우저 데이터를 지우면 사라지므로, 메타인지 화면에서 가끔 내보내기로 백업하세요.</p>' +
      '<h2>수록 범위</h2><ul>' + SK.map(function (s) { return '<li>' + SUBJ[s] + ' ' + cnt(s) + '개 주제: ' + AREAS[s].join(', ') + '</li>'; }).join('') + '<li>단서 질문 ' + TOTAL_CUES + '개, 단계형 풀이 ' + TOTAL_PROBS + '문제, 함정 ' + TOTAL_TRAPS + '개, 서술형 ' + TOPICS.length + '문항</li></ul>' +
      '<p class="small muted">범위 근거: ACC 초음파 Traditional Program 지원 안내(PHYS 1410 Applied Physics 필수, PHYS 1401 또는 1402로 대체 가능, PHYS 1405·1407 Conceptual Physics와 실험 없는 3학점 물리는 불인정, MATH 1314가 선수, 5년 이내, 과목별 C 이상, 선수과목 GPA 2.7), ACC PHYS 1410 강의계획서(2026 봄 두 분반, 2024 가을)의 학습목표 10개(모델 변환·데이터·뉴턴 법칙·보존 법칙·탄성과 밀도·유체·파동과 도플러·빛과 광학·옴의 법칙 등)와 실험 목록, Inteleos(ARDMS) SPI Content Outline v24.1. 2026년 12월에 확인했습니다. 요건은 바뀔 수 있으니 ACC 공식 페이지에서 다시 확인하세요. 물질 수치는 본문에 출처(주로 OpenStax College Physics 2e)를 밝혔고, 출처가 없는 수치는 예시 값입니다. 안전 관련 내용은 원리 설명이며, 실제 기준은 장비 매뉴얼과 기관 지침을 따르세요.</p></div>';
  }

  // ---------- 테마 ----------
  document.getElementById('themeBtn').addEventListener('click', function () {
    var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', cur);
    S.theme = cur; save();
  });

  route();
})();
