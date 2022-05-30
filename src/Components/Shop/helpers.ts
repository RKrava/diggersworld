import promoChestImg from '../../img/shop/promo-chest.png'
import starterChestImg from '../../img/shop/starter-chest.png'
import baseChestImg from '../../img/shop/base-chest.png'
import locketChestImg from '../../img/shop/locket-chest.png'
import data from '../../data.json'

export const ShopData = [
  {
    img: promoChestImg,
    name: 'Promo Chest',
    price: 2100,
    cssId: 'promo',
    rarityTool: [
      { type: 'Common tool', percent: 70 },
      { type: 'Rare tool', percent: 24 },
      { type: 'Epic tool', percent: 6 }
    ],
    templateId: data['buy-template-id-promo']
  },
  {
    img: baseChestImg,
    name: 'Base Chest',
    price: 4000,
    cssId: 'base',
    rarityTool: [
      { type: 'Common tool', percent: 40 },
      { type: 'Rare tool', percent: 40 },
      { type: 'Epic tool', percent: 20 }
    ],
    templateId: data['buy-template-id-base']
  },
  {
    img: starterChestImg,
    name: 'Starter Chest',
    price: 1400,
    cssId: 'starter',
    rarityTool: [
      { type: 'Common tool', percent: 80 },
      { type: 'Rare tool', percent: 20 }
    ],
    templateId: data['buy-template-id-starter']
  }
]