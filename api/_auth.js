/* v132: phần dùng chung của các API: kho Redis, kiểm tra phiên đăng nhập hoặc mã bí mật, chặn dò mật khẩu.
   Tên file bắt đầu bằng "_" nên Vercel không mở thành một địa chỉ riêng.
   Người vào bằng mã bí mật và tài khoản CHỦ (tài khoản đầu tiên) dùng chung một kho (hocdi:en, hocdi:zh); tài khoản khác có kho riêng. */
const C = require('crypto').webcrypto, enc = new TextEncoder();
const TTL = 180 * 86400, MAXF = 10, WIN = 900, mem = new Map();
const envOf = re => { const k = Object.keys(process.env).find(k => re.test(k) && process.env[k]); return k ? process.env[k] : ''; };
const P = v => { try { return JSON.parse(v); } catch (e) { return null; } };
const wait = ms => new Promise(r => setTimeout(r, ms));
const hex = b => Array.from(new Uint8Array(b), x => x.toString(16).padStart(2, '0')).join('');
const sha = async s => hex(await C.subtle.digest('SHA-256', enc.encode(String(s))));
const rnd = n => hex(C.getRandomValues(new Uint8Array(n)));
/* so hai chuỗi mà thời gian không lộ ra sai ở ký tự nào */
const same = async (a, b) => { const x = await sha(a), y = await sha(b); let d = 0; for (let i = 0; i < x.length; i++) d |= x.charCodeAt(i) ^ y.charCodeAt(i); return d === 0; };
const conf = () => ({ url: envOf(/(KV_REST_API_URL|REDIS_REST_URL)$/), token: envOf(/(KV_REST_API_TOKEN|REDIS_REST_TOKEN)$/) });
const hasDb = () => { const c = conf(); return !!(c.url && c.token); };
const pipe = async cmds => {
  const c = conf(), r = await fetch(c.url.replace(/\/$/, '') + '/pipeline', { method: 'POST', headers: { authorization: 'Bearer ' + c.token, 'content-type': 'application/json' }, body: JSON.stringify(cmds) });
  const j = await r.json(); if (!r.ok || !Array.isArray(j)) throw new Error((j && j.error) || 'HTTP ' + r.status);
  const bad = j.find(x => x.error); if (bad) throw new Error(bad.error); return j.map(x => x.result);
};
const ipOf = req => String(req.headers['x-forwarded-for'] || 'x').split(',')[0].trim().slice(0, 60);
const no = (status, code, error) => ({ ok: false, status, code, error });

/* đếm số lần sai: ghi ở Redis (mọi máy chủ cùng thấy), không có Redis thì đếm trong bộ nhớ */
const rl = k => 'hocdi:rl:' + k;
async function blocked(keys) {
  const now = Date.now(); if (keys.some(k => (mem.get(k) || []).filter(t => now - t < WIN * 1e3).length >= MAXF)) return true;
  if (hasDb()) { try { return (await pipe(keys.map(k => ['GET', rl(k)]))).some(n => +n >= MAXF); } catch (e) { } }
  return false;
}
async function failed(keys) {
  const now = Date.now(); keys.forEach(k => mem.set(k, (mem.get(k) || []).filter(t => now - t < WIN * 1e3).concat(now))); if (mem.size > 2000) mem.clear();
  if (hasDb()) { try { await pipe(keys.flatMap(k => [['INCR', rl(k)], ['EXPIRE', rl(k), WIN]])); } catch (e) { } }
  await wait(600);
}
/* v134: với mã bí mật thì đếm số mã sai KHÁC NHAU. Một máy giữ mã cũ gửi đi gửi lại chỉ tính là một lần, không làm khóa máy kia dùng chung mạng. */
const memC = new Map(), ck = ip => 'hocdi:rc:' + ip;
async function lockedC(ip) {
  const m = memC.get(ip); if (m && Date.now() - m.t < WIN * 1e3 && m.s.size >= MAXF) return true;
  if (hasDb()) { try { return +(await pipe([['SCARD', ck(ip)]]))[0] >= MAXF; } catch (e) { } }
  return false;
}
async function failedC(ip, given) {
  const h = (await sha('rc:' + given)).slice(0, 12), now = Date.now(); let m = memC.get(ip); if (!m || now - m.t > WIN * 1e3) m = { s: new Set() }; m.t = now; m.s.add(h); if (memC.size > 2000) memC.clear(); memC.set(ip, m);
  if (hasDb()) { try { await pipe([['SADD', ck(ip), h], ['EXPIRE', ck(ip), WIN]]); } catch (e) { } }
  await wait(600);
}
const LOCK = 'Sai quá nhiều lần. Hãy đợi 15 phút rồi thử lại.';

/* mã bí mật APP_PASSCODE */
async function code(req, given) {
  const pass = String(process.env.APP_PASSCODE || '').trim(); if (!pass) return no(500, 'nopass', 'Máy chủ chưa có APP_PASSCODE.');
  given = String(given || '').trim(); if (!given) return no(401, 'badpass', 'Sai mã bí mật.');
  const ip = ipOf(req); if (await lockedC(ip)) return no(429, 'locked', LOCK);
  if (!await same(given, pass)) { await failedC(ip, given); return no(401, 'badpass', 'Sai mã bí mật.'); }
  return { ok: true, user: '', pre: 'hocdi:' };
}
/* phiên đăng nhập (x-session) hoặc mã bí mật (x-passcode) */
async function auth(req) {
  const t = req.headers['x-session'];
  if (!t) return code(req, req.headers['x-passcode']);
  if (!hasDb()) return no(501, 'nostore', 'Chưa nối kho dữ liệu Redis trong Vercel.');
  if (!/^[0-9a-f]{64}$/.test(t)) return no(401, 'nosess', 'Phiên đăng nhập đã hết. Hãy đăng nhập lại.');
  let s; try { s = P((await pipe([['GETEX', 'hocdi:s:' + await sha(t), 'EX', TTL]]))[0]); } catch (e) { return no(502, 'store', 'Kho dữ liệu lỗi, thử lại sau.'); }
  if (!s || !s.u) return no(401, 'nosess', 'Phiên đăng nhập đã hết. Hãy đăng nhập lại.');
  return { ok: true, user: s.u, own: !!s.o, pre: s.o ? 'hocdi:' : 'hocdi:u:' + s.u + ':' };
}
module.exports = { C, enc, TTL, P, hex, sha, rnd, same, hasDb, pipe, ipOf, no, blocked, failed, code, auth, LOCK };
