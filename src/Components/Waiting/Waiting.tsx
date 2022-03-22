import React, { FC } from 'react';
import './Waiting.css';

type WaitingPropsType = {
  active: boolean,
}

const Waiting: FC<WaitingPropsType> = ({ active }) => {
  return (
    <div className={active ? 'modal-wrapper active' : 'modal-wrapper'}>
      <div
        className={active ? 'modal-container active' : 'modal-container'}
        onClick={(e) => e.stopPropagation()}
      >
        <p className='popup-waiting-text'>Waiting for transaction</p>
        <div className='cssload-loader'>
          <div className='cssload-inner cssload-one' />
          <div className='cssload-inner cssload-two' />
          <div className='cssload-inner cssload-three' />
        </div>
      </div>
    </div>
  );
};

export default Waiting;
