(() => {
  const G = window.GIFT;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const icon = (id) => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    u.setAttribute('href', '#' + id);
    s.append(u);
    return s;
  };
  // Storage can be blocked in some in-app browsers; the gift works without it.
  const store = {
    get(k) { try { return sessionStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch { /* ignore */ } },
  };

  /* ---------- moving between stops ---------- */
  const STOPS = ['chat', 'trip', 'game', 'gallery', 'letter', 'love'];
  let reached = Math.min(STOPS.length - 1, Number(store.get('reached')) || 0);

  function go(name) {
    const i = STOPS.indexOf(name);
    if (i === -1) return;
    reached = Math.max(reached, i);
    store.set('reached', reached);
    store.set('at', name);
    $$('.scene').forEach((s) => { s.hidden = s.id !== name; });
    document.body.dataset.scene = name;
    $('.route').hidden = false;
    $$('.route button').forEach((b, n) => {
      b.disabled = n > reached;
      if (b.dataset.go === name) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
    });
    scrollTo(0, 0);
    $(`#${name} h2`).focus({ preventScroll: true });
    if (name !== 'game') stopGame();
    if (name === 'chat' && !chatStarted) runChat();
    if (name === 'love') resetLoveMeter();
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-go]');
    if (b) go(b.dataset.go);
  });

  /* ---------- passcode ---------- */
  const { day, month, year } = G.anniversary;
  const two = (n) => String(n).padStart(2, '0');
  const codes = [year, year + 543].map((y) => two(day) + two(month) + y);
  let typed = '';
  let misses = 0;
  let busy = false;

  $('#passenger').textContent = G.herName;
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'clear', '0', 'del'].forEach((k) => {
    const label = { clear: 'ล้าง', del: 'ลบ' }[k];
    const b = el('button', label ? 'word' : '', label || k);
    b.type = 'button';
    b.addEventListener('click', () => press(k));
    $('#pad').append(b);
  });
  document.addEventListener('keydown', (e) => {
    if ($('#lock').hidden || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^[0-9]$/.test(e.key)) press(e.key);
    else if (e.key === 'Backspace') press('del');
  });

  function drawSlots() {
    $$('#slots i').forEach((s, i) => { s.textContent = typed[i] || ''; });
  }
  async function press(k) {
    if (busy) return;
    if (k === 'clear') typed = '';
    else if (k === 'del') typed = typed.slice(0, -1);
    else if (typed.length < 8) typed += k;
    drawSlots();
    if (typed.length < 8) return;

    busy = true;
    const ticket = $('#ticket');
    if (codes.includes(typed)) {
      $('#lockMsg').textContent = 'ถูกต้อง ไปกันเลยอ้วนน้อย';
      await wait(650);
      ticket.classList.add('torn');
      await wait(850);
      go('chat');
      return;
    }
    $('#lockMsg').textContent = G.wrongCodeHints[Math.min(misses, G.wrongCodeHints.length - 1)];
    misses += 1;
    ticket.classList.add('wrong');
    await wait(500);
    ticket.classList.remove('wrong');
    typed = '';
    drawSlots();
    busy = false;
  }

  /* ---------- chat ---------- */
  let chatStarted = false;
  const log = $('#log');
  const replies = $('#replies');

  function bubble(who, text) {
    const b = el('p', 'bubble ' + who);
    b.append(el('span', 'sr', who === 'him' ? 'เขา: ' : 'คุณ: '), text);
    log.append(b);
    log.scrollTop = log.scrollHeight;
  }
  async function say(lines = []) {
    for (const line of lines) {
      const t = el('div', 'bubble him typing');
      t.setAttribute('aria-hidden', 'true');
      t.append(el('b'), el('b'), el('b'));
      log.append(t);
      log.scrollTop = log.scrollHeight;
      $('#chatState').textContent = 'กำลังพิมพ์';
      await wait(700 + Math.min(line.length * 28, 1300));
      t.remove();
      bubble('him', line);
      $('#chatState').textContent = 'ออนไลน์อยู่';
      await wait(350);
    }
  }
  const choose = (choices) => new Promise((done) => {
    replies.replaceChildren(...choices.map((c) => {
      const b = el('button', 'btn', c.text);
      b.addEventListener('click', () => {
        replies.replaceChildren();
        log.focus({ preventScroll: true });
        bubble('her', c.text);
        done(c);
      });
      return b;
    }));
    log.scrollTop = log.scrollHeight;
  });
  async function runChat() {
    chatStarted = true;
    $('#chatAgain').hidden = true;
    log.replaceChildren();
    replies.replaceChildren();
    await wait(500);
    for (const step of G.chat) {
      await say(step.say);
      if (!step.choices) continue;
      const c = await choose(step.choices);
      if (c.love) rainHearts(18);
      await wait(400);
      await say(c.then);
    }
    const next = el('button', 'btn', 'ออกเดินทาง');
    next.dataset.go = 'trip';
    replies.append(next);
    $('#chatAgain').hidden = false;
  }
  $('#chatAgain').addEventListener('click', runChat);

  /* ---------- random trip ---------- */
  let lastTrip = -1;
  $('#roll').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    if (btn.getAttribute('aria-disabled')) return;
    btn.setAttribute('aria-disabled', 'true');
    const box = $('.boarding-main');
    box.setAttribute('aria-busy', 'true');
    $('#dest').classList.add('spin');
    for (let i = 0; i < 9; i++) {
      $('#dest').textContent = G.trips[(i + lastTrip + 1) % G.trips.length].to;
      await wait(60 + i * 14);
    }
    let n;
    do { n = Math.floor(Math.random() * G.trips.length); } while (n === lastTrip && G.trips.length > 1);
    lastTrip = n;
    $('#dest').classList.remove('spin');
    $('#dest').textContent = G.trips[n].to;
    $('#when').textContent = G.trips[n].when;
    $('#bring').textContent = G.trips[n].bring;
    btn.textContent = 'สุ่มใหม่';
    box.removeAttribute('aria-busy');
    btn.removeAttribute('aria-disabled');
  });

  /* ---------- game ---------- */
  const road = $('#road');
  const car = $('#car');
  let lane = 1, score = 0, items = [], raf = 0, last = 0, nextSpawn = 0, elapsed = 0;
  $$('.goal').forEach((n) => { n.textContent = G.heartsToWin; });

  function steer(n) {
    lane = Math.max(0, Math.min(2, n));
    car.style.transform = `translateX(${lane * 100}%)`;
  }
  steer(1);
  const laneAt = (e) => {
    const r = road.getBoundingClientRect();
    return Math.floor(((e.clientX - r.left) / r.width) * 3);
  };
  road.addEventListener('pointerdown', (e) => { if (raf) steer(laneAt(e)); });
  road.addEventListener('pointermove', (e) => { if (raf && e.buttons) steer(laneAt(e)); });
  document.addEventListener('keydown', (e) => {
    if (!raf) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      steer(lane + (e.key === 'ArrowLeft' ? -1 : 1));
    }
  });

  function bump(cls) {
    car.classList.remove('hit', 'yum');
    void car.offsetWidth;
    car.classList.add(cls);
  }
  function setScore(n) {
    score = Math.max(0, Math.min(G.heartsToWin, n));
    $('#score').textContent = score;
  }
  function spawn() {
    const r = Math.random();
    const kind = r < 0.6 ? 'heart' : r < 0.74 ? 'plate' : 'plan';
    const node = icon(kind);
    $('#items').append(node);
    items.push({ kind, node, lane: Math.floor(Math.random() * 3), y: -60 });
  }
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    elapsed += dt;
    const h = road.clientHeight, w = road.clientWidth;
    const speed = h * (0.5 + Math.min(elapsed * 0.006, 0.25));
    nextSpawn -= dt;
    if (nextSpawn <= 0) { spawn(); nextSpawn = 0.72; }
    const carTop = car.offsetTop, carEnd = carTop + car.offsetHeight * 0.7;
    items = items.filter((it) => {
      it.y += speed * dt;
      it.node.style.transform = `translate(${((it.lane + 0.5) * w) / 3}px, ${it.y}px)`;
      if (it.lane === lane && it.y + 42 > carTop && it.y + 10 < carEnd) {
        if (it.kind === 'plan') { setScore(score - 1); bump('hit'); }
        else { setScore(score + (it.kind === 'plate' ? 2 : 1)); bump('yum'); }
        it.node.remove();
        return false;
      }
      if (it.y > h) { it.node.remove(); return false; }
      return true;
    });
    if (score >= G.heartsToWin) return win();
    raf = requestAnimationFrame(frame);
  }
  function stopGame() {
    cancelAnimationFrame(raf);
    raf = 0;
    items.forEach((i) => i.node.remove());
    items = [];
    road.classList.remove('running');
    $('#overlay').hidden = false;
  }
  function win() {
    stopGame();
    const text = 'หัวใจครบแล้ว ไม่มีแพ\u2060ลนสักใบ แต่ก็ถึงจนได้';
    $('#overlayText').textContent = text;
    $('#gameStatus').textContent = text;
    $('#play').textContent = 'เล่นอีกรอบ';
    $('#skip').textContent = 'ไปหม่ำๆกัน';
    $('#skip').className = 'btn';
    $('#play').className = 'text-btn';
    $('#overlay').insertBefore($('#skip'), $('#play'));
    $('#skip').focus({ preventScroll: true });
    rainHearts(28);
  }
  $('#play').addEventListener('click', () => {
    stopGame();
    setScore(0);
    steer(1);
    elapsed = 0;
    nextSpawn = 0.3;
    $('#gameStatus').textContent = '';
    $('#overlay').hidden = true;
    road.classList.add('running');
    road.focus({ preventScroll: true });
    road.scrollIntoView({ block: 'nearest' });
    last = performance.now();
    raf = requestAnimationFrame(frame);
  });

  /* ---------- gallery ---------- */
  const pair = (x, y, s) => `<use href="#him" x="${x}" y="${y}" width="${s}" height="${s}"/><use href="#her" x="${x + s * 0.86}" y="${y}" width="${s}" height="${s}"/>`;
  const dots = (list, r, fill) => list.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join('');
  const L = 'stroke="#3d0f1f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  // Backgrounds run far past the 400x400 box so any crop shape stays filled.
  const ART = {
    sea: `<path fill="#ffd977" d="M-400-400h1200v1200H-400z"/><circle cx="292" cy="150" r="54" fill="#c92c43"/>
      <path fill="#2c6658" ${L} d="M-400 178h1200v400H-400z"/><path fill="none" stroke="#fff6ee" stroke-width="4" stroke-linecap="round" d="M-60 205h70M60 222h90M240 204h110M330 228h120M-120 235h80M470 200h60"/>
      <path fill="#f9cbd3" ${L} d="M-400 262q100-22 200 0t200 0 200 0 200 0 200 0 200 0v500H-400z"/>${pair(90, 196, 118)}`,
    dinner: `<path fill="#c92c43" d="M-400-400h1200v1200H-400z"/><path stroke="#3d0f1f" stroke-width="3" d="M200-400V82"/><path fill="#ffd977" ${L} d="M150 118q0-40 50-40t50 40z"/>
      <path fill="#e2566a" d="M150 120h100l110 180H40z"/>${pair(74, 146, 136)}
      <path fill="#fff6ee" ${L} d="M-400 272h1200v400H-400z"/><use href="#plate" x="62" y="282" width="112" height="86"/><use href="#plate" x="226" y="282" width="112" height="86"/>`,
    mist: `<path fill="#f9cbd3" d="M-400-400h1200v1200H-400z"/><circle cx="110" cy="96" r="34" fill="#ffd977"/>
      <path fill="#7fa596" d="M-400 260L-160 130-40 220 120 90l130 120 100-90 170 140 280-80v500H-400z"/><rect x="-400" y="212" width="1200" height="26" rx="13" fill="#fff6ee" opacity=".85"/>
      <path fill="#2c6658" ${L} d="M-400 300q240-60 460-20t340-20 400 20v400H-400z"/><rect x="-60" y="336" width="300" height="24" rx="12" fill="#fff6ee" opacity=".8"/>${pair(104, 192, 106)}`,
    road: `<path fill="#f9cbd3" d="M-400-400h1200v1200H-400z"/><circle cx="60" cy="120" r="40" fill="#fff6ee"/>
      <path fill="#2c6658" ${L} d="M-400 220q200-70 400-20t400-20 400 30v400H-400z"/><path fill="#3d0f1f" d="M-400 304h1200v400H-400z"/>
      <path stroke="#ffd977" stroke-width="6" stroke-dasharray="44 32" d="M-400 346h1200"/>
      ${pair(118, 138, 92)}<path fill="#c92c43" ${L} d="M66 262q0-44 44-44h196l42 34q18 6 18 26v34H66z"/>
      <path fill="#ffd977" ${L} d="M352 268h14v18h-14z"/><g fill="#fff6ee" stroke="#3d0f1f" stroke-width="9"><circle cx="128" cy="312" r="21"/><circle cx="302" cy="312" r="21"/></g>
      <g fill="#ffd977" ${L}><rect x="76" y="188" width="38" height="32" rx="4"/></g>`,
    stars: `<path fill="#3d0f1f" d="M-400-400h1200v1200H-400z"/>${dots([[-60, 90], [-120, 180], [20, 60], [70, 140], [130, 50], [190, 110], [250, 40], [300, 130], [360, 70], [30, 200], [420, 160], [480, 60], [540, 130], [340, 190]], 4, '#ffd977')}
      <path fill="#fff6ee" d="M318 66a34 34 0 1 0 30 50 28 28 0 0 1-30-50z" opacity=".95"/>
      <path fill="#2c6658" d="M-400 290q300-50 600-10t600-10v500H-400z"/><path fill="#c92c43" ${L} d="M196 128L338 312H54z"/><path fill="#ffd977" ${L} d="M196 160l74 152H122z"/>${pair(118, 226, 84)}`,
    market: `<path fill="#6d1a33" d="M-400-400h1200v1200H-400z"/>
      <path fill="none" stroke="#fff6ee" stroke-width="2.5" d="M-200 60q100 70 200 0t200 0 200 0 200 0"/>${dots([[-150, 88], [-100, 96], [-50, 88], [50, 32], [100, 25], [150, 32], [250, 88], [300, 96], [350, 88], [450, 32], [500, 25]], 9, '#ffd977')}
      <path fill="#fff6ee" ${L} d="M30 142h340v44H30z"/><path fill="#c92c43" d="M32 144h54v41H32zM142 144h56v41h-56zM256 144h56v41h-56z"/><path stroke="#3d0f1f" stroke-width="5" d="M46 186v130M354 186v130"/>
      ${pair(90, 186, 118)}<path fill="#3d0f1f" d="M-400 300h1200v400H-400z"/><path fill="#ffd977" ${L} d="M30 284h340v62H30z"/>
      <g fill="#c92c43" ${L}><path d="M80 304v32M120 304v32M160 304v32"/><circle cx="80" cy="298" r="9"/><circle cx="120" cy="298" r="9"/><circle cx="160" cy="298" r="9"/></g><use href="#plate" x="240" y="266" width="76" height="60"/>`,
  };
  function picture(item) {
    if (item.photo) {
      const img = el('img');
      img.src = item.photo;
      img.alt = item.title;
      return img;
    }
    const t = document.createElement('template');
    t.innerHTML = `<svg viewBox="20 50 360 310" role="img" aria-label="ภาพวาดเราสองคน ${item.title}">${ART[item.art]}</svg>`;
    return t.content.firstChild;
  }
  const viewer = $('#viewer');
  let shown = 0;
  function show(i) {
    shown = (i + G.gallery.length) % G.gallery.length;
    const item = G.gallery[shown];
    $('#vArt').replaceChildren(picture(item));
    $('#vTitle').textContent = item.title;
    $('#vCap').textContent = item.caption;
  }
  G.gallery.forEach((item, i) => {
    const b = el('button', 'card');
    const art = el('span', 'art');
    art.append(picture(item));
    b.append(art, item.title);
    b.addEventListener('click', () => { show(i); viewer.showModal(); });
    $('#cards').append(b);
  });
  $('#vPrev').addEventListener('click', () => show(shown - 1));
  $('#vNext').addEventListener('click', () => show(shown + 1));
  $('#vClose').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(shown - 1);
    if (e.key === 'ArrowRight') show(shown + 1);
  });
  let touchX = null;
  $('#vArt').addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  $('#vArt').addEventListener('touchend', (e) => {
    const d = e.changedTouches[0].clientX - touchX;
    if (Math.abs(d) > 45) show(shown + (d < 0 ? 1 : -1));
  });

  /* ---------- letter & love meter ---------- */
  // Count calendar days in Thailand (UTC+7), whatever the phone's timezone.
  const today = Math.floor((Date.now() + 7 * 36e5) / 864e5);
  $('#days').textContent = (today - Date.UTC(year, month - 1, day) / 864e5).toLocaleString('en-US');

  const LOVE_GOAL = 10;
  let loveClicks = 0;

  function spawnShards() {
    const layer = $('#loveShards');
    layer.replaceChildren();
    const count = 24;
    for (let i = 0; i < count; i++) {
      const s = el('span', 'love-shard');
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const dist = 90 + Math.random() * 140;
      s.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      s.style.setProperty('--dy', `${Math.sin(angle) * dist - 20}px`);
      s.style.setProperty('--rot', `${Math.random() * 540 - 270}deg`);
      layer.append(s);
    }
  }

  function resetLoveMeter() {
    loveClicks = 0;
    $('#loveMeterStage').classList.remove('broken', 'shake');
    $('#loveShards').replaceChildren();
    $('#loveTubeFill').style.width = '0%';
    $('#loveTubeText').textContent = `0 / ${LOVE_GOAL}`;
    $('#loveMeterBtn').disabled = false;
    $('#loveMeterBtn').textContent = 'กดรักอีก ❤️';
    $('#loveMeterReset').hidden = true;
    $('#loveBurstMsg').hidden = true;
  }

  $('#loveMeterBtn').addEventListener('click', async () => {
    if (loveClicks >= LOVE_GOAL) return;
    loveClicks += 1;
    $('#loveTubeFill').style.width = `${(loveClicks / LOVE_GOAL) * 100}%`;
    $('#loveTubeText').textContent = `${loveClicks} / ${LOVE_GOAL}`;

    const stage = $('#loveMeterStage');
    stage.classList.remove('shake');
    void stage.offsetWidth;
    stage.classList.add('shake');

    if (loveClicks === LOVE_GOAL) {
      $('#loveMeterBtn').disabled = true;
      await wait(240);
      stage.classList.add('broken');
      spawnShards();
      rainHearts(42);
      $('#loveBurstMsg').hidden = false;
      $('#loveMeterReset').hidden = false;
    }
  });

  $('#loveMeterReset').addEventListener('click', resetLoveMeter);

  $('#envelope').addEventListener('click', () => {
    const p = $('#paper');
    const love = el('button', 'btn', 'รักเหมือนกัน');
    love.addEventListener('click', () => { love.textContent = 'รักอีก'; rainHearts(36); });
    p.replaceChildren(el('h3', '', G.letter.to), ...G.letter.body.map((t) => el('p', '', t)), el('p', 'sign', G.letter.from), love);
    $('#envelope').hidden = true;
    $('#envelope').setAttribute('aria-expanded', 'true');
    p.hidden = false;
    if ($('#toLove')) $('#toLove').hidden = false;
    p.focus({ preventScroll: true });
    scrollTo({ top: p.offsetTop - 84, behavior: 'smooth' }); // offsetTop ignores the unfold animation
    rainHearts(24);
  });

  function rainHearts(n) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (let i = 0; i < n; i++) {
      const h = icon('heart');
      const size = 16 + Math.random() * 26;
      h.setAttribute('class', 'fall');
      h.style.cssText = `left:${Math.random() * 100}vw;width:${size}px;height:${size}px;animation-duration:${2.2 + Math.random() * 2}s;animation-delay:${Math.random() * 0.8}s;--dx:${Math.random() * 120 - 60}px;--r:${Math.random() * 360 - 180}deg`;
      h.addEventListener('animationend', () => h.remove());
      document.body.append(h);
    }
  }

  // A refresh after unlocking returns to the same stop.
  const at = store.get('at');
  if (STOPS.includes(at)) go(at);
})();
