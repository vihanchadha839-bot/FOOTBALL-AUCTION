// PitchRival - Game Logic

const state = {
  clubName: 'Apex United FC',
  clubColor: '#22a85f',
  philosophy: 'Gegenpress',
  budget: 47.5,
  signings: [],
  formation: '4-3-3',
  squadTab: 'xi',
  matchRunning: false,
  matchMin: 0,
  matchScore: [0, 0],
  matchStats: { poss: [50, 50], shots: [0, 0], xg: [0, 0], corners: [0, 0] },
  commentary: [],
  auctionTimer: 28,
  auctionTimerRef: null,
  currentAuctionIdx: 0,
  currentBid: 42.0,
  bidLeader: 'FC Dynamo Madrid',
  autoBid: false,
};

const LEAGUE_TEAMS = [
  { name: 'Apex United FC', my: true, p: 4, w: 3, d: 1, l: 0, gf: 11, ga: 4, form: ['W','W','D','W'] },
  { name: 'FC Dynamo Madrid', p: 4, w: 3, d: 1, l: 0, gf: 9, ga: 3, form: ['W','W','W','D'] },
  { name: 'Red Phoenix', p: 4, w: 3, d: 0, l: 1, gf: 8, ga: 5, form: ['W','L','W','W'] },
  { name: 'Blue Storm City', p: 4, w: 2, d: 2, l: 0, gf: 7, ga: 4, form: ['D','W','D','W'] },
  { name: 'Galaxy FC', p: 4, w: 2, d: 1, l: 1, gf: 6, ga: 5, form: ['W','D','L','W'] },
  { name: 'Iron Lions', p: 4, w: 2, d: 0, l: 2, gf: 5, ga: 6, form: ['W','L','W','L'] },
  { name: 'Nova Athletic', p: 4, w: 1, d: 2, l: 1, gf: 5, ga: 6, form: ['D','W','L','D'] },
  { name: 'Crystal Palace Utd', p: 4, w: 1, d: 1, l: 2, gf: 4, ga: 7, form: ['L','W','D','L'] },
  { name: 'Thunder FC', p: 4, w: 1, d: 0, l: 3, gf: 3, ga: 8, form: ['L','W','L','L'] },
  { name: 'Silver Stars', p: 4, w: 0, d: 2, l: 2, gf: 3, ga: 7, form: ['D','L','D','L'] },
  { name: 'Harbor Town', p: 4, w: 0, d: 1, l: 3, gf: 2, ga: 9, form: ['L','L','D','L'] },
  { name: 'Valley Rangers', p: 4, w: 0, d: 1, l: 3, gf: 1, ga: 10, form: ['L','D','L','L'] },
];

