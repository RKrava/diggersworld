import data from '../../data.json'

export const shuffle = (array: Array<{ chainId?: string, nodeUrl: string }>) => {
  return array.sort(() => Math.random() - 0.5)
}

export const loginChainsData = shuffle([
  {
    nodeUrl: 'https://diggersworld-wax-rpc.global.binfra.one'
  }
])

export const chainsData = shuffle([
  {
    nodeUrl: data['responseEndpoint-1']
  },
  {
    nodeUrl: data['responseEndpoint-2']
  },
  {
    nodeUrl: data['responseEndpoint-3']
  },
  {
    nodeUrl: data['responseEndpoint-4']
  }
])