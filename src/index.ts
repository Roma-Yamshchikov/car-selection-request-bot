import 'dotenv/config';
import { Bot, InlineKeyboard, InputFile } from 'grammy';

const botToken = process.env.BOT_TOKEN;

if (!botToken) {
  throw new Error('BOT_TOKEN is not set in .env');
}
const bot = new Bot(botToken);
const keyboard = new InlineKeyboard()
  .text('🚙 Підбір авто', 'selection')
  .text('🛠 Перевірка авто', 'inspection')
  .row()
  .url(
    '📸 Мої огляди в Instagram',
    'https://www.instagram.com/yamshchikov_roman/',
  );

bot.command('start', (ctx) =>
  ctx.replyWithPhoto(new InputFile('assets/logog-bot-car.webp'), {
    caption: '👋 Привіт! Яка послуга вас цікавить? 🚘',
    reply_markup: keyboard,
  }),
);

bot.start();
