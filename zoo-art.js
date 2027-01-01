'use strict';
/* zoo-art.js (v130): 39 linh vật tự vẽ, mỗi chủ đề từ vựng (Anh) và mỗi buổi (Trung) một con khác nhau.
   ZART.svg(id) trả về hình 120x120 cùng kiểu với cáo và gấu trúc. Chủ đề mới chưa có con riêng thì dùng "thú lạ" đổi màu theo tên.
   Thêm chủ đề: thêm một dòng vào Z (loài, tên riêng, tên chủ đề, hàm vẽ). Nạp TRƯỚC zoo.js. */
(function () {
  const K = '#1f2937', M = '#4b2a1a', W = '#fff';
  const E = (x, y, a, b, f, e) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e || ''}/>`;
  const C = (x, y, r, f, e) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e || ''}/>`;
  const P = (d, f, e) => `<path d="${d}" fill="${f}" ${e || ''}/>`;
  const L = (d, c, w, e) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e || ''}/>`;
  const two = s => s + `<g transform="matrix(-1 0 0 1 120 0)">${s}</g>`; /* vẽ bên trái, soi gương sang phải */
  const EAR = {
    round: (b, i) => two(C(28, 27, 13, b) + C(28, 28, 7, i)),
    small: (b, i) => two(C(33, 24, 9, b) + C(33, 25, 4.5, i)),
    big: (b, i) => two(C(19, 36, 18, b) + C(19, 37, 11, i)),
    point: (b, i) => two(P('M22 44L23 11 50 29z', b) + P('M27 36l1-16 14 10z', i)),
    long: (b, i) => two(E(42, 17, 9, 24, b, 'transform="rotate(-10 42 17)"') + E(42, 18, 4.5, 17, i, 'transform="rotate(-10 42 18)"')),
    flop: (b) => two(P('M30 28C12 26 8 48 14 68c10 4 18-8 20-20z', b)),
    leaf: (b, i) => two(E(17, 42, 14, 8, b, 'transform="rotate(18 17 42)"') + E(16, 42, 8, 4, i, 'transform="rotate(18 16 42)"')),
    none: () => ''
  };
  const eye = (x, y, r) => `<g class="ze">${E(x, y, r, r * 1.1, K)}${C(x + r * .35, y - r * .4, r * .36, W)}</g>`;
  /* o: b màu thân, l màu bụng/mõm, d màu chân, i trong tai, ear kiểu tai, back phía sau, pat hoa văn, face mặt, nose mũi, top trên đầu, ey độ cao mắt, ex khoảng cách mắt */
  function mk(o) {
    const l = o.l || '#fff3df', d = o.d || o.b, ey = o.ey || 52, ex = o.ex || 17, er = o.er || 5.6;
    const body = o.body || (E(60, 93, 28, 23, o.b) + E(60, 98, 16, 17, l) + E(46, 114, 11, 5, d) + E(74, 114, 11, 5, d));
    const nose = o.nose !== undefined ? o.nose : E(60, 65, 5.5, 4, o.n || M);
    const mouth = o.mouth !== undefined ? o.mouth : L('M53 72q7 6 14 0', M, 2.4);
    return (o.back || '') + body + (o.bp || '') + EAR[o.ear || 'round'](o.b, o.i || l) + E(60, 52, o.rx || 38, o.ry || 32, o.hc || o.b) + (o.pat || '') +
      (o.muz === undefined ? E(60, 68, 19, 13, l) : o.muz) + eye(60 - ex, ey, er) + eye(60 + ex, ey, er) + (o.ck === 0 ? '' : two(E(30, 64, 5, 3.2, o.ck || '#ff8f8f', 'opacity=".45"'))) + nose + mouth + (o.top || '');
  }
  const fur = (c) => P('M44 24q4-14 16-14t16 14q-8-5-16 0-8-5-16 0z', c);
  const horn = (c) => two(P('M36 28C22 24 18 12 22 4c4 10 12 12 22 16z', c));
  const mane = (c, c2) => { let s = ''; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; s += C((60 + 40 * Math.cos(a)).toFixed(1), (52 + 36 * Math.sin(a)).toFixed(1), 13, i % 2 ? c2 : c); } return s; };
  const beak = (c, w) => P(`M${60 - w} 60Q60 52 ${60 + w} 60 60 ${60 + w * 1.5} ${60 - w} 60z`, c);
  const wing = (c) => two(E(32, 92, 9, 18, c, 'transform="rotate(14 32 92)"'));
  const strip = (c) => L('M60 22v13M49 24l2 9M71 24l-2 9', c, 4.5) + two(L('M24 48l9 2M23 57l9 0', c, 4)) + two(L('M34 86l8 3M33 95l8 1', c, 4));
  const spots = (c, a) => a.map(p => C(p[0], p[1], p[2], c)).join('');

  const DRAW = {
    mammoth: () => mk({ b: '#a0683f', l: '#c98f5f', d: '#7a4a2b', ear: 'flop', top: fur('#7a4a2b'), muz: '', nose: two(P('M46 70q-10 12-4 24 6-6 9-20z', '#fff8e6')) + P('M50 60h20q2 22-4 32-6 6-12 0-6-10-4-32z', '#a0683f') + L('M53 72h14M53 80h13M54 88h11', '#7a4a2b', 2), mouth: '', bp: L('M36 100q4 8 8 2M76 102q4 6 8-2', '#7a4a2b', 3) }),
    mouse: () => mk({ b: '#e9edf2', l: '#fff', d: '#f3a9b5', i: '#f7bcc6', ear: 'big', n: '#ee7d92', back: L('M86 104q22 2 20-18', '#f3a9b5', 5), rx: 34, top: two(L('M36 66l-16-3M36 71l-15 3', '#9aa7b5', 1.8)) }),
    goat: () => mk({ b: '#f4efe6', l: '#fff', d: '#7d6b5a', i: '#f3bcae', ear: 'leaf', top: two(P('M44 26C30 18 30 4 40 1c-3 10 4 16 14 21z', '#a58a6a')) + P('M52 78q8 20 16 0z', '#dccfb9'), rx: 33 }),
    beaver: () => mk({ b: '#8a5a3c', l: '#d9a878', d: '#6b432b', ear: 'small', i: '#d9a878', back: E(96, 98, 12, 20, '#5a3825', 'transform="rotate(35 96 98)"') + L('M90 90l14 14M98 86l8 8M86 98l10 10', '#7b523a', 2), mouth: P('M54 72h12v10q-6 3-12 0z', W) + L('M60 72v11', '#cbb9a5', 1.6) }),
    parrot: () => mk({ b: '#e2473f', l: '#ffd25c', d: '#f0a63a', ear: 'none', back: P('M78 96q26 8 30 22-22 2-36-8z', '#2f7fd0') + wing('#3aa655'), muz: two(E(43, 53, 13, 14, W)), nose: P('M50 58q10-10 20 0 2 14-10 24-12-10-10-24z', '#f6b13c') + L('M52 66h16', '#c98216', 2), mouth: '', top: P('M60 24C50 20 48 8 52 4c4 4 6 6 8 10 2-6 6-9 11-9 0 10-4 16-11 19z', '#ffc94d') }),
    lion: () => mk({ b: '#f3b04c', l: '#fff0cf', d: '#c9812a', ear: 'round', back: L('M86 102q22 4 20-18', '#f3b04c', 6) + C(106, 82, 7, '#a9561f') + mane('#a9561f', '#c06a2a'), rx: 34, ry: 30 }),
    rabbit: () => mk({ b: '#f7dfe6', l: '#fff', d: '#fff', i: '#f29cb2', ear: 'long', n: '#ee7d92', rx: 34, ry: 29, mouth: P('M55 72h10v8q-5 2-10 0z', W, 'stroke="#d9b8c1" stroke-width="1.5"') + L('M60 72v8', '#d9b8c1', 1.5) }),
    buffalo: () => mk({ b: '#59677a', l: '#c7ced8', d: '#38434f', i: '#e8a9a4', ear: 'leaf', top: two(P('M42 27C24 30 6 22 5 6c10 10 24 6 42 13z', '#efe4cc')) + fur('#38434f'), nose: E(60, 69, 15, 10, '#e8a9a4') + two(E(54, 69, 3, 3.6, '#8c4f4b')), mouth: L('M52 83q8 4 16 0', '#38434f', 2.4) }),
    owl: () => mk({ b: '#9a714d', l: '#f1dcbc', d: '#f0a63a', ear: 'none', top: two(P('M26 34L22 10l22 14z', '#7b563a')) + P('M36 14L60 4l24 10-24 9z', '#2c3e66') + L('M82 15v14', '#ffc94d', 3), back: wing('#7b563a'), muz: two(C(43, 52, 16, '#f1dcbc') + C(43, 52, 11, W)), er: 6.5, nose: beak('#f0a63a', 7), mouth: '', bp: L('M50 92q4 5 8 0M62 92q4 5 8 0M56 102q4 5 8 0', '#b98d62', 2.5) }),
    dragon: () => mk({ b: '#7d62d9', l: '#ffe7a8', d: '#5a43ad', ear: 'none', back: two(P('M36 86C10 74 4 86 2 98c10-4 14 0 18 6 4-6 10-6 18-4z', '#ffb14d')) + P('M80 100q26 8 28-14 6 26-16 28z', '#7d62d9'), top: horn('#ffc94d') + P('M52 24l8-14 8 14z', '#ffb14d'), nose: two(C(54, 65, 2.4, '#5a43ad')), pat: spots('#a18cf0', [[60, 34, 4], [46, 36, 3], [74, 36, 3]]) }),
    mole: () => mk({ b: '#5b5365', l: '#e9b9a5', d: '#e9b9a5', ear: 'none', er: 3.6, muz: E(60, 66, 20, 14, '#8a8096'), nose: C(60, 60, 8, '#f58f9b') + C(57, 57, 2.4, '#ffd3d8'), top: P('M26 38Q28 12 60 12t34 26q-34-10-68 0z', '#ffc94d') + C(60, 24, 7, '#fff7d6', 'stroke="#d6931f" stroke-width="3"'), bp: two(E(36, 88, 9, 7, '#e9b9a5')) }),
    cat: () => mk({ b: '#3b3f52', l: '#6b7088', d: '#2b2e3d', i: '#f29cb2', ear: 'point', n: '#f29cb2', back: L('M84 104c26 2 26-22 14-30', '#3b3f52', 9), muz: two(C(43, 52, 9.5, '#ffe27a')) + E(60, 69, 14, 9, '#6b7088'), mouth: L('M60 69v4M52 74q4 4 8 0 4 4 8 0', '#1f2230', 2.2), top: two(L('M34 68l-18-3M34 73l-17 4', '#aab0c6', 1.8)) }),
    squirrel: () => mk({ b: '#c9713a', l: '#ffe6c9', d: '#8f4a22', i: '#ffe6c9', ear: 'point', back: P('M80 108c34 4 40-34 24-54-14-14-30 0-20 12 8 8 2 22-10 26z', '#a9562a') + P('M92 98c16-6 18-26 10-36', 'none', 'stroke="#dd8d55" stroke-width="6" stroke-linecap="round"'), bp: P('M50 92h20q0 14-10 17-10-3-10-17z', '#b98046') + P('M47 92q13-10 26 0z', '#6b432b') }),
    pigeon: () => mk({ b: '#8fa3bd', l: '#dfe7f1', d: '#f2705e', ear: 'none', back: wing('#6d829e'), pat: E(60, 80, 24, 7, '#5fb59a'), muz: '', nose: beak('#f4b46a', 9) + E(60, 57, 7, 4, W), mouth: '', bp: P('M44 90h32v18H44z', '#fff7df', 'stroke="#d9b36a" stroke-width="2"') + L('M44 91l16 10 16-10', '#d9b36a', 2) }),
    duck: () => mk({ b: '#ffd34d', l: '#fff0ae', d: '#f28a2e', ear: 'none', back: wing('#f5bd2c'), muz: '', nose: P('M42 64q18-12 36 0 4 8-6 10-12 5-24 0-10-2-6-10z', '#f28a2e') + L('M46 67q14 5 28 0', '#c4651a', 2), mouth: '', top: L('M60 20q-2-10 6-14M60 20q2-8-6-12', '#f5bd2c', 4) }),
    bear: () => mk({ b: '#8d5a34', l: '#e7c199', d: '#6e4326', i: '#e7c199', ear: 'round', bp: C(60, 96, 11, '#ffc94d') + L('M53 92h14M52 97h16', '#d6931f', 2.5) }),
    bee: () => mk({ b: '#ffcf3f', l: '#ffe99a', d: '#3a2d23', ear: 'none', back: two(E(24, 82, 21, 12, '#cdeafb', 'transform="rotate(24 24 82)" opacity=".9"')), muz: '', nose: '', bp: P('M33 86q27 9 54 0l1 9q-28 9-56 0z', '#3a2d23') + P('M36 103q24 8 48 0l-6 8q-18 5-36 0z', '#3a2d23'), top: two(L('M48 23Q44 8 32 8', '#3a2d23', 3.5) + C(31, 8, 5, '#3a2d23')), er: 7 }),
    monkey: () => mk({ b: '#9b6238', l: '#ffdcb3', d: '#7a4a28', i: '#ffdcb3', ear: 'big', back: L('M84 104q28 0 22-22-8-10-14 0', '#9b6238', 6), muz: two(C(46, 50, 15, '#ffdcb3')) + E(60, 67, 23, 14, '#ffdcb3'), nose: two(C(56.500, 63, 1.8, M)), mouth: L('M48 70q12 10 24 0', M, 2.4) }),
    pig: () => mk({ b: '#f7a8b8', l: '#ffd3dc', d: '#d97a90', i: '#e98599', ear: 'point', muz: '', nose: E(60, 66, 14, 10, '#ee859b') + two(E(55, 66, 2.6, 4, '#a84d62')), mouth: L('M52 80q8 5 16 0', '#a84d62', 2.4), bp: C(60, 95, 9, '#ffc94d', 'stroke="#d6931f" stroke-width="2.5"') + L('M60 90v10', '#d6931f', 3) }),
    rooster: () => mk({ b: '#fff6e2', l: '#fff', d: '#f0a63a', ear: 'none', back: P('M82 98c30 0 30-26 20-38-2 12-14 20-26 22z', '#2f8a6a') + P('M82 92c20-6 20-22 12-30-4 10-10 14-18 18z', '#e8743c') + wing('#f2d9a8'), muz: '', nose: beak('#f0a63a', 9), mouth: P('M54 74q-4 14 6 14t6-14q-6 5-12 0z', '#d8443c'), top: P('M42 25q-4-14 7-13 2-10 11-8 9-2 11 8 11-1 7 13-18-8-36 0z', '#d8443c') }),
    zebra: () => mk({ b: '#fbfbf8', l: '#5b6170', d: '#2f3440', i: '#f0b9b3', ear: 'leaf', top: P('M52 26q0-20 8-22 8 2 8 22-8-4-16 0z', '#2f3440'), pat: strip('#2f3440'), n: '#2f3440', mouth: L('M52 74q8 5 16 0', W, 2.4), rx: 33 }),
    cheetah: () => mk({ b: '#f5bd5a', l: '#fff3d6', d: '#d99a35', i: '#5a3825', ear: 'round', pat: spots('#5a3825', [[60, 28, 3.2], [48, 31, 2.8], [72, 31, 2.8], [38, 38, 2.6], [82, 38, 2.6], [28, 50, 2.6], [92, 50, 2.6], [54, 38, 2.3], [66, 38, 2.3], [38, 88, 3], [82, 88, 3], [36, 98, 2.6], [84, 98, 2.6]]) + two(L('M47 58q3 8 1 14', '#5a3825', 3)), back: L('M84 104q26 2 24-24', '#f5bd5a', 8) + C(108, 80, 5, '#5a3825') }),
    turtle: () => mk({ b: '#8ecb6b', l: '#f4e6b0', d: '#6fae4f', ear: 'none', back: E(60, 90, 44, 26, '#5d8a4a') + two(P('M22 84l14-10 12 10-6 16H26z', '#7bab5c')), rx: 33, ry: 29, muz: '', nose: two(C(56.500, 62, 1.6, '#3f6b2d')), mouth: L('M48 69q12 9 24 0', '#3f6b2d', 2.6) }),
    octopus: () => mk({ b: '#e8718f', l: '#ffd0da', d: '#c9506f', ear: 'none', ry: 36, body: [22, 38, 60, 82, 98].map((x, i) => L(`M60 84Q${x} 88 ${x} 106q${i < 2 ? -8 : 8} 8 ${i < 2 ? -10 : 10}-2`, i % 2 ? '#c9506f' : '#e8718f', 12)).join(''), muz: '', nose: '', mouth: C(60, 70, 5, '#8f2f49'), pat: spots('#f6a3b6', [[44, 28, 4], [56, 23, 3], [76, 29, 4.5]]) }),
    giraffe: () => mk({ b: '#f7cd6b', l: '#fff0cf', d: '#a5672f', i: '#e9a8a0', ear: 'leaf', rx: 30, ry: 29, top: two(L('M50 24V9', '#a5672f', 5) + C(50, 8, 5.5, '#7a4a28')), pat: spots('#c98240', [[60, 30, 5], [44, 35, 4], [77, 36, 4.5], [36, 52, 3.5], [85, 52, 3.5]]), bp: spots('#c98240', [[38, 86, 4.5], [82, 90, 5], [40, 100, 3.5]]) }),
    seal: () => mk({ b: '#7f93a8', l: '#dbe5ee', d: '#5f7389', ear: 'none', back: two(E(26, 100, 17, 8, '#5f7389', 'transform="rotate(28 26 100)"')), er: 7, top: C(60, 10, 13, W) + P('M60-3a13 13 0 0 1 13 13H60z', '#e2473f') + P('M60 10v13a13 13 0 0 1-13-13z', '#3f8ee0') + two(L('M42 68l-16-3M42 73l-15 4', '#4d5f73', 1.8)) }),
    frog: () => mk({ b: '#6cc04a', l: '#e3f6c4', d: '#4a9632', ear: 'none', back: two(C(39, 26, 15, '#6cc04a')), muz: '', ey: 25, ex: 21, er: 7, pat: two(C(39, 25, 11, W)), nose: two(C(56.500, 52, 1.7, '#2f6b1f')), mouth: L('M34 61q26 22 52 0', '#2f6b1f', 3) }),
    hippo: () => mk({ b: '#9c8fb8', l: '#c6bcdb', d: '#7a6d98', i: '#e9a8b8', ear: 'small', rx: 36, ry: 31, ey: 42, ex: 15, muz: E(60, 69, 32, 19, '#b5a9cf'), nose: two(E(47, 61, 3.4, 4.4, '#5d5178')), mouth: L('M38 74q22 13 44 0', '#5d5178', 2.6) + two(P('M44 77h8v7q-4 2-8 0z', W)) }),
    rhino: () => mk({ b: '#93a0ab', l: '#c3ccd4', d: '#6d7a86', i: '#e2b6ae', ear: 'point', ey: 50, ex: 21, muz: E(60, 71, 23, 15, '#aab6c0'), nose: P('M50 66q8-6 8-34 12 14 13 34-10 5-21 0z', '#fff3da') + two(C(47, 74, 2.4, '#55616c')), mouth: L('M50 81q10 5 20 0', '#55616c', 2.4), pat: L('M44 30q16-6 32 0', '#7d8994', 2.4) }),
    camel: () => mk({ b: '#d9a765', l: '#f3dcb4', d: '#b07f41', i: '#eec1a4', ear: 'leaf', back: P('M16 104C12 76 28 66 38 78q6-16 22-14t20 14c12-12 26 0 22 26z', '#c08f4e'), rx: 31, top: fur('#9a6a32'), mouth: L('M50 74q10 6 20 0', M, 2.4) }),
    hamster: () => mk({ b: '#f0b878', l: '#fff6e6', d: '#e79ba2', i: '#f3bcae', ear: 'small', rx: 41, pat: two(E(33, 62, 14, 13, '#fff6e6')) + P('M52 21h16l-3 26H55z', '#fff6e6'), n: '#ee7d92', bp: C(60, 97, 12, W, 'stroke="#e2473f" stroke-width="3.5"') + L('M60 90v7l5 3', K, 2.6) }),
    sheep: () => mk({ b: '#f8f4ec', hc: '#f0d8c0', l: '#f8e8d6', d: '#6d5b4d', i: '#f3bcae', ear: 'leaf', rx: 29, ry: 28, back: spots('#fffdf6', [[34, 84, 15], [86, 84, 15], [30, 98, 13], [90, 98, 13]]), muz: '', top: spots('#fffdf6', [[36, 26, 13], [50, 18, 14], [68, 17, 14], [84, 26, 13], [60, 27, 12]]), bp: L('M50 92q5 5 10 0t10 0M46 102q5 5 10 0t10 0', '#e2dccd', 2.6) }),
    dog: () => mk({ b: '#e8b979', l: '#fff4e0', d: '#b98143', ear: 'flop', back: L('M84 102q18-2 20-18', '#e8b979', 8), pat: two(P('M30 28C12 26 8 48 14 68c10 4 18-8 20-20z', '#a8703a')) + E(77, 50, 13, 14, '#a8703a'), mouth: L('M52 72q4 5 8 0 4 5 8 0', M, 2.4) + P('M56 76h8v6q-4 5-8 0z', '#f27a8a'), bp: P('M40 80q20 9 40 0l1 7q-21 10-42 0z', '#2f7fd0') + C(60, 91, 4.5, '#ffc94d') }),
    kangaroo: () => mk({ b: '#c98a58', l: '#f5dcbd', d: '#99623a', i: '#f3bcae', ear: 'long', rx: 31, ry: 28, back: P('M80 98q22 2 30 16-22 6-38-4z', '#b57747'), bp: P('M44 94h32q0 16-16 17-16-1-16-17z', '#e7bd91', 'stroke="#99623a" stroke-width="2"') + C(60, 92, 7, '#c98a58') + two(E(56, 84, 2.4, 6, '#c98a58') + C(57.500, 91, 1.2, K)) }),
    raccoon: () => mk({ b: '#8f98a3', l: '#f3f5f7', d: '#4a525c', i: '#f3f5f7', ear: 'point', back: L('M84 104q26 4 24-22', '#8f98a3', 12) + L('M104 100l6 4M107 88l7 1', '#4a525c', 5), pat: two(P('M26 44q14-8 28 6-2 14-16 14-12-4-12-20z', '#4a525c')) + E(60, 36, 5, 10, '#f3f5f7'), muz: E(60, 68, 17, 12, '#f3f5f7') + two(C(43, 52, 7.4, W)) }),
    penguin: () => mk({ b: '#2f3a50', l: '#fff', d: '#f0a63a', ear: 'none', back: two(E(29, 92, 8, 19, '#243044', 'transform="rotate(20 29 92)"')), pat: two(E(45, 54, 15, 18, W)) + E(60, 66, 20, 14, W), muz: '', nose: beak('#f0a63a', 8), mouth: '', bp: P('M34 78q26 13 52 0l1 9q-27 13-54 0z', '#d8443c') + P('M70 86l12-3 5 20-11 3z', '#d8443c') + L('M79 99l2 6M84 98l2 6', '#fff3df', 2) }),
    snail: () => mk({ b: '#f2c48d', l: '#fff0d9', d: '#d99a5b', ear: 'none', rx: 32, ry: 27, ey: 54, ex: 15, body: E(64, 107, 46, 10, '#d99a5b') + C(86, 78, 31, '#b5673f') + C(86, 78, 23, '#d98a57') + C(86, 78, 15, '#b5673f') + C(86, 78, 7.5, '#f0b27c') + E(52, 92, 20, 18, '#f2c48d') + E(50, 97, 11, 12, '#fff0d9'), top: two(L('M46 30Q42 14 36 8', '#d99a5b', 4.500) + C(35, 7, 5.500, '#f58f78')), nose: '' }),
    caterpillar: () => mk({ b: '#8fce4f', l: '#eef9cf', d: '#5f9f35', ear: 'none', top: two(L('M46 24Q42 8 30 6', '#5f9f35', 4) + C(29, 6, 5.5, '#f2a03d')), muz: '', nose: '', mouth: L('M50 66q10 9 20 0', '#3f6f22', 3), body: C(106, 92, 11, '#5f9f35') + C(92, 98, 14, '#a6dc68') + C(76, 101, 16, '#6fb53c') + C(56, 99, 19, '#a6dc68') + [46, 60, 74, 90, 105].map((x, i) => E(x, i === 4 ? 104 : 116, 5, 3.6, '#e27a3a')).join(''), pat: spots('#b9e583', [[60, 29, 4.5], [45, 34, 3.2], [75, 34, 3.2]]) }),
    tiger: () => mk({ b: '#f59a3c', l: '#fff3df', d: '#c96f1c', i: '#fff3df', ear: 'round', pat: strip('#3a2d23') + two(E(43, 40, 6, 3.4, '#fff3df')), n: '#e2607a', back: L('M84 104q26 2 24-24', '#f59a3c', 9) + L('M102 100l7 3M106 89l7 0', '#3a2d23', 5) })
  };
  const mon = h => mk({ b: `hsl(${h} 55% 62%)`, l: `hsl(${h} 70% 88%)`, d: `hsl(${h} 45% 45%)`, ear: 'round', top: horn(`hsl(${(h + 60) % 360} 80% 68%)`), pat: spots(`hsl(${h} 65% 75%)`, [[60, 30, 4], [46, 34, 3], [74, 34, 3]]) });
  /* chủ đề: [loài, tên riêng, tên chủ đề, hình] */
  const Z = {
    'rd-arch': ['Voi ma mút', 'Lông Cổ', 'Khảo cổ, lịch sử', 'mammoth'], 'rd-med': ['Chuột bạch', 'Bạch Y', 'Y học, sức khỏe', 'mouse'], 'rd-nat': ['Dê núi', 'Leo Đá', 'Thiên nhiên, địa hình', 'goat'],
    'rd-verb': ['Hải ly', 'Chăm Chỉ', 'Động từ học thuật', 'beaver'], 'rd-adj': ['Vẹt đỏ', 'Sặc Sỡ', 'Tính từ, trạng từ', 'parrot'], 'rd-bio-animal': ['Sư tử', 'Gầm Gừ', 'Động vật', 'lion'],
    'rd-bio-plant': ['Thỏ', 'Cà Rốt', 'Thực vật, rau quả', 'rabbit'], 'rd-bio-env': ['Trâu', 'Cày Bừa', 'Nông nghiệp, môi trường', 'buffalo'], 'rd-bio-acad': ['Cú mèo', 'Giáo Sư', 'Từ học thuật', 'owl'],
    'rd-space': ['Rồng', 'Sao Băng', 'Vũ trụ, không gian', 'dragon'], 'pv-in-out': ['Chuột chũi', 'Ra Vào', 'Cụm động từ In & Out', 'mole'], 'pv-on-off': ['Mèo đen', 'Bật Tắt', 'Cụm động từ On & Off', 'cat'],
    'rd-home': ['Ốc sên', 'Cõng Nhà', 'Nhà cửa, kiến trúc', 'snail'],
    'lk-linking': ['Sâu xanh', 'Nối Đuôi', 'Từ liên kết câu', 'caterpillar'],
    'pv-up-down': ['Sóc', 'Nhảy Nhót', 'Cụm động từ Up & Down', 'squirrel'], 'pv-away-back': ['Bồ câu', 'Đưa Thư', 'Cụm động từ Away & Back', 'pigeon'], 'pv-common': ['Vịt vàng', 'Cạp Cạp', 'Cụm động từ thông dụng', 'duck'],
    'co-have-take': ['Gấu nâu', 'Mật Ong', 'Collocation have, take', 'bear'], 'co-make': ['Ong', 'Vo Ve', 'Collocation make', 'bee'], 'co-do-get': ['Khỉ', 'Chuối', 'Collocation do, get', 'monkey'],
    'co-give-pay-save': ['Lợn', 'Ống Heo', 'Collocation give, pay, save', 'pig'], 'co-break-catch-keep': ['Gà trống', 'Ò Ó O', 'Collocation break, catch, keep', 'rooster'], 'co-come-go': ['Ngựa vằn', 'Vạch Kẻ', 'Collocation come, go', 'zebra'],
    'co-run-set-hold': ['Báo đốm', 'Tia Chớp', 'Collocation run, set, hold', 'cheetah'], 'co-lose-gain-miss': ['Rùa', 'Từ Từ', 'Collocation lose, gain, miss', 'turtle'], 'co-draw-raise-earn': ['Bạch tuộc', 'Tám Tay', 'Collocation draw, raise, earn', 'octopus'],
    'co-reach-pose-exert': ['Hươu cao cổ', 'Với Tới', 'Collocation reach, pose, exert', 'giraffe'], 'co-play-bear-lay-commit': ['Hải cẩu', 'Tung Bóng', 'Collocation play, bear, lay', 'seal'], 'co-ask-say-tell': ['Ếch', 'Ộp Ộp', 'Collocation ask, say, tell', 'frog'],
    'co-big-great-large': ['Hà mã', 'To Đùng', 'Collocation big, great, large', 'hippo'], 'co-strong-deep-all-of': ['Tê giác', 'Húc Mạnh', 'Collocation strong, deep', 'rhino'],
    'hsk2-b1': ['Lạc đà', 'Đường Xa', 'Buổi 1', 'camel', 1], 'hsk2-b2': ['Chuột hamster', 'Đúng Giờ', 'Buổi 2', 'hamster', 1], 'hsk2-b3': ['Cừu', 'Bông Xù', 'Buổi 3', 'sheep', 1], 'hsk2-b4': ['Chó', 'Trung Thành', 'Buổi 4', 'dog', 1],
    'hsk2-b5': ['Chuột túi', 'Túi Đầy', 'Buổi 5', 'kangaroo', 1], 'hsk2-b7': ['Gấu mèo', 'Ăn Vụng', 'Buổi 7', 'raccoon', 1], 'hsk2-b8': ['Hổ', 'Chúa Phố', 'Buổi 8', 'tiger', 1],
    'hsk2-b9': ['Chim cánh cụt', 'Khăn Đỏ', 'Buổi 9', 'penguin', 1]
  };
  const cache = {}, hash = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  const wrap = x => `<svg class="zoa" viewBox="-5 -8 130 130" aria-hidden="true">${x}</svg>`;
  window.ZART = {
    list: Z, draw: DRAW,
    svg: id => cache[id] || (cache[id] = wrap(Z[id] ? DRAW[Z[id][3]]() : mon(hash(id) % 360))),
    info: id => { const z = Z[id]; return z ? { sp: z[0], nm: z[1], tp: z[2], zh: !!z[4] } : { sp: 'Thú lạ', nm: 'Bí Ẩn', tp: '', zh: false }; }
  };
})();
