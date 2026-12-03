// PROTOTYPE - NOT FOR PRODUCTION
// Rules self-check: node prototypes/card-room/rules.test.js
const assert = require('assert');
const R = require('./rules.js');
const S = { s: 0, h: 1, d: 2, c: 3 }, RK = { A: 14, K: 13, Q: 12, J: 11, T: 10 };
const C = str => str.split(' ').map(t => ({ r: RK[t[0]] || +t[0], s: S[t[1]] }));

// Poker ranking order and names
const v = s => R.best(C(s)).v;
assert(v('As Ks Qs Js Ts 2d 3c') > v('9h 9d 9s 9c 2s 3d 4h'), 'royal beats quads');
assert(v('Ah 2d 3c 4s 5h Kd Kc') > v('Kh Kd Ks 2c 7d 8s 9h'), 'wheel straight beats trips');
assert(v('Ah 2d 3c 4s 5h 9d 8c') < v('2h 3d 4c 5s 6h 9d 8c'), 'wheel is the lowest straight');
assert.strictEqual(R.handName(v('Kh Kd 3s 3c 9h 8d 2c')), 'Two pair, kings and threes');
assert.strictEqual(R.handName(v('6h 6d 6s Kc Kh 2d 4c')), 'Full house, sixes over kings');
assert.strictEqual(R.handName(v('As Ks Qs Js Ts 2d 3c')), 'Royal flush');
assert.strictEqual(v('Ah Kd 7s 7c 2h 3d 4c'), v('As Kc 7h 7d 2s 3c 4d'), 'same hand splits');
assert(v('Ah Ad 7s 7c Kh 3d 4c') > v('Ah Ad 7s 7c Qh 3d 4c'), 'kicker plays');

// Side pots: A all-in 50, B and C 200, D folded after 20
const p = R.pots([50, 200, 200, 20], [true, true, true, false]);
assert.deepStrictEqual(p, [{ amount: 170, eligible: [0, 1, 2] }, { amount: 300, eligible: [1, 2] }]);

// Blackjack totals
assert.deepStrictEqual(R.bjTotal(C('Ah 6d')), { total: 17, soft: true });
assert.deepStrictEqual(R.bjTotal(C('Ah 6d Tc')), { total: 17, soft: false });
assert(!R.dealerDraws(C('Ah 6d')), 'dealer stands on soft 17');
assert(R.dealerDraws(C('Th 6d')), 'dealer draws 16');
assert(R.isNatural(C('Ah Kd')) && !R.isNatural(C('7h 7d 7c')));

// Baccarat tableau
assert(R.bankerDraws(3, C('9h')[0]) && !R.bankerDraws(3, C('8h')[0]));
assert(R.bankerDraws(6, C('7h')[0]) && !R.bankerDraws(6, C('5h')[0]));
assert(R.bankerDraws(5, null) && !R.bankerDraws(6, null));
const coup = order => { const q = C(order); return R.baccaratCoup(() => q.shift()); };
const nat = coup('9h Kd Tc 5s'); // player 9 natural vs banker 5: no draws
assert.strictEqual(nat.order.length, 4); assert.strictEqual(nat.winner, 'player');
const draw = coup('2h 3d 2c 3s 4h 9c'); // P 4 draws 4 -> 8; B 6 draws on a 4? no: stands
assert.strictEqual(draw.order.length, 5); assert.strictEqual(draw.winner, 'player');
const bd = coup('2h 3d 2c Ks 6h 9c'); // P 4 draws 6 -> 0; B 3 draws on a 6 -> 2
assert.strictEqual(bd.order.length, 6); assert.strictEqual(bd.winner, 'banker');

// Gin
const g = R.ginBest(C('Ah 2h 3h 7s 7d 7c Kd Qd 9c 4s'));
assert.strictEqual(g.pts, 10 + 10 + 9 + 4, 'run A-2-3 and three sevens melded');
assert.strictEqual(R.ginBest(C('Ah 2h 3h 4h 7s 7d 7c 7h 9c 9d')).pts, 18, 'four 7s, A-4 run');
assert.strictEqual(R.ginBest(C('Qh Kh Ah 2s 3d 4c 6h 8d 9s Ts')).pts, R.ginSum(C('Qh Kh Ah 2s 3d 4c 6h 8d 9s Ts')), 'no round-the-corner run');
const lo = R.ginLayoff(C('4h 9c'), [C('Ah 2h 3h')]);
assert.strictEqual(lo.laid.length, 1); assert.strictEqual(R.ginSum(lo.dead), 9);
assert.deepStrictEqual(R.ginScore(6, 20, false), { winner: 'knocker', points: 14, how: 'knock' });
assert.deepStrictEqual(R.ginScore(8, 8, false), { winner: 'opponent', points: 25, how: 'undercut' });
assert.deepStrictEqual(R.ginScore(0, 30, true), { winner: 'knocker', points: 55, how: 'gin' });
assert.strictEqual(R.ginGameTotal({ score: 104, boxes: 3 }, { score: 0, boxes: 0 }).net, (104 + 100 + 75) * 2);
console.log('rules ok');
