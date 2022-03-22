import React, { FC } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Craft.css';

type CraftPropsType = {
  active: boolean,
  setActive: (isActive: boolean) => void
}

const Craft: FC<CraftPropsType> = ({ active, setActive }) => {
  return (
    <div className={active ? 'modal-wrapper active' : 'modal-wrapper'} onClick={() => setActive(false)}>
      <div className={active ? 'modal-container active' : 'modal-container'} onClick={e => e.stopPropagation()}>
        Craft
      </div>
    </div>
  );
};

export default Craft;
