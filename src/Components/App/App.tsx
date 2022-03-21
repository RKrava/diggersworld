import React, { useState } from 'react';

import Login from '../Login/Login';
import Main from '../Main/Main';
import Waiting from '../Waiting/Waiting';

import './App.css';
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";

const App = () => {
  const [isWaiting] = useState(false);
  const isLoggedIn = useSelector((state: RootState) => state.user.isLoggedIn);

  return (
    <>
      <Waiting active={isWaiting} />
      <Login
        show={!isLoggedIn}
      />
      <Main />
    </>
  );
};

export default App;
