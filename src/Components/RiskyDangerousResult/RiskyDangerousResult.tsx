import React, { FC } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import { submitRiskyDangerousResult } from '../../redux/user/mineThunk'
import revealImg from '../../img/reveal.png'

const RiskyDangerousResult: FC = () => {
  const riskyDangerousData = useSelector((state: RootState) => state.user.riskyDangerousData)
  const dispatch = useDispatch()
  return (
    <div className={riskyDangerousData?.resultItem ? 'modal-wrapper active' : 'modal-wrapper'}>
      <div
        className={riskyDangerousData?.resultItem ? 'modal-container active' : 'modal-container'}
        onClick={(e) => e.stopPropagation()}
      >
        <img src={revealImg}
             className={'mine-control-button'}
             onClick={() => {
               dispatch(submitRiskyDangerousResult(riskyDangerousData.resultItem))
             }}
        />
      </div>
    </div>
  )
}

export default RiskyDangerousResult
