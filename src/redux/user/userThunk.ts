import { InventoryApi } from "../../Components/api/inventory.api";
import { AppThunk } from "../store";
import { setStakedList } from "./userSlice";

export const getStakedListThunk = (): AppThunk => async (dispatch, getState) => {
	const lowerBound = getState().user.userData.accountName;

	const stakedList = await InventoryApi.getStakedList(lowerBound);
	
	dispatch(setStakedList(stakedList));
}
