import expeditionSec1 from '../../img/expedition/sec1.png'
import expeditionSec2 from '../../img/expedition/sec2.png'
import expeditionSec3 from '../../img/expedition/sec3.png'
import expeditionSec4 from '../../img/expedition/sec4.png'
import expeditionSec5 from '../../img/expedition/sec5.png'
import expeditionSec6 from '../../img/expedition/sec6.png'
import expeditionSec7 from '../../img/expedition/sec7.png'
import expeditionSec8 from '../../img/expedition/sec8.png'
import expeditionSec9 from '../../img/expedition/sec9.png'
import expeditionSec10 from '../../img/expedition/sec10.png'
import expeditionSecD from '../../img/expedition/sec-d.png'

export const getSectionNumberImage = (currentBuildNumber: number) => {
  switch (currentBuildNumber) {
    case 1:
      return expeditionSec1
    case 2:
      return expeditionSec2
    case 3:
      return expeditionSec3
    case 4:
      return expeditionSec4
    case 5:
      return expeditionSec5
    case 6:
      return expeditionSec6
    case 7:
      return expeditionSec7
    case 8:
      return expeditionSec8
    case 9:
      return expeditionSec9
    case 10:
      return expeditionSec10
    case 24:
      return expeditionSecD
    case 60:
      return expeditionSecD
  }
}