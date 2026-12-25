// The language switch remembers the reader's choice, so an English page stops giving way to its Spanish one.
document.addEventListener('click', function (e) {
  var link = e.target.closest && e.target.closest('a[data-lang]');
  if (!link) return;
  try { localStorage.setItem('lang', link.dataset.lang); } catch (err) {}
});

// The first screen's buses: each one where El Paso's timetable has it, with the clock running fast.
(function () {
  var map = document.querySelector('.map');
  var canvas = map && map.querySelector('.buses');
  if (!canvas || !window.fetch || !window.DataView || !canvas.getContext) return;

  // Two timetable minutes pass each second. At real speed a bus crosses a phone's map at 0.06 px a second.
  var SPEED = 120;
  // A bus starting or ending its trip fades over 240 ms, as the whole layer does.
  var EDGE = 0.24 * SPEED;
  var MAGIC = 0x31425253; // 'SRB1'
  var PAD = 8; // the canvas reaches this far past the network's box (see site.css)

  var stage = map.querySelector('.stage');
  var clock = map.querySelector('.clock');
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');

  fetch(canvas.dataset.src).then(function (r) {
    if (!r.ok) throw new Error(r.status);
    return r.arrayBuffer();
  }).then(run).catch(function () {});

  function run(buffer) {
    var data = new DataView(buffer), at = 0;
    function u16() { at += 2; return data.getUint16(at - 2, true); }
    function u32() { at += 4; return data.getUint32(at - 4, true); }
    if (u32() !== MAGIC) return;
    var lineCount = u16(), patternCount = u16(), runCount = u16(), serviceCount = u16(), exceptionCount = u16();
    u16();
    var tripCount = u32();

    // The lines are the page's own paths, so a bus sits exactly on the line that's drawn.
    var paths = map.querySelectorAll('.routes path');
    if (paths.length !== lineCount) return; // the page and the file were built apart
    var lines = [];
    for (var i = 0; i < lineCount; i++) {
      var xy = paths[i].getAttribute('d').slice(1).split(' ').map(Number);
      var along = [0];
      for (var j = 2; j < xy.length; j += 2) along.push(along[along.length - 1] + Math.hypot(xy[j] - xy[j - 2], xy[j + 1] - xy[j - 1]));
      lines.push({ xy: xy, along: along, length: along[along.length - 1], path: paths[i], color: '' });
    }
    var patterns = [];
    for (i = 0; i < patternCount; i++) {
      var p = { line: lines[u16()], stops: new Float32Array(u16()) };
      for (j = 0; j < p.stops.length; j++) p.stops[j] = u16() / 65535;
      patterns.push(p);
    }
    var runs = [];
    for (i = 0; i < runCount; i++) {
      var r = { pattern: patterns[u16()], seconds: null };
      r.seconds = new Uint16Array(r.pattern.stops.length);
      for (j = 0; j < r.seconds.length; j++) r.seconds[j] = u16();
      runs.push(r);
    }
    var services = [];
    for (i = 0; i < serviceCount; i++) services.push({ days: u32(), from: u32(), to: u32(), first: u32(), count: u32() });
    var exceptions = [];
    for (i = 0; i < exceptionCount; i++) exceptions.push({ date: u32(), service: u16(), kind: u16() });
    var starts = new Uint32Array(tripCount), runOf = new Uint16Array(tripCount);
    for (i = 0; i < tripCount; i++) { starts[i] = u32(); runOf[i] = u16(); }

    // El Paso's date, weekday and time of day, wherever the reader is.
    function elPaso() {
      var part = {};
      new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Denver', hourCycle: 'h23', weekday: 'short',
        year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit'
      }).formatToParts(new Date()).forEach(function (x) { part[x.type] = x.value; });
      return {
        date: +(part.year + part.month + part.day),
        day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(part.weekday),
        seconds: (+part.hour % 24) * 3600 + +part.minute * 60 + +part.second
      };
    }

    // The trips of the services that run on a date: by its weekday and its dates, then the feed's exceptions.
    function tripsOn(now) {
      var trips = [];
      services.forEach(function (s, index) {
        var on = (s.days >> now.day & 1) === 1 && s.from <= now.date && now.date <= s.to;
        exceptions.forEach(function (x) {
          if (x.service === index && x.date === now.date) on = x.kind === 1;
        });
        if (on) for (var t = s.first; t < s.first + s.count; t++) trips.push(t);
      });
      return trips;
    }

    var now = elPaso();
    var today = tripsOn(now);
    if (!today.length) return; // the timetable has run out, or nothing runs today
    var firstStart = Infinity, lastEnd = 0;
    today.forEach(function (t) {
      var s = runs[runOf[t]].seconds;
      firstStart = Math.min(firstStart, starts[t]);
      lastEnd = Math.max(lastEnd, starts[t] + s[s.length - 1]);
    });
    function anyOut(time) {
      return today.some(function (t) {
        var s = runs[runOf[t]].seconds;
        return starts[t] <= time && time < starts[t] + s[s.length - 1];
      });
    }

    var context = canvas.getContext('2d');
    var scale = 1, ratio = 1, bead = 3.3, ring = 1.4, ground = '#000';

    // The canvas follows the network's box; the colors follow the page's theme.
    function fit() {
      var box = stage.getBoundingClientRect();
      ratio = window.devicePixelRatio || 1;
      canvas.width = Math.round((box.width + 2 * PAD) * ratio);
      canvas.height = Math.round((box.height + 2 * PAD) * ratio);
      scale = box.width / 1000;
      var style = getComputedStyle(map);
      bead = parseFloat(style.getPropertyValue('--bead')) || 3.3;
      ring = parseFloat(style.getPropertyValue('--bead-ring')) || 1.4;
      ground = style.getPropertyValue('--map').trim() || '#000';
      lines.forEach(function (l) { l.color = getComputedStyle(l.path).stroke; });
    }

    function draw(time) {
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      for (var n = 0; n < today.length; n++) {
        var t = today[n], into = time - starts[t];
        if (into < 0) continue;
        var run = runs[runOf[t]], seconds = run.seconds, last = seconds[seconds.length - 1];
        if (into >= last) continue;
        // The two stops the bus is between, by the clock.
        var lo = 0, hi = seconds.length - 1;
        while (hi - lo > 1) { var mid = (lo + hi) >> 1; if (seconds[mid] <= into) lo = mid; else hi = mid; }
        var span = seconds[hi] - seconds[lo], f = span ? (into - seconds[lo]) / span : 0;
        var stops = run.pattern.stops, line = run.pattern.line;
        var d = (stops[lo] + (stops[hi] - stops[lo]) * f) * line.length;
        // That far along its line.
        var a = 0, b = line.along.length - 1;
        while (b - a > 1) { var m = (a + b) >> 1; if (line.along[m] <= d) a = m; else b = m; }
        var piece = line.along[b] - line.along[a], g = piece ? (d - line.along[a]) / piece : 0;
        var x = PAD + (line.xy[2 * a] + (line.xy[2 * b] - line.xy[2 * a]) * g) * scale;
        var y = PAD + (line.xy[2 * a + 1] + (line.xy[2 * b + 1] - line.xy[2 * a + 1]) * g) * scale;
        context.globalAlpha = still.matches ? 1 : Math.min(1, Math.min(into, last - into) / EDGE);
        context.fillStyle = ground;
        context.beginPath(); context.arc(x, y, bead + ring, 0, 6.2832); context.fill();
        context.fillStyle = line.color;
        context.beginPath(); context.arc(x, y, bead, 0, 6.2832); context.fill();
      }
      var minutes = Math.floor(time / 60) % 1440, hour = Math.floor(minutes / 60), minute = minutes % 60;
      var text = (hour % 12 || 12) + ':' + (minute < 10 ? '0' : '') + minute + ' ' + (hour < 12 ? clock.dataset.am : clock.dataset.pm);
      if (clock.textContent !== text) clock.textContent = text;
    }

    function show() {
      clock.hidden = false;
      // A frame later, so the fade has a start to run from.
      requestAnimationFrame(function () { canvas.classList.add('on'); clock.classList.add('on'); });
    }

    var time = 0, before = 0, frame = 0, minuteTimer = 0, seen = true;

    function tick(stamp) {
      frame = 0;
      // A long gap is a tab that was away, not time the buses ran.
      var passed = before ? Math.min(0.1, (stamp - before) / 1000) : 0;
      before = stamp;
      time += passed * SPEED;
      if (time >= lastEnd) time = firstStart;
      draw(time);
      if (seen && !still.matches) frame = requestAnimationFrame(tick);
    }

    function begin() {
      cancelAnimationFrame(frame);
      clearInterval(minuteTimer);
      frame = 0;
      before = 0;
      fit();
      if (still.matches) {
        // Reduced motion: the buses stand where the timetable has them now, and the clock is the real one.
        var standing = function () {
          var real = elPaso().seconds;
          if (anyOut(real)) { draw(real); show(); } else { context.clearRect(0, 0, canvas.width, canvas.height); clock.hidden = true; }
        };
        standing();
        minuteTimer = setInterval(standing, 60000);
        return;
      }
      // From El Paso's time of day; in the hours when no bus is out, from the day's first bus.
      time = elPaso().seconds;
      if (!anyOut(time)) time = firstStart;
      draw(time);
      show();
      if (seen) frame = requestAnimationFrame(tick);
    }

    // Nothing runs while the map is off the screen.
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (entries) {
        seen = entries[entries.length - 1].isIntersecting;
        if (seen && !frame && !still.matches) { before = 0; frame = requestAnimationFrame(tick); }
      }).observe(map);
    }
    if (window.ResizeObserver) new ResizeObserver(function () { fit(); draw(still.matches ? elPaso().seconds : time); }).observe(stage);
    var dark = window.matchMedia('(prefers-color-scheme: dark)');
    var listen = function (query, fn) { query.addEventListener ? query.addEventListener('change', fn) : query.addListener(fn); };
    listen(dark, function () { fit(); draw(still.matches ? elPaso().seconds : time); });
    listen(still, begin);

    begin();
  }
})();
