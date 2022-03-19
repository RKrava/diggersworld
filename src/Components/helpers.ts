export const getUserName = (loginInfo: any) => {
  return loginInfo.loginType === 'wax'
    ? loginInfo.userAccount
    : loginInfo.userAccount.auth.toString().split('@')[0];
};