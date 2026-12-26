import 'dotenv/config';
import { Bot, InputFile } from 'grammy';
import { BUDGET_LABELS, keyboards } from './keyboards.js';
import { buildSummary, progressBar } from './ui.js';
import type { UserData } from './types/UserData.js';
import { isValidName } from './validators/name.js';
import { isValidEmail } from './validators/email.js';
import { formatCity, isValidCity } from './validators/city.js';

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

bot.callbackQuery('restart', async (ctx) => {
  await ctx.answerCallbackQuery();
  const senderId = ctx.from.id;
  delete users[senderId];
  await ctx.replyWithPhoto(new InputFile('assets/logog-bot-car.webp'), {
    caption: '👋 Привіт! Яка послуга вас цікавить? 🚘',
    reply_markup: keyboards.buttonsMenuStart,
  });
});

bot.callbackQuery('selection', async (ctx) => {
  const senderId = ctx.from.id;
  const user = users[senderId];
  await ctx.answerCallbackQuery();

  if (user) {
    await ctx.reply(
      'У вас уже є незаповнена заявка 📝\n\nЯкщо хочете почати спочатку, натисніть кнопку нижче',
      {
        reply_markup: keyboards.restart,
      },
    );
    return;
  }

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

  await ctx.reply(`Номер успішно підтверджено👍\n${sentPhoneNumber}☎️`, {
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
      `${progressBar(3, 6)}\n\nДля отримання договору напишіть Ваш контактний <b>email</b>`,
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

    await ctx.reply(
      `Супер email: ${user.email} збережено 👍\n\nЗалишилося ще кілька кроків :)`,
    );
    await ctx.reply(
      `${progressBar(4, 6)}\n\nУ якому бюджеті шукаєте авто? 💰`,
      {
        parse_mode: 'HTML',
        reply_markup: keyboards.budgetKeyboard,
      },
    );
    return;
  }

  if (user.step === 'waitCity') {
    const normalizeCity = formatCity(normalizeText);
    if (!isValidCity(normalizeCity)) {
      await ctx.reply(
        `❗️ Не вдалося розпізнати назву міста.\nНапишіть, будь ласка, тільки назву літерами, без цифр і смайлів.\nНаприклад: Київ або Біла Церква`,
      );
      return;
    }

    user.city = normalizeCity;
    user.step = 'waitDescription';

    await ctx.reply(`Місто ми зберегли ${normalizeCity}🏙`);
    await ctx.reply(
      `${progressBar(6, 6)}\nЗалишився останній крок!:)\n\nОпишіть свої побажання, яке авто ви хочете, можливо конкретну марку!\n`,
      {
        parse_mode: 'HTML',
      },
    );
    return;
  }

  if (user.step === 'waitDescription') {
    if (normalizeText.length < 10) {
      await ctx.reply(
        `✏️ Опишіть, будь ласка, трохи детальніше.
Наприклад: яке авто шукаєте, які марки подобаються, для чого потрібна машина.
Мінімум 10 символів.❗️`,
      );
      return;
    }

    if (normalizeText.length > 1000) {
      await ctx.reply(
        '📏 Опис вийшов задовгим.\nБудь ласка, скоротіть його до 1000 символів, залиште основне, що важливо при виборі авто.\nДеталі ми обговоримо під час дзвінка 📞',
      );
      return;
    }

    user.description = normalizeText;
    user.step = 'waitConfirm';

    await ctx.reply(
      'Супер🤩!  Не хвилюйтеся! Наша команда підбере Вам найкраще авто👌😎',
    );
    await ctx.reply(
      'Якщо все OK! то натисніть Відправити✅\nабо 🔄 Почати спочатку',
    );
    await ctx.reply(buildSummary(user), {
      reply_markup: keyboards.confirm,
    });
    return;
  }
});

bot.callbackQuery(/^budget_/, async (ctx) => {
  const senderId = ctx.from.id;
  const user = users[senderId];
  const selectedBudget = ctx.callbackQuery.data;

  if (!user) {
    await ctx.answerCallbackQuery();
    await ctx.reply(
      'Ой, анкету скинуто 🙈 Оберіть послугу, щоб почати заново 👇',
      {
        reply_markup: keyboards.buttonsMenuStart,
      },
    );
    return;
  }

  if (user.step !== 'waitBudget') {
    await ctx.answerCallbackQuery('Цей крок уже пройдено ✅');
    return;
  }

  await ctx.answerCallbackQuery();
  user.budget = selectedBudget;
  user.step = 'waitCity';

  await ctx.reply(`Ваш бюджет збережено ${BUDGET_LABELS[selectedBudget]}💲`);
  await ctx.reply(`${progressBar(5, 6)}\n\nЗ якого Ви міста? 🏙`, {
    parse_mode: 'HTML',
  });
});

bot.catch((err) => {
  console.error('Bot error:', err.error);
});

bot.start();
