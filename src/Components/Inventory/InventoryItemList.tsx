import './Inventory.css'

import React, { FC } from 'react'

import InventoryItem from 'Components/Inventory/InventoryItem'

import { InventoryItemType } from 'types'

type InventoryItemListPropsType = {
	type: string
	items: Array<InventoryItemType>
	setSelected: (id: string, type: string) => void
	selectedItem: InventoryItemType | null
}

const InventoryItemList: FC<InventoryItemListPropsType> = ({ type, items, setSelected, selectedItem }) => {
	return (
	 <div
		className={
			type === 'staked'
			 ? 'inventory-container-list inventory-staked-list'
			 : 'inventory-container-list inventory-unstaked-list'
		}
	 >
		 {items.map((item: any) => {
			 return (
				<InventoryItem
				 item={item}
				 selectedItem={selectedItem}
				 key={item.id}
				 setSelected={setSelected}
				 type={type}
				/>
			 )
		 })}
	 </div>
	)
}

export default InventoryItemList
