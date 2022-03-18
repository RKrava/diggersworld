import './LoginChoose.css';
import React, { FC, useState } from 'react';
import Waiting from '../Waiting/Waiting';
import AnchorLink from 'anchor-link';
import * as waxjs from '@waxio/waxjs/dist';
import waxImg from '../../img/wax-primary-logo.png';
import anchorImg from '../../img/anchor.png';

type LoginChoosePropsType = {
  anchorLink: AnchorLink,
  wax: waxjs.WaxJS,
  onLogin: (lType: any, uAccount: any) => void,
  active: boolean,
  setActive: (isActive: boolean) => void
}

const LoginChoose: FC<LoginChoosePropsType> = ({ onLogin, active, setActive, wax, anchorLink }) => {
  const [isFetching, changeFetching] = useState(false);

  const login = async (type: string) => {
    let userAccount;
    setTimeout(() => {
      changeFetching(false);
    }, 40000);
    if (type === 'wax') {
      changeFetching(true);
      userAccount = await wax.login();
    } else {
      changeFetching(true);
      const identity = await anchorLink.login('diggersworld');
      const { session } = identity;
      userAccount = session;
    }
    onLogin(type, userAccount);
    changeFetching(false);
  };

  return isFetching ? (
    <Waiting active={true} />
  ) : (
    <div
      className={active ? 'modal-wrapper active' : 'modal-wrapper'}
      onClick={() => setActive(false)}
    >
      <div
        className={active ? 'modal-container active' : 'modal-container'}
        onClick={(e) => e.stopPropagation()}
      >
        <p className='login-choose-header'>Select wallet</p>
        <button className='login-choose-button' onClick={() => login('wax')}>
          <img
            className='login-button--img'
            src={waxImg}
            alt='wax-cloud-wallet'
          />
          <p className='login-button--text'>Wax Wallet</p>
        </button>
        <button className='login-choose-button' onClick={() => login('anchor')}>
          <img
            className='login-button--img'
            id='login-img-anchor'
            src={anchorImg}
            alt='anchor'
          />
          <p className='login-button--text'>Anchor</p>
        </button>
      </div>
    </div>
  );
};

export default LoginChoose;
