import type { VercelRequest, VercelResponse } from '@vercel/node';

const TELEGRAM_API = 'https://api.telegram.org/bot';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return res.status(500).json({
      error: 'Telegram sozlamalari to‘liq emas. TELEGRAM_BOT_TOKEN va TELEGRAM_CHAT_ID environment variable’larni tekshiring.',
    });
  }

  const { ism, familiya, telegram, telefon, mavzu, matn } = req.body as {
    ism?: string;
    familiya?: string;
    telegram?: string;
    telefon?: string;
    mavzu?: string;
    matn?: string;
  };

  if (!ism?.trim() || !matn?.trim()) {
    return res.status(400).json({ error: 'Ism va xabar majburiy' });
  }

  const subjects: Record<string, string> = {
    umumiy: 'Umumiy savol',
    loyiha: 'Loyiha taklifi',
    veb: 'Veb-sayt',
    mobil: 'Mobil ilova',
  };
  const subjLabel = subjects[mavzu || 'umumiy'] || mavzu || 'Umumiy savol';

  const fullName = [ism, familiya].filter(Boolean).join(' ').trim();
  const tel = telefon ? `+998 ${String(telefon).replace(/\s/g, '')}` : '—';
  const tg = telegram ? `@${String(telegram).replace(/^@/, '')}` : '—';

  const message = [
    '🆕 <b>Yangi xabar — akhmedovbotir.uz</b>',
    '',
    '👤 <b>Kimdan:</b> ' + escapeHtml(fullName),
    '📱 <b>Telefon:</b> ' + (tel || '—'),
    '✈️ <b>Telegram:</b> ' + escapeHtml(tg),
    '📌 <b>Mavzu:</b> ' + escapeHtml(subjLabel),
    '',
    '💬 <b>Xabar:</b>',
    escapeHtml(matn),
  ].join('\n');

  try {
    const url = `${TELEGRAM_API}${token}/sendMessage`;
    const resp = await fetch(url, {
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
      return res.status(500).json({
        error: data.description || 'Telegram xabarni yuborishda xato',
      });
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({
      error: err instanceof Error ? err.message : 'Server xatosi',
    });
  }
}
