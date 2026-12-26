import { BUDGET_LABELS } from './keyboards.js';
import type { UserData } from './types/UserData.js';

export const progressBar = (current: number, total: number) => {
  const filled = '🚗'.repeat(current);
  const empty = '💨'.repeat(total - current);

  return `<b>Крок ${current} з ${total}</b> ${filled}${empty}`;
};

export const buildSummary = (user: UserData): string => {
  return [
    '📋 Ваша заявка на підбір авто',
    '',
    `👤 Ім'я: ${user.name}`,
    `📞 Телефон: ${user.phone}`,
    `📧 Email: ${user.email}`,
    `💰 Бюджет: ${user.budget ? BUDGET_LABELS[user.budget] : '-'}`,
    `🏙 Місто: ${user.city}`,
    `📝 Побажання: ${user.description}`,
    '',
    'Перевірте, будь ласка, чи все правильно 👇',
  ].join('\n');
};
