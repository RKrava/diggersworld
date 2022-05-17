export const shuffle = (array: Array<{ chainId?: string, nodeUrl: string }>) => {
  return array.sort(() => Math.random() - 0.5)
}

export const loginChainsData = shuffle([
  {
    chainId: '1064487b3cd1a897ce03ae5b6a865651747e2e152090f99c1d19d44e01aea5a4',
    nodeUrl: 'https://wax.greymass.com'
  },
  {
    nodeUrl: 'https://wax.pink.gg'
  },
  {
    nodeUrl: 'https://wax.cryptolions.io'
  },
  {
    nodeUrl: 'https://api.waxsweden.org'
  },
  {
    nodeUrl: 'https://chain.wax.io'
  },
  {
    nodeUrl: 'https://wax.eosphere.io'
  }
])


export const chainsData = shuffle([
  {
    nodeUrl: 'https://wax.pink.gg'
  },
  {
    nodeUrl: 'https://wax.cryptolions.io'
  },
  {
    nodeUrl: 'https://api.waxsweden.org'
  },
  {
    nodeUrl: 'https://chain.wax.io'
  },
  {
    nodeUrl: 'https://wax.eosphere.io'
  }
])