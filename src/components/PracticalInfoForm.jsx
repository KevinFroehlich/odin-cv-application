import { useState } from "react";

function PracticalInfoForm({ submitPractInfo }) {

        const [ formData, setFormData ] = useState({ companyName: "", positionTitle: "", responsibilities: "", startDate: "", endDate:"" })

       function handleInput(e) {
        setFormData({...formData, [e.target.id]: e.target.value})
       }
       function handleSubmit(e) {
        e.preventDefault()
        submitPractInfo(formData)
       }
        return (
            <>      
                    <h2>Practical Information:</h2>
                    <form action="" onSubmit={ handleSubmit }>
                        <label htmlFor="companyName">Company Name:</label>
                        <input type="text" id="companyName" onChange={ handleInput } value={ formData.companyName} required/>
                        <label htmlFor="positionTitle">Position Title:</label>
                        <input type="text" id="positionTitle" onChange={handleInput} value={formData.positionTitle} required/>
                        <label htmlFor="responsibilities">Responsibilities:</label>
                        <input type="text" id="responsibilities" onChange={handleInput} value={formData.responsibilities} required/>
                        <label htmlFor="startDate">Started Working there:</label>
                        <input type="date" id="startDate" onChange={handleInput} value={formData.startDate} required/>
                        <label htmlFor="endDate">Stopped Working There:</label>
                        <input type="date" id="endDate" onChange={handleInput} value={formData.endDate} required/>
                        <button type="submit">Submit</button>
                    </form>
    
                
            </>
        )
}

export { PracticalInfoForm }