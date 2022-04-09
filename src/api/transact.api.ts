import { UserDataType } from "types";
import { WalletEnum } from "enums";

export const sendTransaction = (userData: UserDataType, action: any) => {
	if (userData.loginType === WalletEnum.anchor) {
		return userData.anchorSession.transact({ action });
	} else {
		console.log('WAX logic here');
		return null;
	}
};