// VistaDroid's page. No trackers, no cookies, no jquery. it's 2008 but not that 2008
var repo = 'coneguyx111-cpu/PROJECT-VISTADROID';
function all(q, r) { return Array.prototype.slice.call((r || document).querySelectorAll(q)); }
function pick(list, n) { list.forEach(function (e, i) { e.classList.toggle('on', i === n); }); }

// the big picture at the top
all('.slides').forEach(function (s) {
  var sl = all('.slide', s), sq = all('.dial .n', s), at = 0, t;
  function show(n) { at = (n + sl.length) % sl.length; pick(sl, at); pick(sq, at); }
  function stop() { clearInterval(t); }
  sq.forEach(function (b, i) { b.onclick = function () { stop(); show(i); }; });
  s.querySelector('.l').onclick = function () { stop(); show(at - 1); };
  s.querySelector('.r').onclick = function () { stop(); show(at + 1); };
  s.addEventListener('mouseenter', stop);
  s.addEventListener('focusin', stop);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) t = setInterval(function () { show(at + 1); }, 7000);
});

// Listen to music, Watch on your TV, Play games
all('.tabs').forEach(function (t) {
  var b = all('button', t), p = all('.pane', t.parentNode);
  b.forEach(function (x, i) {
    x.onclick = function () {
      pick(b, i); pick(p, i);
      b.forEach(function (y, j) { y.setAttribute('aria-selected', j === i); });
    };
  });
});

// Works with VistaDroid
all('.works').forEach(function (w) {
  var o = all('.one', w), at = 0;
  w.querySelector('.l').onclick = function () { at = (at + o.length - 1) % o.length; pick(o, at); };
  w.querySelector('.r').onclick = function () { at = (at + 1) % o.length; pick(o, at); };
});

// one open at a time, like the real page
all('.fold details').forEach(function (d) {
  d.addEventListener('toggle', function () {
    if (d.open) all('.fold details').forEach(function (e) { if (e !== d) e.open = false; });
  });
});

// Featured Phones
all('.feat').forEach(function (f) {
  var row = f.querySelector('.row'), b = all('button', row), a = all('.about', f), i = f.querySelector('.bar i');
  function thumb() {
    i.style.setProperty('--wide', Math.min(100, row.clientWidth / row.scrollWidth * 100) + '%');
    i.style.setProperty('--at', row.scrollLeft / row.scrollWidth * 100 + '%');
  }
  b.forEach(function (x, n) { x.onclick = function () { pick(b, n); pick(a, n); }; });
  f.querySelector('.bar .l').onclick = function () { row.scrollLeft -= 224; };
  f.querySelector('.bar .r').onclick = function () { row.scrollLeft += 224; };
  i.onclick = function (e) { var r = i.getBoundingClientRect(); row.scrollLeft = (e.clientX - r.left) / r.width * row.scrollWidth - row.clientWidth / 2; };
  row.addEventListener('scroll', thumb);
  addEventListener('resize', thumb);
  addEventListener('load', thumb);
  thumb();
});

// Will it work?
var ask = document.getElementById('which');
if (ask) ask.onchange = function () {
  document.getElementById('answer').innerHTML = document.getElementById('a-' + ask.value).innerHTML;
};

// the search box
var places = [
  ['Download VistaDroid', 'downloads.html', 'download get rom gsi apk app source zip img install file'],
  ['The ROM for the Galaxy S7 edge', 'downloads.html#rom', 's7 edge rom samsung galaxy exynos g935f g935fd hero2lte'],
  ['The GSI for other phones', 'downloads.html#gsi', 'gsi treble pixel oneplus xiaomi redmi samsung s10 android 9 10 11 12 13'],
  ['Just the app (APK)', 'downloads.html#app', 'apk app launcher any phone'],
  ['The source code', 'downloads.html#source', 'source code github kotlin rust'],
  ['Will it work on my phone?', 'phones.html', 'phone support compatible work android 14 15 16 17 s8 s9 s20 s24 pixel version'],
  ['Installing on the Galaxy S7 edge', 'help.html#rom', 'install twrp flash s7 edge how to upgrade custom clean'],
  ['Installing the GSI', 'help.html#gsi', 'install gsi fastboot dsu sideloader vbmeta flash how to'],
  ['Installing just the app', 'help.html#app', 'install apk app magisk root how to'],
  ['Do I need Magisk?', 'help.html#magisk', 'magisk root superuser su'],
  ['Going back to your old Android', 'help.html#back', 'uninstall remove go back undo restore backup'],
  ['Something is wrong', 'help.html#wrong', 'problem bug error stuck boot loop log crash wrong broken'],
  ['Play Store and Google programs', 'help.html#google', 'google play store gapps gms bank banking'],
  ['Screenshots', 'screenshots.html', 'screenshots pictures flip 3d aero start menu media center gadgets sidebar solitaire minesweeper enrique'],
  ['Report a problem on GitHub', 'https://github.com/' + repo + '/issues', 'report bug issue contact problem']
];
var form = document.getElementById('find'), found = document.getElementById('found');
function search() {
  var w = form.q.value.toLowerCase().split(/\s+/).filter(Boolean);
  found.textContent = '';
  found.hidden = !w.length;
  if (!w.length) return;
  var hits = places.filter(function (p) {
    var s = (p[0] + ' ' + p[2]).toLowerCase();
    return w.every(function (x) { return s.indexOf(x) >= 0; });
  });
  hits.slice(0, 7).forEach(function (p) { var a = document.createElement('a'); a.href = p[1]; a.textContent = p[0]; found.appendChild(a); });
  if (!hits.length) { var n = document.createElement('p'); n.textContent = 'Nothing found. Try a shorter word.'; found.appendChild(n); }
}
form.q.oninput = search;
form.onsubmit = function (e) { e.preventDefault(); search(); var a = found.querySelector('a'); if (a) a.focus(); };
document.addEventListener('click', function (e) { if (!form.contains(e.target)) found.hidden = true; });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') found.hidden = true; });

// asks GitHub for the newest release, so the buttons are right after an update without changing this page.
// when that doesn't work, the links that are already on the page stay
var kinds = { rom: /s7.*\.zip$/i, gsi: /gsi.*\.gz$/i, app: /\.apk$/i, source: /source.*\.zip$/i };
if (window.fetch && document.querySelector('[data-get]')) fetch('https://api.github.com/repos/' + repo + '/releases/latest')
  .then(function (r) { if (!r.ok) throw 0; return r.json(); })
  .then(function (v) {
    Object.keys(kinds).forEach(function (k) {
      var f = (v.assets || []).filter(function (x) { return kinds[k].test(x.name); })[0];
      if (!f) return;
      all('[data-get="' + k + '"]').forEach(function (a) { a.href = f.browser_download_url; });
      all('[data-size="' + k + '"]').forEach(function (e) { var m = f.size / 1048576; e.textContent = (m < 100 ? m.toFixed(1) : Math.round(m)) + ' MB'; });
      all('[data-name="' + k + '"]').forEach(function (e) { e.textContent = f.name; });
      all('[data-sum="' + k + '"]').forEach(function (e) { if (f.digest) e.textContent = f.digest.replace('sha256:', ''); });
    });
  }).catch(function () {});
