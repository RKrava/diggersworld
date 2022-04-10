import { InventoryItemType, riskyAndDangerousMineEnum } from './types'

export const helperSetSelected = (list: Array<InventoryItemType>, id: string): Array<InventoryItemType> => {
  return list.map((item: InventoryItemType) => {
    if (item.id === id) {
      return { ...item, selected: !item.selected }
    }
    if (item.selected) {
      return { ...item, selected: false }
    }
    return item
  })
}

export const formatTime = (time: number) => {
  return String(time).padStart(2, '0')
}

export const getUserMineResult = (
  enumArray: Array<number>,
  valuesForEnum: Array<number>,
  userValue: number) => {
  const diapasonArray = [0]
  valuesForEnum.forEach((value, index) => {
    diapasonArray.push(diapasonArray[index] + value)
  })
  const myIndex = diapasonArray.findIndex(indexValue => indexValue === diapasonArray.filter((testss, index) =>
    (testss <= userValue && userValue <= diapasonArray[index + 1])
  )[0])

  return riskyAndDangerousMineEnum[enumArray[myIndex]]
}
