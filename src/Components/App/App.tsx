import React, { useState } from 'react';

import Login from '../Login/Login';
import Main from '../Main/Main';
import Waiting from '../Waiting/Waiting';

import './App.css';
import { useDispatch } from 'react-redux';
import { setLoginInfo } from '../../redux/user/userSlice';

const App = () => {
  const [isLoggined, setIsLogined] = useState(false);
  const [isWaiting] = useState(false);

  const dispatch = useDispatch();

  const onLogin = (lType: any, uAccount: any) => {
    dispatch(setLoginInfo({ loginType: lType, userAccount: uAccount }));
    setIsLogined(true);
  };

  return (
    <>
      <Waiting active={isWaiting} />
      <Login
        onLogin={onLogin}
        show={!isLoggined}
      />
      <Main />
    </>
  );
};

export default App;
