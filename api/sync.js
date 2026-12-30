/* Vercel Serverless Function: đồng bộ tiến độ học giữa các thiết bị (v94).
   Kho: Upstash Redis (Vercel → Storage). Mỗi app (en, zh) là một hash; mỗi mục (một thẻ, một bài…) là một ô [thời điểm, giá trị].
   Chỉ ghi ô mới hơn, nên hai máy không ghi đè lên nhau. Vào bằng phiên đăng nhập hoặc mã bí mật, xem _auth.js. */
const A = require("./_auth.js"), P = A.P, pipe = A.pipe;
module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Chỉ chấp nhận POST' });
  if (!A.hasDb()) return res.status(501).json({ code: 'nostore', error: 'Chưa nối kho dữ liệu Redis trong Vercel.' });
  const a = await A.auth(req); if (!a.ok) return res.status(a.status).json({ code: a.code, error: a.error });
  let b = req.body; if (typeof b === 'string') b = P(b); b = b || {};
  if (b.app !== 'en' && b.app !== 'zh') return res.status(400).json({ error: 'Thiếu app.' });
  const set = b.set && typeof b.set === 'object' ? b.set : {}, keys = Object.keys(set).filter(k => k[0] !== '_' && k.length < 400 && Array.isArray(set[k]) && Number.isFinite(set[k][0]));
  const H = a.pre + b.app;
  try {
    const head = await pipe([['HGET', H, '_rev']].concat(keys.length ? [['HMGET', H].concat(keys)] : [])), r0 = +head[0] || 0, old = head[1] || [], put = [];
    keys.forEach((k, i) => {
      const o = old[i] ? P(old[i]) : null, n = set[k];
      /* điểm bài ngữ pháp: giữ điểm cao nhất; các mục khác: giữ bản mới nhất */
      if (!o || (k.slice(0, 2) === 'G|' ? +n[1] > +o[1] : n[0] > o[0])) put.push(k, JSON.stringify([n[0], n[1] === undefined ? null : n[1]]));
    });
    let rev = r0; if (put.length) rev = +(await pipe([['HSET', H].concat(put), ['HINCRBY', H, '_rev', 1]]))[1];
    const out = { rev };
    if (b.rev !== r0 || rev > r0 + 1) {
      const g = (await pipe([["HGETALL", H]]))[0] || [], all = {};
      if (Array.isArray(g)) for (let i = 0; i < g.length; i += 2) all[g[i]] = P(g[i + 1]); else Object.keys(g).forEach(k => { all[k] = P(g[k]); });
      delete all._rev; out.all = all;
    }
    return res.status(200).json(out);
  } catch (e) { return res.status(502).json({ code: 'store', error: 'Kho dữ liệu lỗi: ' + e.message }); }
};
