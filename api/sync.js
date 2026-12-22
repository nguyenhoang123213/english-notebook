/* Vercel Serverless Function: đồng bộ tiến độ học giữa các thiết bị (v94).
   Kho: Upstash Redis (Vercel → Storage). Mỗi app (en, zh) là một hash; mỗi mục (một thẻ, một bài…) là một ô [thời điểm, giá trị].
   Chỉ ghi ô mới hơn, nên hai máy không ghi đè lên nhau. Dùng chung mã bí mật APP_PASSCODE với /api/ai. */
const envOf = re => { const k = Object.keys(process.env).find(k => re.test(k) && process.env[k]); return k ? process.env[k] : ''; };
const P = v => { try { return JSON.parse(v); } catch (e) { return null; } };
module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Chỉ chấp nhận POST' });
  const pass = process.env.APP_PASSCODE; if (!pass) return res.status(500).json({ code: 'nopass', error: 'Máy chủ chưa có APP_PASSCODE.' });
  if (req.headers['x-passcode'] !== pass) { await new Promise(r => setTimeout(r, 600)); return res.status(401).json({ code: 'badpass', error: 'Sai mã bí mật.' }); }
  const url = envOf(/(KV_REST_API_URL|REDIS_REST_URL)$/), token = envOf(/(KV_REST_API_TOKEN|REDIS_REST_TOKEN)$/);
  if (!url || !token) return res.status(501).json({ code: 'nostore', error: 'Chưa nối kho dữ liệu Redis trong Vercel.' });
  let b = req.body; if (typeof b === 'string') b = P(b); b = b || {};
  if (b.app !== 'en' && b.app !== 'zh') return res.status(400).json({ error: 'Thiếu app.' });
  const set = b.set && typeof b.set === 'object' ? b.set : {}, keys = Object.keys(set).filter(k => k[0] !== '_' && k.length < 400 && Array.isArray(set[k]) && Number.isFinite(set[k][0]));
  const H = 'hocdi:' + b.app;
  const pipe = async cmds => {
    const r = await fetch(url.replace(/\/$/, '') + '/pipeline', { method: 'POST', headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' }, body: JSON.stringify(cmds) });
    const j = await r.json(); if (!r.ok || !Array.isArray(j)) throw new Error((j && j.error) || 'HTTP ' + r.status);
    const bad = j.find(x => x.error); if (bad) throw new Error(bad.error); return j.map(x => x.result);
  };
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
      const a = (await pipe([['HGETALL', H]]))[0] || [], all = {};
      if (Array.isArray(a)) for (let i = 0; i < a.length; i += 2) all[a[i]] = P(a[i + 1]); else Object.keys(a).forEach(k => { all[k] = P(a[k]); });
      delete all._rev; out.all = all;
    }
    return res.status(200).json(out);
  } catch (e) { return res.status(502).json({ code: 'store', error: 'Kho dữ liệu lỗi: ' + e.message }); }
};
