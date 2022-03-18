import React, { FC, useState } from 'react';
import { Button } from 'react-bootstrap';
import LoginChoose from '../LoginChoose/LoginChoose';
import * as waxjs from '@waxio/waxjs/dist';
import './Login.css';
import AnchorLink from 'anchor-link';
import mainLogoImg from '../../img/diggersworld-logo.png';

type LoginPropsType = {
  show: boolean,
  anchorLink: AnchorLink,
  wax: waxjs.WaxJS,
  onLogin: (lType: any, uAccount: any) => void
}

const Login: FC<LoginPropsType> = ({ show, onLogin, wax, anchorLink }) => {
  let [showLoginChoose, setShowLoginChoose] = useState(false);

  if (!show) {
    return null;
  }

  return (
    <>
      <div className='login-container'>
        <div className='login-button-container'>
          <img className='main-logo-img' src={mainLogoImg} alt='diggersworld-logo' />
          <Button className='login-button' variant='primary'
                  onClick={() => setShowLoginChoose(!showLoginChoose)}>Login</Button>
        </div>
      </div>
      <LoginChoose
        onLogin={onLogin}
        active={showLoginChoose}
        setActive={setShowLoginChoose}
        wax={wax}
        anchorLink={anchorLink}
      />
    </>
  );
};

export default Login;
