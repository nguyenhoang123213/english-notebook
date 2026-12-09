/* Service worker: ưu tiên mạng (luôn lấy bản mới), mất mạng thì dùng bản đã lưu. Đổi VER khi muốn xóa cache cũ. */
const VER = 'hocdi-v63', SHELL = ['fsrs-core.js', 'grammar-deep.js', 'grammar-plus.js', 'vx.js', 'ai.js', 'compat.js', 'chat.js', 'talk.js', 'polish.css', 'polish-zh.css', 'lux.css', 'lux-zh.css', 'lux.js', 'lux-fx.js', 'topic.js', 'voice.js', 'pack_vocab_ielts_reading_lentrinh.json', 'pack_grammar_modals_lentrinh.json', 'pack_grammar_verbforms_lentrinh.json', 'pack_grammar_conj_lentrinh.json', 'pack_grammar_present_lentrinh.json', 'pack_grammar_past_lentrinh.json', 'pack_grammar_perfect_lentrinh.json', 'pack_grammar_future_lentrinh.json', 'pack_grammar_nouns_lentrinh.json', 'pack_grammar_determiners_lentrinh.json', 'pack_grammar_pronouns_lentrinh.json', 'pack_grammar_adjectives_lentrinh.json', 'pack_grammar_comparison_lentrinh.json', 'pack_grammar_prepositions_lentrinh.json', 'pack_grammar_phrasal_lentrinh.json', 'pack_vocab_phrasal_lentrinh.json', 'ts-fsrs.mjs', 'english.html', 'gmx.js', 'gmx2.js', 'gmx3.js', 'chinese.html', 'zh.css', 'zh.js', 'zh_pack_hsk2_b1.json', 'zh_pack_hsk2_b2.json', 'zh_pack_hsk2_b3.json', 'pack_lessons_lentrinh.json', './', 'index.html', 'Style.css', 'App.js', 'ielts.js', 'ielts-data.js', 'ielts-guide.js', 'ielts-guide2.js', 'ielts-op.js', 'ielts-tp.js', 'ielts-mt.js', 'ielts-vh.js', 'ielts-tasks1.js', 'ielts-skills.js', 'ielts-wui.js', 'gen.js', 'aiex.js', 'theme.js', 'theme.css', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  'pack_ielts_lentrinh.json', 'pack_levels_lentrinh.json', 'pack_articles_lentrinh.json', 'pack_family_lentrinh.json', 'pack_child_development_lentrinh.json', 'pack_travel_lentrinh.json', 'pack_health_lentrinh.json'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VER).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => { })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return; const u = new URL(r.url);
  if (u.hostname === 'cdn.jsdelivr.net' && u.pathname.includes('ts-fsrs')) { /* thư viện FSRS: lưu lại để dùng offline */
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res && res.ok) { const cp = res.clone(); caches.open(VER).then(c => c.put(r, cp)); } return res; }))); return;
  }
  if (u.origin !== location.origin) return;
  const key = u.pathname.endsWith('/') ? u.origin + u.pathname : u.origin + u.pathname;
  e.respondWith(fetch(r).then(res => { if (res && res.ok) { const cp = res.clone(); caches.open(VER).then(c => c.put(key, cp)); } return res; })
    .catch(() => caches.match(key).then(m => m || caches.match(r, { ignoreSearch: true })).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
