import 'dotenv/config';
import { Bot, InputFile } from 'grammy';
import { keyboards } from './keyboards.js';

const botToken = process.env.BOT_TOKEN;

if (!botToken) {
  throw new Error('BOT_TOKEN is not set in .env');
}
const bot = new Bot(botToken);

bot.command('start', (ctx) =>
  ctx.replyWithPhoto(new InputFile('assets/logog-bot-car.webp'), {
    caption: '👋 Привіт! Яка послуга вас цікавить? 🚘',
    reply_markup: keyboards.buttonsMenuStart,
  }),
);

bot.callbackQuery('selection', async (ctx) => {
  await ctx.answerCallbackQuery();

  await ctx.reply('Натисніть внизу екрана\n📞Поділитися номером⬇', {
    reply_markup: keyboards.phoneKeyboard,
  });
});

bot.on('message:contact', async (ctx) => {
  const { user_id: contactOwnerId } = ctx.message.contact;
  const senderId = ctx.from.id;

  if (contactOwnerId !== senderId) {
    await ctx.reply('❗️Підтвердіть саме ваш номер телефону❗️');
    await ctx.reply('Натисніть внизу екрана\n📞Поділитися номером⬇', {
      reply_markup: keyboards.phoneKeyboard,
    });

    return;
  }

  await ctx.reply(
    "Номер успішно підтверджено\nДавайте з Вами знайомимося 😊\nНапишіть Ваше ім'я🤗",
    {
      reply_markup: { remove_keyboard: true },
    },
  );
});

bot.catch((err) => {
  console.error('Bot error:', err.error);
});

bot.start();
