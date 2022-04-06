export const getTokenQuantities = (tokens: { sulf: number, iron: number, diamond: number }) => {
  const quantities = [];

  if (tokens.sulf > 0) {
    quantities.push(tokens.sulf.toFixed(4).toString() + ' DWS');
  }
  if (tokens.iron > 0) {
    quantities.push(tokens.iron.toFixed(4).toString() + ' DWI');
  }
  if (tokens.diamond > 0) {
    quantities.push(tokens.diamond.toFixed(4).toString() + ' DWD');
  }
  return quantities;
};
