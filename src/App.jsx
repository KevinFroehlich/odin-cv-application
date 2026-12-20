import { useState } from 'react'
import { GeneralInfoForm } from './components/GeneralInfoForm'
import { EducationalInfoForm } from './components/EducationalInfoForm'
import { PracticalInfoForm } from './components/PracticalInfoForm'
import { ShowInformationPage } from './components/ShowInformationPage'

import './styles/App.css'

function App() {
 const [ generalInfo, setGeneralInfo ] = useState(null)
 const [ eduInfo, setEduInfo ] = useState(null)
 const [ practInfo, setPractInfo ] = useState(null)

  return (
    <>
     { generalInfo === null && <GeneralInfoForm submitGeneralInfo={ setGeneralInfo } />}
     { generalInfo !== null && eduInfo === null && <EducationalInfoForm submitEduInfo= { setEduInfo } />}
     { generalInfo !== null && eduInfo !== null && practInfo === null && <PracticalInfoForm submitPractInfo={ setPractInfo }/>}
     { generalInfo !== null && eduInfo !== null && practInfo !== null && <ShowInformationPage eduInfo={ eduInfo } generalInfo={ generalInfo } practInfo={ practInfo } submitPractInfo={ setPractInfo } submitEduInfo= { setEduInfo } submitGeneralInfo={ setGeneralInfo }  />}
    </>
  )
}

export default App
