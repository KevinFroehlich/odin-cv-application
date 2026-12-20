import { useState } from "react";

function EditGeneralInfo({setGeneralEdit, submitGeneralInfo, generalInfo}) {
    const [ formData, setFormData ] = useState(generalInfo)
   function handleInput(e) {
    setFormData({...formData, [e.target.id]: e.target.value})
   }
   function handleSubmit(e) {
    e.preventDefault()
    submitGeneralInfo(formData)
    setGeneralEdit(false)
   }
    return (
        <>  
                <h2>General Information:</h2>
                <form action="" onSubmit={ handleSubmit }>
                    <label htmlFor="firstName">First Name:</label>
                    <input type="text" id="firstName" onChange={handleInput } value={ formData.firstName} required/>
                    <label htmlFor="lastName">Last Name</label>
                    <input type="text" id="lastName" onChange={handleInput} value={formData.lastName} required/>
                    <label htmlFor="country">Country:</label>
                    <input type="text" id="country" onChange={handleInput} value={formData.country} required/>
                    <label htmlFor="gender">Gender:</label>
                    <input type="text" id="gender" onChange={handleInput} value={formData.gender} required/>
                    <label htmlFor="phoneNumber">Phone Number:</label>
                    <input type="phone" id="phoneNumber" onChange={handleInput} value={ formData.phoneNumber } required/>
                    <button type="submit">Submit</button>
                </form>

            
        </>
    )
}

export { EditGeneralInfo }