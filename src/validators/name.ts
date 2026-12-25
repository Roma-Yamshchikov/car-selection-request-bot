const NAME_REGEX = /^\p{L}[\p{L}\s'’ʼ-]*$/u;

export const isValidName = (name: string): boolean =>
  name.length >= 2 && name.length <= 40 && NAME_REGEX.test(name);
