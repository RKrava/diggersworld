import { getTokenQuantities } from './helpers'

const emptyBalance = {
  iron: 0,
  sulf: 0,
  diamond: 0,
  emerald: 0,
  ruby: 0,
  sapphire: 0
}

describe('getTokenQuantities', () => {
  it('formats positive balances in transaction order', () => {
    expect(getTokenQuantities({
      ...emptyBalance,
      sulf: 1.5,
      ruby: 2
    })).toEqual(['1.5000 DWS', '2.0000 DWR'])
  })

  it('omits empty and negative balances', () => {
    expect(getTokenQuantities({
      ...emptyBalance,
      iron: -1
    })).toEqual([])
  })
})
