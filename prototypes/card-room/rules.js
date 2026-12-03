// PROTOTYPE - NOT FOR PRODUCTION
// Pure table rules for the four games: no drawing, no timers. Works in the page and in node.
// Cards are {r, s}: r 2..14 (14 = ace), s 0 spades, 1 hearts, 2 diamonds, 3 clubs.
(function (root) {
'use strict';
const R = {};
R.RANK = { 11: 'J', 12: 'Q', 13: 'K', 14: 'A' };
R.rankLabel = r => R.RANK[r] || String(r);

/** n shuffled-ready 52-card decks, each card a fresh object. */
R.deck = (n = 1) => {
  const d = [];
  for (let k = 0; k < n; k++) for (let s = 0; s < 4; s++) for (let r = 2; r <= 14; r++) d.push({ r, s });
  return d;
};
/** Fisher-Yates with the game's seeded rnd. */
R.shuffle = (a, rnd) => {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

// ---- Poker ------------------------------------------------------------------------------
const enc = (cat, k) => { let v = cat; for (let i = 0; i < 5; i++) v = v * 15 + (k[i] || 0); return v; };
/** Value of exactly five cards: higher is better; equal means a split. */
R.eval5 = c => {
  const rs = c.map(x => x.r).sort((a, b) => b - a);
  const flush = c.every(x => x.s === c[0].s);
  let sh = 0;
  if (new Set(rs).size === 5) {
    if (rs[0] - rs[4] === 4) sh = rs[0];
    else if (rs[0] === 14 && rs[1] === 5) sh = 5; // the wheel: ace plays low
  }
  const cnt = {}; rs.forEach(r => { cnt[r] = (cnt[r] || 0) + 1; });
  const g = Object.keys(cnt).map(r => [cnt[r], +r]).sort((a, b) => b[0] - a[0] || b[1] - a[1]);
  const kick = g.map(x => x[1]);
  if (sh && flush) return enc(8, [sh]);
  if (g[0][0] === 4) return enc(7, kick);
  if (g[0][0] === 3 && g[1][0] === 2) return enc(6, kick);
  if (flush) return enc(5, rs);
  if (sh) return enc(4, [sh]);
  if (g[0][0] === 3) return enc(3, kick);
  if (g[0][0] === 2 && g[1][0] === 2) return enc(2, kick);
  if (g[0][0] === 2) return enc(1, kick);
  return enc(0, rs);
};
/** Best five of any 5 to 7 cards: {v, cards}. */
R.best = cards => {
  let best = { v: -1, cards: [] };
  const n = cards.length, pick = [];
  (function rec(i) {
    if (pick.length === 5) { const v = R.eval5(pick); if (v > best.v) best = { v, cards: pick.slice() }; return; }
    for (let j = i; j <= n - (5 - pick.length); j++) { pick.push(cards[j]); rec(j + 1); pick.pop(); }
  })(0);
  return best;
};
R.CATS = ['High card', 'One pair', 'Two pair', 'Three of a kind', 'Straight', 'Flush', 'Full house', 'Four of a kind', 'Straight flush'];
const ONE = { 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 11: 'jack', 12: 'queen', 13: 'king', 14: 'ace' };
const many = r => ONE[r] + (r === 6 ? 'es' : 's');
/** Plain-words name of a hand value, as said at the table. */
R.handName = v => {
  const k = []; let x = v;
  for (let i = 0; i < 5; i++) { k.unshift(x % 15); x = Math.floor(x / 15); }
  const cat = x;
  switch (cat) {
    case 8: return k[0] === 14 ? 'Royal flush' : `Straight flush, ${ONE[k[0]]} high`;
    case 7: return `Four ${many(k[0])}`;
    case 6: return `Full house, ${many(k[0])} over ${many(k[1])}`;
    case 5: return `Flush, ${ONE[k[0]]} high`;
    case 4: return `Straight, ${ONE[k[0]]} high`;
    case 3: return `Three ${many(k[0])}`;
    case 2: return `Two pair, ${many(k[0])} and ${many(k[1])}`;
    case 1: return `Pair of ${many(k[0])}`;
    default: return `${ONE[k[0]][0].toUpperCase() + ONE[k[0]].slice(1)} high`;
  }
};
/**
 * Main pot and side pots from what each seat put in this hand.
 * contrib[i]: chips in; live[i]: still holding cards. Folded chips stay in the pots they reached.
 */
R.pots = (contrib, live) => {
  const levels = [...new Set(contrib.filter((c, i) => c > 0 && live[i]))].sort((a, b) => a - b);
  const pots = []; let prev = 0;
  for (const L of levels) {
    let amount = 0;
    contrib.forEach(c => { amount += Math.max(0, Math.min(c, L) - prev); });
    const eligible = contrib.map((c, i) => (live[i] && c >= L ? i : -1)).filter(i => i >= 0);
    if (pots.length && pots[pots.length - 1].eligible.length === eligible.length) pots[pots.length - 1].amount += amount;
    else pots.push({ amount, eligible });
    prev = L;
  }
  let rest = 0; contrib.forEach(c => { rest += Math.max(0, c - prev); });
  if (rest && pots.length) pots[pots.length - 1].amount += rest;
  return pots;
};

// ---- Blackjack --------------------------------------------------------------------------
/** {total, soft}: aces 11 unless that busts, faces 10. */
R.bjTotal = cs => {
  let t = 0, aces = 0;
  for (const c of cs) { if (c.r === 14) { aces++; t += 11; } else t += Math.min(c.r, 10); }
  while (t > 21 && aces) { t -= 10; aces--; }
  return { total: t, soft: aces > 0 };
};
R.isNatural = cs => cs.length === 2 && R.bjTotal(cs).total === 21;
/** Dealer draws to 16 and stands on every 17, soft ones too. */
R.dealerDraws = cs => R.bjTotal(cs).total < 17;

// ---- Baccarat ---------------------------------------------------------------------------
R.bacValue = c => (c.r === 14 ? 1 : c.r >= 10 ? 0 : c.r);
R.bacPoint = cs => cs.reduce((t, c) => t + R.bacValue(c), 0) % 10;
/** Standard punto banco tableau: does the banker draw, given the player's third card (or null)? */
R.bankerDraws = (bp, third) => {
  if (third == null) return bp <= 5;
  const v = R.bacValue(third);
  if (bp <= 2) return true;
  if (bp === 3) return v !== 8;
  if (bp === 4) return v >= 2 && v <= 7;
  if (bp === 5) return v >= 4 && v <= 7;
  if (bp === 6) return v === 6 || v === 7;
  return false;
};
/** One coup from draw(): {player, banker, order: [['p'|'b', card]], winner: 'player'|'banker'|'tie'}. */
R.baccaratCoup = draw => {
  const P = [], B = [], order = [];
  const give = (h, who) => { const c = draw(); h.push(c); order.push([who, c]); return c; };
  give(P, 'p'); give(B, 'b'); give(P, 'p'); give(B, 'b');
  const p0 = R.bacPoint(P), b0 = R.bacPoint(B);
  if (p0 < 8 && b0 < 8) {
    let third = null;
    if (p0 <= 5) third = give(P, 'p');
    if (R.bankerDraws(b0, third)) give(B, 'b');
  }
  const p = R.bacPoint(P), b = R.bacPoint(B);
  return { player: P, banker: B, order, winner: p > b ? 'player' : b > p ? 'banker' : 'tie' };
};

// ---- Gin rummy --------------------------------------------------------------------------
const gr = c => (c.r === 14 ? 1 : c.r); // ace is low in gin
R.ginValue = c => Math.min(gr(c), 10);
R.ginSum = cs => cs.reduce((t, c) => t + R.ginValue(c), 0);
/** Every possible meld in a hand: sets of 3-4 of a rank, runs of 3+ in a suit. */
R.ginMelds = hand => {
  const out = [];
  for (let r = 1; r <= 13; r++) {
    const g = hand.filter(c => gr(c) === r);
    if (g.length >= 3) { out.push(g); if (g.length === 4) for (let i = 0; i < 4; i++) out.push(g.filter((_, j) => j !== i)); }
  }
  for (let s = 0; s < 4; s++) {
    const b = hand.filter(c => c.s === s).sort((x, y) => gr(x) - gr(y));
    for (let i = 0; i < b.length; i++) {
      let run = [b[i]];
      for (let j = i + 1; j < b.length && gr(b[j]) === gr(run[run.length - 1]) + 1; j++) {
        run = run.concat(b[j]); if (run.length >= 3) out.push(run);
      }
    }
  }
  return out;
};
/** Melds that leave the least deadwood: {melds, dead, pts}. */
R.ginBest = hand => {
  const all = R.ginMelds(hand);
  let best = { melds: [], dead: hand.slice(), pts: R.ginSum(hand) };
  const used = new Set(), chosen = [];
  (function rec(i) {
    const dead = hand.filter(c => !used.has(c)), p = R.ginSum(dead);
    if (p < best.pts) best = { melds: chosen.map(m => m.slice()), dead, pts: p };
    for (let k = i; k < all.length; k++) {
      const m = all[k]; if (m.some(c => used.has(c))) continue;
      m.forEach(c => used.add(c)); chosen.push(m); rec(k + 1); chosen.pop(); m.forEach(c => used.delete(c));
    }
  })(0);
  return best;
};
/** For an 11-card hand: the discard leaving the least deadwood (ties: the higher card goes). */
R.ginBestDiscard = hand => {
  let best = null;
  for (const c of hand) {
    const b = R.ginBest(hand.filter(x => x !== c));
    if (!best || b.pts < best.pts || (b.pts === best.pts && R.ginValue(c) > R.ginValue(best.card))) best = { card: c, pts: b.pts, best: b };
  }
  return best;
};
/**
 * The opponent lays deadwood off on the knocker's melds. Returns {laid, dead}.
 * shortcut: the opponent's own melds are fixed first, then lay-offs; a card that scores better
 * laid off than melded stays melded. Upgrade if a player reports an undercount.
 */
R.ginLayoff = (dead, melds) => {
  dead = dead.slice(); const laid = [];
  const ms = melds.map(m => m.slice());
  let again = true;
  while (again) {
    again = false;
    for (const c of dead) {
      const m = ms.find(m => {
        const isSet = m.every(x => gr(x) === gr(m[0]));
        if (isSet) return gr(c) === gr(m[0]) && m.length < 4;
        const rs = m.map(gr).sort((a, b) => a - b);
        return c.s === m[0].s && (gr(c) === rs[0] - 1 || gr(c) === rs[rs.length - 1] + 1);
      });
      if (m) { m.push(c); laid.push(c); dead.splice(dead.indexOf(c), 1); again = true; break; }
    }
  }
  return { laid, dead };
};
/**
 * Score a knock (Britannica): knocker's deadwood k, opponent's after lay-offs d.
 * Gin: knocker gets d + gin bonus and cannot be undercut. Else k < d: knocker gets d - k;
 * d <= k: undercut, opponent gets k - d + undercut bonus.
 */
R.ginScore = (k, d, gin, bonus = 25) => {
  if (gin) return { winner: 'knocker', points: d + bonus, how: 'gin' };
  if (k < d) return { winner: 'knocker', points: d - k, how: 'knock' };
  return { winner: 'opponent', points: k - d + bonus, how: 'undercut' };
};
/** Game end (Britannica): +100 game, +25 a box each, a shutout doubles the winner. Net to the winner. */
R.ginGameTotal = (win, lose, game = 100, box = 25) => {
  let w = win.score + game + box * win.boxes;
  const l = lose.score + box * lose.boxes;
  if (lose.score === 0) w *= 2;
  return { winner: w, loser: l, net: w - l };
};

if (typeof module !== 'undefined') module.exports = R; else root.R = R;
})(this);
