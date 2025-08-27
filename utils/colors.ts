const hexToRgb = (hex: string): [number, number, number] => {
  const bigint = parseInt(hex.slice(1), 16);
  return [(bigint >> 16) & 255, (bigint >> 8) & 255, bigint & 255];
};

const colorDistance = (c1: [number, number, number], c2: [number, number, number]) => {
  return Math.sqrt(
    Math.pow(c1[0] - c2[0], 2) + Math.pow(c1[1] - c2[1], 2) + Math.pow(c1[2] - c2[2], 2),
  );
};

export const getRandomBgColor = (): string => {
  const forbidden = '#FF453A';
  const forbiddenRgb = hexToRgb(forbidden);
  let color = '';
  let rgb: [number, number, number];

  do {
    color =
      '#' +
      Math.floor(Math.random() * 0xffffff)
        .toString(16)
        .padStart(6, '0')
        .toUpperCase();
    rgb = hexToRgb(color);
  } while (color === forbidden || colorDistance(rgb, forbiddenRgb) < 80);

  return color;
};
