'use strict';
/* lk.js (v137): nhóm nghĩa của các từ liên kết câu (chủ đề lk-linking).
   Hai từ cùng nhóm (however, nevertheless…) gần như thay được cho nhau, nên không bao giờ đặt cạnh nhau trong một câu hỏi, tránh câu có hai đáp án đúng.
   Dùng trong vx.js, vb.js, games.js. Nạp TRƯỚC các file đó. Thêm từ mới vào chủ đề thì thêm vào đúng nhóm ở đây. */
(function () {
  const G = [
    ['and', 'also', 'besides', 'in addition', 'similarly', 'moreover', 'as well as', 'furthermore', 'in addition to', 'likewise'],
    ['then', 'first', 'next', 'finally', 'after that', 'firstly', 'meanwhile', 'secondly', 'afterwards', 'thirdly', 'in conclusion', 'to sum up', 'overall'],
    ['because', 'because of', 'since', 'due to', 'as', 'thanks to', 'owing to', 'on account of', 'given that', 'the fact that'],
    ['so', 'therefore', 'as a result', 'consequently', 'thus', 'hence', 'for this reason', 'so that', 'in order to'],
    ['but', 'although', 'however', 'despite', 'while', 'on the other hand', 'even though', 'in spite of', 'in contrast', 'nevertheless', 'whereas', 'nonetheless', 'on the contrary', 'unlike', 'yet', 'though', 'on the one hand', 'anyway', 'even if'],
    ['for example', 'such as', 'for instance', 'in other words', 'namely', 'e.g.', 'that is to say', 'in particular', 'i.e.'],
    ['if', 'unless', 'otherwise', 'as long as', 'provided that', 'in case', 'even if'],
    ['or', 'instead', 'instead of', 'alternatively'],
    /* v141: chủ đề Nhà cửa, kiến trúc (rd-home): các từ gần nghĩa dễ thay cho nhau trong câu */
    ['flat', 'cottage', 'dwelling'], ['storey', 'level'], ['interior', 'internal'], ['exterior', 'external'],
    ['construct', 'reconstruct', 'renovate', 'develop', 'engineer', 'maintain'], ['invent', 'devise', 'innovate', 'engineer', 'construct'],
    ['brick', 'stone', 'concrete', 'steel', 'timber', 'marble', 'granite', 'limestone', 'slate'],
    ['apparent', 'stark', 'striking', 'prominent'], ['towering', 'high-rise'], ['spacious', 'airy', 'cosy'], ['haul', 'hoist'],
    ['gadget', 'appliance', 'contraption', 'monitor'], ['fundamental', 'overriding'], ['depict', 'represent', 'reflect', 'feature'],
    ['crisis', 'turmoil'], ['ideal', 'idyllic', 'utopian', 'rosy'], ['state-of-the-art', 'futuristic'], ['innovation', 'automation'],
    ['feminine', 'masculine'], ['femininity', 'masculinity'], ['emphasize', 'exhort'], ['obsession', 'fascination'], ['incorporate', 'feature'], ['drain', 'hose', 'shaft']
  ], M = {};
  G.forEach((a, i) => a.forEach(w => (M[w] = M[w] || []).push(i)));
  const of = w => M[String(w || '').toLowerCase().trim()] || null;
  window.LK = { groups: G, of, same: (a, b) => { const x = of(a), y = of(b); return !!(x && y && x.some(i => y.includes(i))); } };
})();
