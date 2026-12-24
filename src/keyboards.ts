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

export const keyboards = {
  buttonsMenuStart,
  phoneKeyboard,
};