const PLAYERS_POOL = [
  { name: 'K. Mbappé', pos: 'ST', nat: '🇫🇷', age: 25, ovr: 88, pot: 93, val: 120, attrs: { PAC: 96, SHO: 88, PAS: 82 } },
  { name: 'J. Bellingham', pos: 'CAM', nat: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', age: 21, ovr: 87, pot: 95, val: 130, attrs: { DRI: 88, PAS: 85, PHY: 82 } },
  { name: 'V. Junior', pos: 'LW', nat: '🇧🇷', age: 23, ovr: 86, pot: 91, val: 110, attrs: { PAC: 95, DRI: 92, SHO: 78 } },
  { name: 'R. Yamal', pos: 'RW', nat: '🇪🇸', age: 17, ovr: 84, pot: 97, val: 80, attrs: { DRI: 90, PAS: 84, PAC: 88 } },
  { name: 'W. Saliba', pos: 'CB', nat: '🇫🇷', age: 23, ovr: 85, pot: 92, val: 70, attrs: { DEF: 87, PHY: 84, PAS: 72 } },
  { name: 'T. Alexander-Arnold', pos: 'RB', nat: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', age: 25, ovr: 84, pot: 88, val: 65, attrs: { PAS: 91, DRI: 82, DEF: 78 } },
  { name: 'F. de Jong', pos: 'CM', nat: '🇳🇱', age: 27, ovr: 85, pot: 88, val: 75, attrs: { PAS: 88, DRI: 84, DEF: 74 } },
  { name: 'R. Yamal', pos: 'RW', nat: '🇪🇸', age: 17, ovr: 83, pot: 96, val: 60, attrs: { DRI: 89, PAC: 87, SHO: 76 } },
];

const SQUAD = [
  { name: 'M. Alisson', pos: 'GK', nat: '🇧🇷', age: 31, ovr: 89, xi: true },
  { name: 'T. Alexander-Arnold', pos: 'RB', nat: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', age: 25, ovr: 84, xi: true },
  { name: 'V. van Dijk', pos: 'CB', nat: '🇳🇱', age: 32, ovr: 88, xi: true },
  { name: 'R. Dias', pos: 'CB', nat: '🇵🇹', age: 27, ovr: 87, xi: true },
  { name: 'A. Davies', pos: 'LB', nat: '🇨🇦', age: 23, ovr: 84, xi: true },
  { name: 'R. Casemiro', pos: 'CDM', nat: '🇧🇷', age: 32, ovr: 84, xi: true },
  { name: 'F. de Jong', pos: 'CM', nat: '🇳🇱', age: 27, ovr: 85, xi: true },
  { name: 'B. Fernandes', pos: 'CAM', nat: '🇵🇹', age: 29, ovr: 86, xi: true },
  { name: 'M. Salah', pos: 'RW', nat: '🇪🇬', age: 31, ovr: 88, xi: true },
  { name: 'L. Díaz', pos: 'LW', nat: '🇨🇴', age: 27, ovr: 83, xi: true },
  { name: 'E. Haaland', pos: 'ST', nat: '🇳🇴', age: 23, ovr: 91, xi: true },
  { name: 'D. Kelleher', pos: 'GK', nat: '🇮🇪', age: 25, ovr: 76, xi: false },
  { name: 'N. Militão', pos: 'CB', nat: '🇧🇷', age: 26, ovr: 82, xi: false },
  { name: 'I. Gundogan', pos: 'CM', nat: '🇩🇪', age: 33, ovr: 81, xi: false },
  { name: 'R. Mahrez', pos: 'RW', nat: '🇩🇿', age: 33, ovr: 80, xi: false },
  { name: 'D. Núñez', pos: 'ST', nat: '🇺🇾', age: 24, ovr: 82, xi: false },
  { name: 'Y. Cherki', pos: 'CAM', nat: '🇫🇷', age: 21, ovr: 77, xi: false },
  { name: 'M. Ndidi', pos: 'CDM', nat: '🇳🇬', age: 27, ovr: 79, xi: false },
];

const FORMATIONS = {
  '4-3-3': [
    {x:50,y:90},{x:15,y:72},{x:35,y:68},{x:65,y:68},{x:85,y:72},
    {x:22,y:48},{x:50,y:44},{x:78,y:48},
    {x:20,y:22},{x:50,y:16},{x:80,y:22},
  ],
  '4-2-3-1': [
    {x:50,y:90},{x:15,y:72},{x:35,y:70},{x:65,y:70},{x:85,y:72},
    {x:35,y:54},{x:65,y:54},
    {x:20,y:34},{x:50,y:30},{x:80,y:34},
    {x:50,y:14},
  ],
  '4-4-2': [
    {x:50,y:90},{x:15,y:72},{x:35,y:70},{x:65,y:70},{x:85,y:72},
    {x:15,y:50},{x:38,y:47},{x:62,y:47},{x:85,y:50},
    {x:35,y:20},{x:65,y:20},
  ],
  '5-3-2': [
    {x:50,y:90},{x:10,y:72},{x:28,y:70},{x:50,y:68},{x:72,y:70},{x:90,y:72},
    {x:25,y:47},{x:50,y:44},{x:75,y:47},
    {x:35,y:18},{x:65,y:18},
  ],
  '3-5-2': [
    {x:50,y:90},{x:25,y:70},{x:50,y:68},{x:75,y:70},
    {x:10,y:52},{x:30,y:48},{x:50,y:44},{x:70,y:48},{x:90,y:52},
    {x:35,y:18},{x:65,y:18},
  ],
};

const COMMENTARY = {
  normal: ['The ball is worked across midfield.','A long ball is cleared.','Neat interplay on the right flank.','The keeper claims a cross.','A free-kick is won in a dangerous position.','Good pressing from the home side.','Quick counter-attack is snuffed out.','The defensive line holds firm.','A corner is headed away.','The referee books a player for a late challenge.'],
  chance: ['A great chance! Shot goes narrowly wide!','The keeper makes a brilliant save!','Header from the corner - just over the bar!','One-on-one with the keeper — saved!','A stunning strike rattles the crossbar!'],
  goal_h: ['GOAL! The home side take the lead!','GOOOAL! Clinical finish! What a strike!','It\'s in! Beautiful team move ends with a neat finish!','GOAL! The striker slots it home with composure!'],
  goal_a: ['GOAL! The away team level it up!','It\'s in the net! The away striker beats the keeper!','GOAL! Sucker-punch from the visitors!'],
  card: ['Yellow card! The referee has had enough.','The referee shows yellow. Controversial decision!'],
  injury: ['A player goes down clutching their hamstring.','Treatment needed on the pitch after a challenge.'],
};

const ANALYSIS = [
  { cat: 'Attack', grade: 'A+', pct: 95 },
  { cat: 'Midfield', grade: 'B+', pct: 78 },
  { cat: 'Defense', grade: 'A', pct: 88 },
  { cat: 'Depth', grade: 'C+', pct: 62 },
];

function showNotif(msg, err = false) {
  const n = document.getElementById('notif');
  n.textContent = msg;
  n.className = 'notif' + (err ? ' error' : '');
  n.classList.add('show');
  setTimeout(() => n.classList.remove('show'), 3000);
}

function selectColor(el) {
  document.querySelectorAll('.color-opt').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected');
  state.clubColor = el.dataset.color;
}

function selectPhil(el) {
  document.querySelectorAll('.phil-btn').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected');
  state.philosophy = el.dataset.phil;
}

function createClub() {
  const name = document.getElementById('club-name-input').value.trim();
  if (!name) { showNotif('Please enter a club name', true); return; }
  state.clubName = name;
  LEAGUE_TEAMS[0].name = name;
  document.getElementById('topbar').style.display = 'flex';
  renderDashboard();
  renderLeague();
  renderAuction();
  renderSquad();
  showScreen('dashboard');
  showNotif('🎉 ' + name + ' created! Welcome to the Premier Division!');
}

function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + name).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const map = { dashboard: 0, league: 1, auction: 2, squad: 3, match: 4 };
  document.querySelectorAll('.nav-btn')[map[name]].classList.add('active');
  if (name === 'squad') renderPitch();
}

function initials(name) {
  return name.split(' ').map(w => w[0] || '').slice(0, 2).join('').toUpperCase();
}

function renderDashboard() {
  const cn = state.clubName;
  document.getElementById('hero-club-name').textContent = cn;
  document.getElementById('hero-philosophy').textContent = '⚡ ' + state.philosophy + ' · Premier Division';
  const badge = document.getElementById('club-badge-hero');
  badge.textContent = initials(cn);
  badge.style.background = state.clubColor + '33';
  badge.style.color = state.clubColor;
  badge.style.border = '3px solid ' + state.clubColor;
  document.getElementById('home-name-m').textContent = cn.split(' ')[0];
  document.getElementById('hero-form').innerHTML = ['W','W','D','W'].map(f =>
    `<div class="form-dot ${f}">${f}</div>`).join('');
  document.getElementById('analysis-grid').innerHTML = ANALYSIS.map(a => {
    const colors = { A: '#22c55e', B: 'var(--green2)', C: 'var(--gold)', D: 'var(--red)' };
    const col = colors[a.grade[0]] || '#888';
    return `<div class="analysis-item"><div class="analysis-cat">${a.cat}</div><div class="analysis-grade grade-${a.grade[0]}">${a.grade}</div><div class="grade-bar"><div class="grade-fill" style="width:${a.pct}%;background:${col}"></div></div></div>`;
  }).join('');
  document.getElementById('ai-tip').textContent = '💡 Consider signing a backup striker — Haaland has no real alternative. Your wage budget is at 68%, be careful in the next window.';
  const fx = [
    { h: cn, a: 'Iron Lions', sh: 2, sa: 0 },
    { h: 'Galaxy FC', a: cn, sh: 1, sa: 1 },
    { h: cn, a: 'Blue Storm', sh: 3, sa: 0 },
    { h: 'Red Phoenix', a: cn, sh: 1, sa: 2 },
  ];
  document.getElementById('fixtures-list').innerHTML = fx.map(f =>
    `<div class="fixture"><div class="fixture-team" style="text-align:right;flex:1">${f.h}</div><div style="font-family:var(--font);font-size:16px;font-weight:900;min-width:48px;text-align:center;color:var(--gold)">${f.sh}–${f.sa}</div><div class="fixture-team" style="flex:1">${f.a}</div><span class="badge badge-green" style="font-size:10px">FT</span></div>`
  ).join('');
  document.getElementById('budget-display').textContent = state.budget.toFixed(1);
}

function renderLeague() {
  const sorted = [...LEAGUE_TEAMS].sort((a, b) => {
    const ap = a.w * 3 + a.d, bp = b.w * 3 + b.d;
    if (bp !== ap) return bp - ap;
    return (b.gf - b.ga) - (a.gf - a.ga);
  });
  document.getElementById('league-tbody').innerHTML = sorted.map((t, i) => {
    const pos = i + 1;
    let pc = pos === 1 ? 'pos-1' : pos === 2 ? 'pos-2' : pos === 3 ? 'pos-3' : pos <= 4 ? 'pos-cl' : pos === 5 ? 'pos-el' : pos >= 10 ? 'pos-rel' : '';
    const pts = t.w * 3 + t.d;
    const gd = t.gf - t.ga;
    const formHtml = t.form.map(f => `<div class="form-dot ${f}" style="width:16px;height:16px;font-size:9px">${f}</div>`).join('');
    return `<tr class="${t.my ? 'my-team' : ''}">
      <td><span class="pos-badge ${pc}">${pos}</span></td>
      <td style="font-family:var(--font);font-size:15px;font-weight:700">${t.my ? '<b>' + t.name + '</b>' : t.name}${t.my ? ' ◀' : ''}</td>
      <td>${t.p}</td><td>${t.w}</td><td>${t.d}</td><td>${t.l}</td>
      <td>${t.gf}</td><td>${t.ga}</td>
      <td style="color:${gd > 0 ? 'var(--green2)' : gd < 0 ? 'var(--red)' : 'var(--muted)'}">${gd > 0 ? '+' : ''}${gd}</td>
      <td><div class="form-dots">${formHtml}</div></td>
      <td class="pts">${pts}</td>
    </tr>`;
  }).join('');
}

function renderAuction() {
  const colors = ['#3498db', '#e74c3c', '#9b59b6', '#f0b429', '#22a85f', '#e67e22'];
  const avatars = ['DM', 'RP', 'GF', 'AU', 'IL', 'NS'];
  document.getElementById('bidder-avatars').innerHTML = avatars.map((a, i) =>
    `<div class="bidder-av" style="background:${colors[i]}33;color:${colors[i]}">${a}</div>`).join('');
  document.getElementById('auction-queue').innerHTML = PLAYERS_POOL.map((p, i) =>
    `<div class="queue-item ${i === 0 ? 'current' : ''}" onclick="selectAuctionPlayer(${i})">
      <div class="queue-ovr">${p.ovr}</div>
      <div class="queue-info"><div class="queue-name">${p.nat} ${p.name}</div><div class="queue-pos">${p.pos} · Age ${p.age}</div></div>
      <div class="queue-val">€${p.val}M</div>
    </div>`).join('');
  renderAuctionPlayer(0);
  resetBidLog();
  startAuctionTimer();
  document.getElementById('my-signings').innerHTML = '<div style="color:var(--muted);font-size:12px;text-align:center;padding:8px">No signings yet this window</div>';
  document.getElementById('auction-budget').textContent = state.budget.toFixed(1);
}

function resetBidLog() {
  const bids = [
    { user: 'FC Dynamo Madrid', amt: 42.0, col: '#3498db' },
    { user: 'Red Phoenix', amt: 38.5, col: '#e74c3c' },
    { user: 'Galaxy FC', amt: 35.0, col: '#9b59b6' },
    { user: 'You', amt: 32.0, col: '#22a85f' },
    { user: 'Iron Lions', amt: 28.0, col: '#f0b429' },
  ];
  document.getElementById('bid-log').innerHTML = bids.map(b =>
    `<div class="bid-entry"><div class="bid-user" style="color:${b.col}">${b.user}</div><div class="bid-amount">€${b.amt.toFixed(1)}M</div></div>`).join('');
}

function renderAuctionPlayer(idx) {
  const p = PLAYERS_POOL[idx];
  if (!p) return;
  document.getElementById('auction-ovr').textContent = p.ovr;
  document.getElementById('auction-name').textContent = p.name;
  document.getElementById('auction-meta').textContent = p.pos + ' · ' + p.nat + ' · Age ' + p.age;
  document.getElementById('auction-portrait').textContent = p.nat;
  document.getElementById('auction-attrs').innerHTML = Object.entries(p.attrs).map(([k, v]) =>
    `<div class="attr"><div class="attr-val">${v}</div><div class="attr-lbl">${k}</div></div>`).join('');
}

function selectAuctionPlayer(idx) {
  document.querySelectorAll('.queue-item').forEach((e, i) => e.classList.toggle('current', i === idx));
  state.currentAuctionIdx = idx;
  state.currentBid = Math.round(PLAYERS_POOL[idx].val * 0.35 * 10) / 10;
  state.bidLeader = 'Galaxy FC';
  document.getElementById('current-bid-val').textContent = state.currentBid.toFixed(1);
  document.getElementById('bid-leader').textContent = '— Galaxy FC';
  renderAuctionPlayer(idx);
  clearInterval(state.auctionTimerRef);
  state.auctionTimer = 30;
  resetBidLog();
  startAuctionTimer();
}

function startAuctionTimer() {
  clearInterval(state.auctionTimerRef);
  state.auctionTimerRef = setInterval(() => {
    state.auctionTimer--;
    const td = document.getElementById('timer-display');
    td.textContent = state.auctionTimer;
    td.style.color = state.auctionTimer <= 10 ? 'var(--red)' : 'var(--gold)';
    if (state.auctionTimer % 7 === 0 && state.auctionTimer > 5) {
      const rivals = ['FC Dynamo Madrid', 'Red Phoenix', 'Iron Lions', 'Galaxy FC'];
      const r = rivals[Math.floor(Math.random() * rivals.length)];
      state.currentBid = +(state.currentBid + Math.round((0.5 + Math.random() * 2) * 2) / 2).toFixed(1);
      state.bidLeader = r;
      document.getElementById('current-bid-val').textContent = state.currentBid.toFixed(1);
      document.getElementById('bid-leader').textContent = '— ' + r;
      addBidEntry(r, state.currentBid, '#e74c3c');
    }
    if (state.auctionTimer <= 0) {
      clearInterval(state.auctionTimerRef);
      showNotif('🏆 ' + state.bidLeader + ' won ' + PLAYERS_POOL[state.currentAuctionIdx].name + '!');
    }
  }, 1000);
}

function addBidEntry(user, amt, col) {
  const bl = document.getElementById('bid-log');
  const entry = document.createElement('div');
  entry.className = 'bid-entry';
  entry.innerHTML = `<div class="bid-user" style="color:${col}">${user}</div><div class="bid-amount">€${amt.toFixed(1)}M</div>`;
  bl.prepend(entry);
  if (bl.children.length > 8) bl.removeChild(bl.lastChild);
}

function placeBid() {
  const inp = document.getElementById('bid-input');
  const val = parseFloat(inp.value);
  if (!val || val <= state.currentBid) { showNotif('Bid must exceed current bid!', true); return; }
  if (val > state.budget) { showNotif('Not enough budget!', true); return; }
  state.currentBid = val;
  state.bidLeader = 'You';
  document.getElementById('current-bid-val').textContent = state.currentBid.toFixed(1);
  document.getElementById('bid-leader').textContent = '— You (leading)';
  addBidEntry('You', state.currentBid, 'var(--green2)');
  clearInterval(state.auctionTimerRef);
  state.auctionTimer = 15;
  startAuctionTimer();
  inp.value = '';
  showNotif('✅ Bid placed! You are winning.');
}

function quickBid(amt) {
  document.getElementById('bid-input').value = (state.currentBid + amt).toFixed(1);
  placeBid();
}

function toggleAutoBid() {
  state.autoBid = !state.autoBid;
  const btn = document.getElementById('autobid-btn');
  btn.style.borderColor = state.autoBid ? 'var(--gold)' : '';
  btn.style.color = state.autoBid ? 'var(--gold)' : '';
  showNotif(state.autoBid ? '🤖 Auto-bid ON' : '🤖 Auto-bid OFF');
}

function renderSquad() {
  const xi = SQUAD.filter(p => p.xi);
  const bench = SQUAD.filter(p => !p.xi);
  const all = SQUAD;
  const players = state.squadTab === 'xi' ? xi : state.squadTab === 'bench' ? bench : all;
  const avg = Math.round(xi.reduce((s, p) => s + p.ovr, 0) / xi.length);
  document.getElementById('squad-ovr-badge').textContent = 'OVR ' + avg;
  document.getElementById('squad-count').textContent = SQUAD.length;
  document.getElementById('squad-list').innerHTML = players.map(p => {
    const pct = Math.round((p.ovr - 60) / 40 * 100);
    const col = p.ovr >= 85 ? '#22c55e' : p.ovr >= 80 ? 'var(--green2)' : p.ovr >= 75 ? 'var(--gold)' : 'var(--muted)';
    return `<div class="squad-row" onclick="this.parentElement.querySelectorAll('.squad-row').forEach(r=>r.classList.remove('selected'));this.classList.add('selected')">
      <div class="squad-pos">${p.pos}</div>
      <div style="font-size:16px">${p.nat}</div>
      <div style="flex:1"><div class="squad-name">${p.name}</div><div class="ovr-bar" style="background:var(--border)"><div style="width:${pct}%;height:3px;border-radius:2px;background:${col}"></div></div></div>
      <div style="font-size:12px;color:var(--muted)">${p.age}</div>
      <div class="squad-ovr" style="color:${col}">${p.ovr}</div>
    </div>`;
  }).join('');
  renderPitch();
}

function setSquadTab(tab, btn) {
  state.squadTab = tab;
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  renderSquad();
}

function setFormation(f, btn) {
  state.formation = f;
  document.querySelectorAll('.form-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderPitch();
}

function renderPitch() {
  const pitch = document.getElementById('pitch');
  const slots = FORMATIONS[state.formation] || FORMATIONS['4-3-3'];
  const xi = SQUAD.filter(p => p.xi);
  pitch.querySelectorAll('.player-slot').forEach(e => e.remove());
  slots.forEach((slot, i) => {
    const p = xi[i] || { name: 'Empty', pos: '?', ovr: '–' };
    const col = p.ovr >= 85 ? '#22c55e' : p.ovr >= 80 ? 'var(--green2)' : p.ovr >= 75 ? 'var(--gold)' : 'var(--muted)';
    const div = document.createElement('div');
    div.className = 'player-slot';
    div.style.left = slot.x + '%';
    div.style.top = slot.y + '%';
    const sname = p.name.split(' ').pop();
    div.innerHTML = `<div class="player-token" style="border-color:${col}"><span style="color:${col};font-size:12px;font-family:var(--font);font-weight:900">${p.ovr}</span></div><div class="player-slot-name">${sname}</div>`;
    pitch.appendChild(div);
  });
}

// MATCH SIMULATION
let matchInterval = null;

function startSimulation() {
  if (state.matchRunning) return;
  state.matchRunning = true;
  state.matchMin = 0;
  state.matchScore = [0, 0];
  state.matchStats = { poss: [50, 50], shots: [0, 0], xg: [0, 0], corners: [0, 0] };
  const btn = document.getElementById('sim-btn');
  btn.disabled = true;
  btn.textContent = '⏳ LIVE';
  document.getElementById('commentary-log').innerHTML = '';
  document.getElementById('match-progress').style.width = '0%';
  matchInterval = setInterval(tickMatch, 350);
}

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function tickMatch() {
  state.matchMin++;
  document.getElementById('match-progress').style.width = (state.matchMin / 90 * 100) + '%';
  document.getElementById('match-min-display').textContent = state.matchMin + "'";
  const p = 43 + Math.round(Math.random() * 18);
  state.matchStats.poss = [p, 100 - p];
  const rand = Math.random();
  let comment = '', type = 'normal', isGoal = false;
  if (rand < 0.028) {
    type = 'goal_h'; state.matchScore[0]++; comment = pick(COMMENTARY.goal_h); isGoal = true;
    state.matchStats.shots[0]++; state.matchStats.xg[0] = +(state.matchStats.xg[0] + 0.35).toFixed(2);
  } else if (rand < 0.05) {
    type = 'goal_a'; state.matchScore[1]++; comment = pick(COMMENTARY.goal_a); isGoal = true;
    state.matchStats.shots[1]++; state.matchStats.xg[1] = +(state.matchStats.xg[1] + 0.35).toFixed(2);
  } else if (rand < 0.09) {
    comment = pick(COMMENTARY.chance);
    state.matchStats.shots[0]++; state.matchStats.xg[0] = +(state.matchStats.xg[0] + 0.15).toFixed(2);
  } else if (rand < 0.12) {
    comment = pick(COMMENTARY.chance);
    state.matchStats.shots[1]++; state.matchStats.xg[1] = +(state.matchStats.xg[1] + 0.12).toFixed(2);
  } else if (rand < 0.14) {
    comment = pick(COMMENTARY.card);
  } else if (state.matchMin % 5 === 0) {
    comment = pick(COMMENTARY.normal);
  }
  if (state.matchMin % 7 === 0) state.matchStats.corners[0]++;
  if (state.matchMin % 11 === 0) state.matchStats.corners[1]++;
  if (comment) {
    const log = document.getElementById('commentary-log');
    const line = document.createElement('div');
    line.className = 'comment-line';
    line.innerHTML = `<span class="comment-min">${state.matchMin}'</span><span class="comment-text ${isGoal ? 'comment-goal' : ''}">${isGoal ? '⚽ ' : ''}${comment}</span>`;
    log.prepend(line);
    if (log.children.length > 25) log.removeChild(log.lastChild);
  }
  updateMatchUI();
  if (state.matchMin >= 90) endMatch();
}

function updateMatchUI() {
  document.getElementById('match-score-display').textContent = state.matchScore[0] + ' – ' + state.matchScore[1];
  const s = state.matchStats;
  document.getElementById('stat-poss-h').textContent = s.poss[0] + '%';
  document.getElementById('stat-poss-a').textContent = s.poss[1] + '%';
  document.getElementById('bar-poss').style.width = s.poss[0] + '%';
  document.getElementById('stat-shots-h').textContent = s.shots[0];
  document.getElementById('stat-shots-a').textContent = s.shots[1];
  const ts = s.shots[0] + s.shots[1];
  document.getElementById('bar-shots').style.width = (ts ? Math.round(s.shots[0] / ts * 100) : 50) + '%';
  document.getElementById('stat-xg-h').textContent = s.xg[0].toFixed(1);
  document.getElementById('stat-xg-a').textContent = s.xg[1].toFixed(1);
  const tx = +(s.xg[0] + s.xg[1]).toFixed(1);
  document.getElementById('bar-xg').style.width = (tx ? Math.round(s.xg[0] / tx * 100) : 50) + '%';
  document.getElementById('stat-corners-h').textContent = s.corners[0];
  document.getElementById('stat-corners-a').textContent = s.corners[1];
}

function endMatch() {
  clearInterval(matchInterval);
  state.matchRunning = false;
  document.getElementById('match-min-display').textContent = 'Full Time';
  const btn = document.getElementById('sim-btn');
  btn.disabled = false;
  btn.textContent = '▶ NEW MATCH';
  const res = state.matchScore[0] > state.matchScore[1] ? 'WIN' : state.matchScore[0] === state.matchScore[1] ? 'DRAW' : 'LOSS';
  const prize = res === 'WIN' ? 1.5 : res === 'DRAW' ? 0.5 : 0;
  state.budget = +(state.budget + prize).toFixed(1);
  document.getElementById('budget-display').textContent = state.budget.toFixed(1);
  document.getElementById('auction-budget').textContent = state.budget.toFixed(1);
  if (res === 'WIN') showNotif(`🏆 Full Time! Won ${state.matchScore[0]}–${state.matchScore[1]}! +€${prize}M`);
  else if (res === 'DRAW') showNotif(`🤝 Full Time! ${state.matchScore[0]}–${state.matchScore[1]} Draw`);
  else showNotif(`😔 Full Time! Lost ${state.matchScore[0]}–${state.matchScore[1]}`);
}
