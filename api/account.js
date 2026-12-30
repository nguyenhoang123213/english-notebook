/* v132: tài khoản học: tạo, đăng nhập, đăng xuất, đổi và đặt lại mật khẩu.
   Mật khẩu chỉ lưu dạng băm (PBKDF2, muối riêng từng người). Phiên đăng nhập lưu dạng băm, sống 180 ngày, mỗi lần dùng thì tính lại.
   Tạo tài khoản và đặt lại mật khẩu cần mã bí mật APP_PASSCODE, để người lạ không tự tạo được. */
const A = require('./_auth.js');
const ACC = 'hocdi:acc', OWN = 'hocdi:owner', IT = 210000;
const slow = async (pass, salt, it) => { const k = await A.C.subtle.importKey('raw', A.enc.encode(pass), 'PBKDF2', false, ['deriveBits']); return A.hex(await A.C.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-512', salt: A.enc.encode(salt), iterations: it }, k, 256)); };
const rec = async pass => { const s = A.rnd(16); return JSON.stringify({ s, i: IT, h: await slow(pass, s, IT) }); };
const okPass = async (r, pass) => { const x = r || { s: 'x', i: IT, h: '' }, h = await slow(pass, x.s, x.i); return !!r && await A.same(h, x.h); };
module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', 'no-store');
  const out = (n, code, error, more) => res.status(n).json(Object.assign({ code, error }, more));
  if (req.method !== 'POST') return out(405, 'method', 'Chỉ chấp nhận POST');
  if (!A.hasDb()) return out(501, 'nostore', 'Chưa nối kho dữ liệu Redis trong Vercel.');
  let b = req.body; if (typeof b === 'string') b = A.P(b); b = b && typeof b === 'object' ? b : {};
  const name = String(b.name || '').trim().toLowerCase(), pass = typeof b.pass === 'string' ? b.pass : '', ip = 'ip:' + A.ipOf(req);
  const badName = !/^[a-z0-9][a-z0-9._-]{2,19}$/.test(name), badPass = pass.length < 8 || pass.length > 200;
  const start = async (u, o) => { const t = A.rnd(32), h = await A.sha(t); await A.pipe([['SET', 'hocdi:s:' + h, JSON.stringify({ u, o: o ? 1 : 0 }), 'EX', A.TTL], ['SADD', 'hocdi:us:' + u, h], ['EXPIRE', 'hocdi:us:' + u, A.TTL]]); return res.status(200).json({ token: t, name: u, own: !!o }); };
  /* thoát mọi phiên đang mở của một người */
  const kick = async u => { const L = (await A.pipe([['SMEMBERS', 'hocdi:us:' + u]]))[0] || []; await A.pipe([['DEL', 'hocdi:us:' + u].concat(L.map(h => 'hocdi:s:' + h))]); };
  try {
    if (b.do === 'register' || b.do === 'reset') {
      const c = await A.code(req, String(b.code || '')); if (!c.ok) return out(c.status, c.code, c.error);
      if (badName) return out(400, 'name', 'Tên đăng nhập từ 3 đến 20 ký tự: chữ không dấu, số, dấu chấm, gạch.');
      if (badPass) return out(400, 'pass', 'Mật khẩu cần ít nhất 8 ký tự.');
      const [old, owner] = await A.pipe([['HGET', ACC, name], ['GET', OWN]]);
      if (b.do === 'reset') {
        if (!old) return out(404, 'none', 'Không có tài khoản tên này.');
        await A.pipe([['HSET', ACC, name, await rec(pass)]]); await kick(name); return start(name, owner === name);
      }
      if (old) return out(409, 'taken', 'Tên này đã có người dùng. Nếu là bạn thì hãy đăng nhập.');
      if (owner && !b.more) return out(409, 'more', 'Web này đã có tài khoản “' + owner + '”.', { owner });
      if (!(await A.pipe([['HSETNX', ACC, name, await rec(pass)]]))[0]) return out(409, 'taken', 'Tên này đã có người dùng.');
      await A.pipe([['SET', OWN, name, 'NX']]); return start(name, (await A.pipe([['GET', OWN]]))[0] === name);
    }
    if (b.do === 'login') {
      const k = [ip, 'u:' + name.slice(0, 20)]; if (await A.blocked(k)) return out(429, 'locked', A.LOCK);
      const [r, owner] = badName ? [null, null] : await A.pipe([['HGET', ACC, name], ['GET', OWN]]);
      if (!await okPass(A.P(r), pass.slice(0, 200))) { await A.failed(k); return out(401, 'login', 'Sai tên đăng nhập hoặc mật khẩu.'); }
      return start(name, owner === name);
    }
    const s = await A.auth(req); if (!s.ok || !s.user) return out(s.status || 401, s.code || 'nosess', s.error || 'Bạn chưa đăng nhập.');
    if (b.do === 'logout') { const h = await A.sha(req.headers['x-session']); await A.pipe([['DEL', 'hocdi:s:' + h], ['SREM', 'hocdi:us:' + s.user, h]]); return res.status(200).json({ ok: true }); }
    if (b.do === 'passwd') {
      const k = [ip, 'u:' + s.user]; if (await A.blocked(k)) return out(429, 'locked', A.LOCK);
      if (badPass) return out(400, 'pass', 'Mật khẩu mới cần ít nhất 8 ký tự.');
      if (!await okPass(A.P((await A.pipe([['HGET', ACC, s.user]]))[0]), String(b.old || '').slice(0, 200))) { await A.failed(k); return out(401, 'login', 'Mật khẩu cũ chưa đúng.'); }
      await A.pipe([['HSET', ACC, s.user, await rec(pass)]]); await kick(s.user); return start(s.user, s.own);
    }
    return out(400, 'do', 'Yêu cầu không hợp lệ.');
  } catch (e) { return out(502, 'store', 'Kho dữ liệu lỗi, thử lại sau.'); }
};
