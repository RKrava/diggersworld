export const getTokenQuantities = (tokens: { sulf: number, iron: number, oil: number }) => {
  const quantities = [];

  if (tokens.sulf > 0) {
    quantities.push(tokens.sulf.toFixed(4).toString() + ' SULF');
  }
  if (tokens.iron > 0) {
    quantities.push(tokens.iron.toFixed(4).toString() + ' IRON');
  }
  if (tokens.oil > 0) {
    quantities.push(tokens.oil.toFixed(4).toString() + ' OIL');
  }
  return quantities;
};
