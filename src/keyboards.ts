import { InlineKeyboard, Keyboard } from 'grammy';

const buttonsMenuStart = new InlineKeyboard()
  .text('🚙 Підбір авто', 'selection')
  .text('🛠 Перевірка авто', 'inspection')
  .row()
  .url(
    '📸 Мої огляди в Instagram',
    'https://www.instagram.com/yamshchikov_roman/',
  );

const phoneKeyboard = new Keyboard()
  .requestContact('📞 Поділитися номером')
  .resized()
  .oneTime();

const budgetKeyboard = new InlineKeyboard()
  .text('до 5 000 $', 'budget_0_5000')
  .text('5-10 тис. $', 'budget_5000_10000')
  .row()
  .text('10-20 тис. $', 'budget_10000_20000')
  .text('понад 20 тис. $', 'budget_20000_plus');

export const BUDGET_LABELS: Record<string, string> = {
  budget_0_5000: 'до 5 000 $',
  budget_5000_10000: '5-10 тис. $',
  budget_10000_20000: '10-20 тис. $',
  budget_20000_plus: 'понад 20 тис. $',
};

const restart = new InlineKeyboard().text('🔄 Почати спочатку', 'restart');

const confirm = new InlineKeyboard()
  .text('✅ Відправити', 'confirm')
  .text('🔄 Почати спочатку', 'restart');

export const keyboards = {
  buttonsMenuStart,
  phoneKeyboard,
  budgetKeyboard,
  restart,
  confirm,
};
