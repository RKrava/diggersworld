import promoChestImg from '../../img/shop/promo-chest.png'
import starterChestImg from '../../img/shop/starter-chest.png'
import leatherChestImg from '../../img/shop/leather-chest.png'
import baseChestImg from '../../img/shop/base-chest.png'
import smallBagImg from '../../img/shop/small-bag.png'
import locketChestImg from '../../img/shop/locket-chest.png'
import data from '../../data.json'

export const ShopData = [
  {
    img: leatherChestImg,
    name: 'Leather Chest',
    price: 20000,
    cssId: 'leather',
    rarityTool: [
      { type: 'Random scroll', percent: 100 }
    ],
    templateId: data['buy-template-id-leather'],
    description: 'The chest contains one scroll'
  },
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
    templateId: data['buy-template-id-promo'],
    description: 'The chest contains one tool'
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
    templateId: data['buy-template-id-base'],
    description: 'The chest contains one tool'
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
    templateId: data['buy-template-id-starter'],
    description: 'The chest contains one tool'
  },
  {
    img: smallBagImg,
    name: 'Small bag of coal',
    price: 35,
    cssId: 'small-bag',
    fullPrice: {
      iron: 35,
      sulf: 35,
      diamond: 0
    },
    rarityTool: [
      { type: 'Coal', percent: 100 }
    ],
    templateId: data['buy-template-id-small-bag'],
    description: 'Needed to push the trolley'
  },
  {
    img: locketChestImg,
    name: 'Drill chest',
    price: 35,
    cssId: 'drill',
    fullPrice: {
      iron: 33000,
      sulf: 33000,
      diamond: 49500
    },
    rarityTool: [
      { type: 'Emerald drill', percent: 33.3 },
      { type: 'Saphire drill', percent: 33.3 },
      { type: 'Ruby drill', percent: 33.3 }
    ],
    templateId: 0,
    description: 'Contains one common tool'
  }
]