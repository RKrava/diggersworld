export const getTokenQuantities = (tokens: { sulf: number, iron: number, diamond: number, emerald: number, ruby: number, sapphire: number }) => {
  const quantities = []

  if (tokens.sulf > 0) {
    quantities.push(tokens.sulf.toFixed(4).toString() + ' DWS')
  }
  if (tokens.iron > 0) {
    quantities.push(tokens.iron.toFixed(4).toString() + ' DWI')
  }
  if (tokens.diamond > 0) {
    quantities.push(tokens.diamond.toFixed(4).toString() + ' DWD')
  }
  if (tokens.emerald > 0) {
    quantities.push(tokens.emerald.toFixed(4).toString() + ' DWE')
  }
  if (tokens.ruby > 0) {
    quantities.push(tokens.ruby.toFixed(4).toString() + ' DWR')
  }
  if (tokens.sapphire > 0) {
    quantities.push(tokens.sapphire.toFixed(4).toString() + ' DWSP')
  }
  return quantities
}
