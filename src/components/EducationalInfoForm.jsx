import { useState } from "react"
function EducationalInfoForm( { submitEduInfo }) {
       const [ formData, setFormData ] = useState({ fieldOfStudy: "", degree: "", schoolName: "", dateOfStudy: "" })

       function handleInput(e) {
        setFormData({...formData, [e.target.id]: e.target.value})
       }
       function handleSubmit(e) {
        e.preventDefault()
        submitEduInfo(formData)
       }
        return (
            <>  
                    <h2>Educational Information:</h2>
                    <form action="" onSubmit={ handleSubmit }>
                        <label htmlFor="schoolName">School Name:</label>
                        <input type="text" id="schoolName" onChange={handleInput } value={ formData.schoolName} required/>
                        <label htmlFor="fieldOfStudy">Field of Study:</label>
                        <input type="text" id="fieldOfStudy" onChange={handleInput} value={formData.fieldOfStudy} required/>
                        <label htmlFor="degree">Degree:</label>
                        <input type="text" id="degree" onChange={handleInput} value={formData.degree} required/>
                        <label htmlFor="dateOfStudy">Date of Study:</label>
                        <input type="date" id="dateOfStudy" onChange={handleInput} value={formData.dateOfStudy} required/>
                        <button type="submit">Submit</button>
                    </form>
    
                
            </>
        )
}

export { EducationalInfoForm }