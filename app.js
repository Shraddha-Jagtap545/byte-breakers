/* Byte Breakers – game logic: XP, ranks, badges, streak, saved progress, and the UI. */
(function () {
  'use strict';

  var STORE_KEY = 'byteBreakers:v1';
  var LEVEL_NAMES = { 1: 'Easy', 2: 'Medium', 3: 'Hard' };
  var RANKS = [
    { xp: 0, name: 'Bit' },
    { xp: 20, name: 'Nibble' },
    { xp: 50, name: 'Byte' },
    { xp: 90, name: 'Kilobyte' },
    { xp: 150, name: 'Byte Breaker' }
  ];
  var CHALLENGES = window.CHALLENGES || [];

  /* ---------- saved progress (browser localStorage) ---------- */
  function defaultState() {
    return { xp: 0, solved: {}, hints: {}, drafts: {}, badges: [], streak: { last: null, count: 0 }, current: null };
  }
  function loadState() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      return raw ? Object.assign(defaultState(), JSON.parse(raw)) : defaultState();
    } catch (e) { return defaultState(); }
  }
  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable */ }
  }
  var state = loadState();

  /* ---------- badges ---------- */
  function solvedCount() { return Object.keys(state.solved).length; }
  function levelDone(level) {
    return CHALLENGES.filter(function (c) { return c.level === level; })
      .every(function (c) { return state.solved[c.id]; });
  }
  function noHintCount() {
    return Object.keys(state.solved).filter(function (id) { return !state.solved[id].hint; }).length;
  }
  var BADGES = [
    { id: 'first_byte', name: 'First Byte', desc: 'Solve your first challenge', test: function () { return solvedCount() >= 1; } },
    { id: 'hat_trick', name: 'Hat-trick', desc: 'Solve 3 challenges', test: function () { return solvedCount() >= 3; } },
    { id: 'level1', name: 'Warm-up Done', desc: 'Solve every Easy challenge', test: function () { return levelDone(1); } },
    { id: 'level2', name: 'Getting Serious', desc: 'Solve every Medium challenge', test: function () { return levelDone(2); } },
    { id: 'level3', name: 'Code Crusher', desc: 'Solve every Hard challenge', test: function () { return levelDone(3); } },
    { id: 'no_hints', name: 'No Hints Needed', desc: 'Solve 5 challenges without a hint', test: function () { return noHintCount() >= 5; } },
    { id: 'streak3', name: 'On a Roll', desc: 'Solve challenges on 3 days in a row', test: function () { return state.streak.count >= 3; } }
  ];

  /* ---------- helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function dateKey(d) {
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function updateStreak() {
    var today = dateKey(new Date());
    if (state.streak.last === today) return;
    var y = new Date(); y.setDate(y.getDate() - 1);
    state.streak.count = (state.streak.last === dateKey(y)) ? state.streak.count + 1 : 1;
    state.streak.last = today;
  }
  function getChallenge(id) {
    return CHALLENGES.filter(function (c) { return c.id === id; })[0];
  }
  // Show values the way Python prints them (None / True / False)
  function pyRepr(v) {
    if (v === null || v === undefined) return 'None';
    if (v === true) return 'True';
    if (v === false) return 'False';
    if (Array.isArray(v)) return '[' + v.map(pyRepr).join(', ') + ']';
    if (typeof v === 'object') {
      return '{' + Object.keys(v).map(function (k) { return JSON.stringify(k) + ': ' + pyRepr(v[k]); }).join(', ') + '}';
    }
    return JSON.stringify(v);
  }
  var toastTimer = null;
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 4000);
  }

  /* ---------- rendering ---------- */
  function renderStats() {
    var rank = RANKS[0], next = null, i;
    for (i = 0; i < RANKS.length; i++) {
      if (state.xp >= RANKS[i].xp) { rank = RANKS[i]; next = RANKS[i + 1] || null; }
    }
    $('rankName').textContent = 'Rank: ' + rank.name;
    var pct = next ? ((state.xp - rank.xp) / (next.xp - rank.xp)) * 100 : 100;
    $('xpFill').style.width = Math.max(0, Math.min(100, pct)) + '%';
    $('xpText').textContent = state.xp + ' XP' + (next ? ' · ' + (next.xp - state.xp) + ' to ' + next.name : ' · max rank!');
    $('streak').textContent = state.streak.count > 0 ? '🔥 ' + state.streak.count + '-day streak' : '';
  }

  function renderList() {
    var nav = $('challengeList');
    nav.innerHTML = '';
    [1, 2, 3].forEach(function (level) {
      var items = CHALLENGES.filter(function (c) { return c.level === level; });
      var done = items.filter(function (c) { return state.solved[c.id]; }).length;
      var h = document.createElement('h3');
      h.textContent = 'Level ' + level + ' · ' + LEVEL_NAMES[level] + ' (' + done + '/' + items.length + ')';
      nav.appendChild(h);
      items.forEach(function (c) {
        var b = document.createElement('button');
        b.type = 'button';
        if (c.id === state.current) b.className = 'active';
        var name = document.createElement('span');
        name.textContent = c.title;
        var mark = document.createElement('span');
        mark.className = 'done';
        mark.textContent = state.solved[c.id] ? '✓' : '+' + c.xp;
        b.appendChild(name);
        b.appendChild(mark);
        b.addEventListener('click', function () { openChallenge(c.id); });
        nav.appendChild(b);
      });
    });
  }

  function renderBadges() {
    var box = $('badges');
    box.innerHTML = '';
    BADGES.forEach(function (b) {
      var earned = state.badges.indexOf(b.id) !== -1;
      var d = document.createElement('div');
      d.className = 'badge' + (earned ? ' earned' : '');
      var s = document.createElement('strong');
      s.textContent = (earned ? '🏅 ' : '🔒 ') + b.name;
      var sm = document.createElement('small');
      sm.textContent = b.desc;
      d.appendChild(s);
      d.appendChild(sm);
      box.appendChild(d);
    });
  }

  function openChallenge(id) {
    var c = getChallenge(id);
    if (!c) return;
    state.current = id;
    saveState();
    $('levelTag').textContent = 'Level ' + c.level + ' · ' + LEVEL_NAMES[c.level] + ' · ' + c.xp + ' XP';
    $('title').textContent = c.title;
    $('description').textContent = c.description;
    $('editor').value = state.drafts[id] !== undefined ? state.drafts[id] : c.starter;
    $('results').innerHTML = '';
    var hintBox = $('hintBox');
    if (state.hints[id]) { hintBox.textContent = c.hint; hintBox.hidden = false; }
    else { hintBox.hidden = true; hintBox.textContent = ''; }
    renderList();
  }

  function showResults(c, res) {
    var box = $('results');
    box.innerHTML = '';
    function summary(text, cls) {
      var s = document.createElement('div');
      s.className = 'summary ' + cls;
      s.textContent = text;
      box.appendChild(s);
    }
    if (res.timeout) { summary('⏱ Your code ran for more than 5 seconds. Check for an infinite loop.', 'fail'); return false; }
    if (res.error) { summary('⚠ ' + res.error, 'fail'); return false; }

    var passed = res.cases.filter(function (x) { return x.ok; }).length;
    var allPass = passed === res.cases.length;
    summary((allPass ? '✅ All ' : '') + passed + '/' + res.cases.length + ' tests passed' + (allPass ? '!' : ''), allPass ? 'pass' : 'fail');

    res.cases.forEach(function (t, i) {
      var d = document.createElement('div');
      d.className = 'case ' + (t.ok ? 'ok' : 'no');
      var call = c.fn + '(' + t.args.map(pyRepr).join(', ') + ')';
      var lines = [(t.ok ? '✓ ' : '✗ ') + 'Test ' + (i + 1) + ': ' + call];
      if (!t.ok) {
        lines.push('   expected: ' + pyRepr(t.expected));
        lines.push(t.error ? '   error:    ' + t.error : '   got:      ' + pyRepr(t.got));
      }
      var pre = document.createElement('div');
      pre.textContent = lines.join('\n');
      d.appendChild(pre);
      box.appendChild(d);
    });
    if (res.output) {
      var o = document.createElement('div');
      o.className = 'output';
      o.textContent = 'Printed output:\n' + res.output;
      box.appendChild(o);
    }
    return allPass;
  }

  /* ---------- awarding XP ---------- */
  function award(c) {
    if (state.solved[c.id]) { toast('Already solved – no extra XP, but nice work!'); return; }
    var usedHint = !!state.hints[c.id];
    var gained = usedHint ? Math.round(c.xp / 2) : c.xp;
    state.solved[c.id] = { xp: gained, hint: usedHint };
    state.xp += gained;
    updateStreak();

    var newBadges = [];
    BADGES.forEach(function (b) {
      if (state.badges.indexOf(b.id) === -1 && b.test()) { state.badges.push(b.id); newBadges.push(b.name); }
    });
    saveState();
    renderStats(); renderList(); renderBadges();
    toast('🎉 Solved! +' + gained + ' XP' + (newBadges.length ? ' · New badge: ' + newBadges.join(', ') : ''));
  }

  /* ---------- events ---------- */
  function onRun() {
    var c = getChallenge(state.current);
    var btn = $('runBtn');
    btn.disabled = true;
    $('status').textContent = 'Running your code…';
    Runner.run($('editor').value, c.fn, c.tests).then(function (res) {
      var allPass = showResults(c, res);
      $('status').textContent = '';
      if (allPass) award(c);
    }).then(function () { btn.disabled = false; }, function () { btn.disabled = false; });
  }

  function init() {
    if (!CHALLENGES.length) {
      $('title').textContent = 'No challenges found';
      $('description').textContent = 'Run "python build_challenges.py" to create challenges.js.';
      return;
    }
    Runner.init(function (status, msg) {
      var el = $('status');
      if (status === 'loading') el.textContent = 'Loading Python… (the first load takes a few seconds)';
      else if (status === 'ready') el.textContent = 'Python is ready ✓';
      else if (status === 'error') el.textContent = 'Could not load Python: ' + (msg || 'unknown error') + '. Check your internet connection.';
    });

    $('runBtn').addEventListener('click', onRun);
    $('hintBtn').addEventListener('click', function () {
      var c = getChallenge(state.current);
      state.hints[c.id] = true;
      saveState();
      $('hintBox').textContent = c.hint;
      $('hintBox').hidden = false;
    });
    $('resetBtn').addEventListener('click', function () {
      var c = getChallenge(state.current);
      if (!window.confirm('Reset your code for this challenge to the starter code?')) return;
      delete state.drafts[c.id];
      saveState();
      $('editor').value = c.starter;
      $('results').innerHTML = '';
    });

    var editor = $('editor');
    editor.addEventListener('input', function () {
      state.drafts[state.current] = editor.value;
      saveState();
    });
    editor.addEventListener('keydown', function (e) {
      if (e.key === 'Tab' && !e.shiftKey) {            // Tab inserts 4 spaces (Python needs indentation)
        e.preventDefault();
        var s = editor.selectionStart, end = editor.selectionEnd;
        editor.value = editor.value.slice(0, s) + '    ' + editor.value.slice(end);
        editor.selectionStart = editor.selectionEnd = s + 4;
        state.drafts[state.current] = editor.value;
        saveState();
      } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {   // Ctrl+Enter runs the tests
        e.preventDefault();
        onRun();
      }
    });

    var first = getChallenge(state.current) ||
      CHALLENGES.filter(function (c) { return !state.solved[c.id]; })[0] || CHALLENGES[0];
    renderStats();
    renderBadges();
    openChallenge(first.id);
  }

  init();
})();
