import type { Plugin } from 'vite';

const TELEGRAM_API = 'https://api.telegram.org/bot';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function viteApiPlugin(env: Record<string, string>): Plugin {
  return {
    name: 'vite-api-contact',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res, next) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }
        const chunks: Buffer[] = [];
        req.on('data', (chunk) => chunks.push(chunk));
        req.on('end', async () => {
          try {
            const body = JSON.parse(Buffer.concat(chunks).toString() || '{}');
            const { ism, familiya, telegram, telefon, mavzu, matn } = body;

            const token = env.TELEGRAM_BOT_TOKEN;
            const chatId = env.TELEGRAM_CHAT_ID;

            if (!token || !chatId) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
                error: 'TELEGRAM_BOT_TOKEN va TELEGRAM_CHAT_ID .env faylida bo\'lishi kerak',
              }));
              return;
            }

            if (!ism?.trim() || !matn?.trim()) {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'Ism va xabar majburiy' }));
              return;
            }

            const subjects: Record<string, string> = {
              umumiy: 'Umumiy savol',
              loyiha: 'Loyiha taklifi',
              veb: 'Veb-sayt',
              mobil: 'Mobil ilova',
            };
            const subjLabel = subjects[String(mavzu || 'umumiy')] || String(mavzu || 'Umumiy savol');

            const fullName = [ism, familiya].filter(Boolean).join(' ').trim();
            const tel = telefon ? `+998 ${String(telefon).replace(/\s/g, '')}` : '—';
            const tg = telegram ? `@${String(telegram).replace(/^@/, '')}` : '—';

            const message = [
              '🆕 <b>Yangi xabar — akhmedovbotir.uz</b>',
              '',
              '👤 <b>Kimdan:</b> ' + escapeHtml(fullName),
              '📱 <b>Telefon:</b> ' + tel,
              '✈️ <b>Telegram:</b> ' + escapeHtml(tg),
              '📌 <b>Mavzu:</b> ' + escapeHtml(subjLabel),
              '',
              '💬 <b>Xabar:</b>',
              escapeHtml(matn),
            ].join('\n');

            const resp = await fetch(`${TELEGRAM_API}${token}/sendMessage`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                chat_id: chatId,
                text: message,
                parse_mode: 'HTML',
                disable_web_page_preview: true,
              }),
            });

            const data = (await resp.json()) as { ok?: boolean; description?: string };

            if (!data.ok) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: data.description || 'Telegram xatosi' }));
              return;
            }

            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: true }));
          } catch (err) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: err instanceof Error ? err.message : 'Server xatosi' }));
          }
        });
      });
    },
  };
}
