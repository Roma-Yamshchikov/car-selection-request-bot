export const progressBar = (current: number, total: number) => {
  const filled = '🚗'.repeat(current);
  const empty = '💨'.repeat(total - current);

  return `<b>Крок ${current} з ${total}</b> ${filled}${empty}`;
};
