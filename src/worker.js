// فقط مسیر /apiws به این ورکر میرسه؛ بقیه فایل‌ها مستقیم از Assets سرو میشن.
const ALLOWED = /^(pluto|venus|aurora|vesta|flora)(-1)?$/;

export default {
  fetch(req) {
    const u = new URL(req.url);
    const h = u.searchParams.get('h') || 'venus';
    if (!ALLOWED.test(h)) return new Response('bad dc', { status: 400 });
    if (req.headers.get('Upgrade') !== 'websocket')
      return new Response('expected websocket', { status: 426 });

    const path = u.searchParams.get('t') ? '/apiws_test' : '/apiws';
    const r = new Request(`https://${h}.web.telegram.org${path}`, req);
    r.headers.set('Origin', 'https://web.telegram.org');
    return fetch(r); // پاس‌دادن مستقیم؛ ورکر بعدش درگیر نمیمونه
  },
};
