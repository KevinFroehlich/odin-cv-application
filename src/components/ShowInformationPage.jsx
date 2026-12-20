import { useState } from "react"
import { EditGeneralInfo } from "./EditGeneralInfo"
import { EditEducationalInfo } from "./EditEducationalInfo"
import { EditPracticalInfo } from "./EditPracticalInfo"

function ShowInformationPage( { generalInfo, eduInfo, practInfo, submitPractInfo, submitEduInfo, submitGeneralInfo }) {
    const [ generalEdit, setGeneralEdit ] = useState(false)
    const [ eduEdit, setEduEdit ] = useState(false)
    const [ practEdit, setPractEdit ] = useState(false)





if(generalEdit) {
    return (
    <>
        <EditGeneralInfo setGeneralEdit={ setGeneralEdit } submitGeneralInfo={ submitGeneralInfo } generalInfo={ generalInfo }/>
    </>
    )
} else if(eduEdit) {
   return ( <>
        <EditEducationalInfo setEduEdit={ setEduEdit } submitEduInfo={ submitEduInfo } eduInfo={ eduInfo }/>
    </>)
} else if(practEdit) {
   return ( <>
    <EditPracticalInfo setPractEdit={ setPractEdit } submitPractInfo={ submitPractInfo} practInfo={ practInfo}/>
    </>)
} else {

return (
  
    <>
        <h2>General Information:</h2>
        <div>First Name: {generalInfo.firstName}</div>
        <div>Last Name: {generalInfo.lastName}</div>
        <div>Country: {generalInfo.country}</div>
        <div>Gender: {generalInfo.gender}</div>
        <div>Phonenumber: {generalInfo.phoneNumber}</div>
        <button onClick={ () => setGeneralEdit(true) }>Edit</button>
        <br />
        <h2>Educational Information:</h2>
        <div>Field of Study:{eduInfo.fieldOfStudy}</div>
        <div>Degree: {eduInfo.degree}</div>
        <div>School Name: {eduInfo.schoolName}</div>
        <div>Date of Study: {eduInfo.dateOfStudy}</div>
        <button onClick={ () => setEduEdit(true) }>Edit</button>
        <br />
        <h2>Practical Information:</h2>
        <div>Company Name: {practInfo.companyName} </div>
        <div>Position Title: {practInfo.positionTitle}</div>
        <div>Responsibilities: {practInfo.responsibilities}</div>
        <div>Started Working There: {practInfo.startDate}</div>
        <div>Stopped Working There: {practInfo.endDate} </div>
        <button onClick={ () => setPractEdit(true) }>Edit</button>

    </>

)}


}

export { ShowInformationPage }