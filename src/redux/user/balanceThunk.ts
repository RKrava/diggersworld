import { AppThunk } from "../store";
import { setError, setGameBalance, setUserBalance } from "./userSlice";
import { BalanceApi } from "../../api/balance.api";

const parseUserBalance = (response: any) => parseFloat(response.data[0].slice(0, 6))

export const updateUserBalanceThunk = (): AppThunk => async (dispatch, getState) => {
	try {
		const accountName = getState().user.userData.accountName;
		const isLoggedIn = getState().user.isLoggedIn;

		if (!isLoggedIn) {
			return null;
		}

		const response = await BalanceApi.updateUserBalance(accountName);

		dispatch(setUserBalance({
			iron: parseUserBalance(response[0]),
			sulf: parseUserBalance(response[1]),
			oil: parseUserBalance(response[2]),
		}));
	} catch (error) {
		console.log(error);
		const errorMessage = 'Error when update user balance!';
		dispatch(setError({ isError: true, errorMessage }));
	}
}

export const updateGameBalanceThunk = (): AppThunk => async (dispatch, getState) => {
	try {
		const accountName = getState().user.userData.accountName;
		const isLoggedIn = getState().user.isLoggedIn;

		if (!isLoggedIn) {
			return null;
		}

		const response = await BalanceApi.updateGameBalance(accountName);
		const balanceArray = response.data.rows[0].balance;

		dispatch(setGameBalance({
			iron: parseFloat(balanceArray[1].slice(0, 6)),
			sulf: parseFloat(balanceArray[2].slice(0, 6)),
			oil: parseFloat(balanceArray[0].slice(0, 6)),
		}));
	} catch (error) {
		console.log(error);
		const errorMessage = 'Error when update game balance!';
		dispatch(setError({ isError: true, errorMessage }));
	}
}

