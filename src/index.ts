import 'dotenv/config';
import { Bot, InputFile } from 'grammy';
import { keyboards } from './keyboards.js';
import { progressBar } from './ui.js';
import type { UserData } from './types/UserData.js';
import { isValidName } from './validators/name.js';
import { isValidEmail } from './validators/email.js';

const botToken = process.env.BOT_TOKEN;

const users: Record<number, UserData> = {};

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

  await ctx.reply(
    `${progressBar(1, 6)}\n\nНатисніть внизу екрана\n📞Поділитися номером⬇`,
    {
      parse_mode: 'HTML',
      reply_markup: keyboards.phoneKeyboard,
    },
  );
});

bot.on('message:contact', async (ctx) => {
  const { user_id: phoneNumberOwnerId, phone_number: sentPhoneNumber } =
    ctx.message.contact;
  const senderId = ctx.from.id;

  if (phoneNumberOwnerId !== senderId) {
    await ctx.reply('❗️Підтвердіть саме ваш номер телефону❗️');
    await ctx.reply('Натисніть внизу екрана\n📞Поділитися номером⬇', {
      reply_markup: keyboards.phoneKeyboard,
    });

    return;
  }

  users[senderId] = { step: 'waitName', phone: sentPhoneNumber };

  await ctx.reply('Номер успішно підтверджено👍', {
    reply_markup: { remove_keyboard: true },
  });
  await ctx.reply(
    `${progressBar(2, 6)}\n\nДавайте з Вами знайомимося 😊\n\n<b>Напишіть Ваше ім'я</b>🤗`,
    {
      parse_mode: 'HTML',
    },
  );
});

bot.on('message:text', async (ctx) => {
  const senderId = ctx.from.id;
  const user = users[senderId];
  const normalizeText = ctx.message.text.trim();

  if (!user) {
    await ctx.reply('Оберіть, будь ласка, спочатку послугу 👇', {
      reply_markup: keyboards.buttonsMenuStart,
    });

    return;
  }

  if (user.step === 'waitName') {
    if (!isValidName(normalizeText)) {
      await ctx.reply(
        "❗️ Не вдалося розпізнати ім'я.\nНапишіть, будь ласка, тільки ім'я літерами, без цифр і смайлів.\nНаприклад: Олександр або Анна-Марія",
      );

      return;
    }
    user.name = normalizeText;
    user.step = 'waitEmail';
    await ctx.reply(`Привіт ${normalizeText}🤗\n\n`);
    await ctx.reply(
      `${progressBar(3, 6)}\n\nДля отримання договору напишіть Ваш контактний <b>@email</b>`,
      {
        parse_mode: 'HTML',
      },
    );

    return;
  }

  if (user.step === 'waitEmail') {
    if (!isValidEmail(normalizeText)) {
      await ctx.reply(
        '❗️ Не вдалося розпізнати email.\nПереконайтеся, що в адресі є @ і крапка, а пробілів немає.\nНаприклад: sasha@gmail.com',
      );

      return;
    }

    user.email = normalizeText.toLowerCase();
    user.step = 'waitBudget';

    await ctx.reply(`Супер email: ${user.email} збережено 👍\n\nЗалишилося ще кілька кроків :)`);
    await ctx.reply(`${progressBar(4, 6)}\n\nУ якому бюджеті шукаєте авто? 💰`, {
      parse_mode: 'HTML',
      reply_markup: keyboards.budgetKeyboard,
    });

    return;
  }
});

bot.catch((err) => {
  console.error('Bot error:', err.error);
});

bot.start();
