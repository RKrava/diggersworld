import React, { useState } from 'react';

import Login from '../Login/Login';
import Main from '../Main/Main';
import Waiting from '../Waiting/Waiting';

import './App.css';

const App = () => {
  const [isLogged, setIsLogged] = useState(false);
  const [isWaiting] = useState(false);

  const onLogin = () => {
    setIsLogged(true);
  };

  return (
    <>
      <Waiting active={isWaiting} />
      <Login
        onLogin={onLogin}
        show={!isLogged}
      />
      <Main />
    </>
  );
};

export default App;
