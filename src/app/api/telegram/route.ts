import { NextRequest } from 'next/server';
import { telegramBotService } from '@/services/telegram-bot.service';
import { TelegramUpdate } from '@/types/telegram';

export async function POST(request: NextRequest) {
  try {
    // 1. Verify Telegram Secret Token
    const incomingSecret = request.headers.get('x-telegram-bot-api-secret-token');
    const configuredSecret = process.env.TELEGRAM_WEBHOOK_SECRET;

    if (!configuredSecret) {
      console.warn('TELEGRAM_WEBHOOK_SECRET is not configured. Skipping security verification.');
    } else if (incomingSecret !== configuredSecret) {
      console.warn('Unauthorized request to Telegram webhook (invalid secret token).');
      return new Response('Unauthorized', { status: 401 });
    }

    // 2. Parse Telegram Update
    const update: TelegramUpdate = await request.json();

    // Only process text messages (ignore edits, channel posts, media, etc.)
    const message = update.message;
    if (!message || !message.text || !message.from) {
      // Return 200 OK so Telegram doesn't retry unsupported message types
      return Response.json({ status: 'ignored' }, { status: 200 });
    }

    const telegramId = message.from.id;
    const username = message.from.username || null;
    const text = message.text;

    // 3. Process Message
    // Handled in a try-catch inside the service so we always reply to the user if possible
    await telegramBotService.handleUpdate(telegramId, username, text);

    return Response.json({ status: 'ok' }, { status: 200 });

  } catch (error) {
    console.error('Error in Telegram Webhook endpoint:', error);
    
    // Always return 200 to Telegram Bot Server to prevent retry cycles on server errors
    return Response.json({ error: 'Internal server error occurred' }, { status: 200 });
  }
}
