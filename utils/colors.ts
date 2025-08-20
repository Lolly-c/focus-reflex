export const getRandomBgColor = (): string => {
  let color = '';
  do {
    color =
      '#' +
      Math.floor(Math.random() * 0xffffff)
        .toString(16)
        .padStart(6, '0')
        .toUpperCase();
  } while (color === '#FF453A');
  return `${color}`;
};
