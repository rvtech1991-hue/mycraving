import React, { useState } from 'react';
import { useFormState } from 'react-dom';
import DisplayRegisteredUser from './DisplayRegisteredUser';

interface RegistrationForm{
    name: string,
    contactNo: string,
    emailId: string,
    state: string
}

const NewRegistration : React.FC = () =>{
    const [formData, setFormData] = useState<RegistrationForm>({
        name:'',
        emailId:'',
        contactNo:'',
        state:''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const{name, value}= e.target;
        setFormData((prevValue) => ({
            ...prevValue,
            [name]:value
        }))            

        console.log("form: " + formData);
    };

    const clearForm = ()=>{
        setFormData({
            name:'',
            contactNo:'',
            emailId:'',
            state:''
        });
    };

    const handleFormSubmit =()=>{
        console.log("form data: ", formData);   
        setSubmitted(formData);
    };

    const [submitted, setSubmitted]= useState<RegistrationForm | null> (null);

    return  (
        <div className='d-flex justify-content-center align-items-center min-vh-100 '>
            <div className='regist-container rounded-4'>
                    <div className='container justify-content-center'>
                        <div className='row  m-3 '>
                            <div className='col-md-12'>                        
                                <input type="text" value={formData.name} name="name" className='form-control m-2' onChange={handleChange} placeholder='Enter Your Name' />
                                <input type="text" value={formData.contactNo} name="contactNo" className='form-control m-2' onChange={handleChange} placeholder='Enter Your Contact No.' />
                                <input type="text" value={formData.emailId} name="emailId" className='form-control m-2' onChange={handleChange} placeholder='Enter Your Email Id' />
                                <input type="text" value={formData.state} name="state" className='form-control m-2' onChange={handleChange} placeholder='Enter Your State' />
                                <button className='btn btn-primary mt-2' onClick={handleFormSubmit}> Submit</button>            
                                <button className='btn btn-warning mt-2' onClick={clearForm}> Clear</button>            

                                {submitted && <DisplayRegisteredUser data={formData}></DisplayRegisteredUser>}
                            </div>
                        </div>                    
                </div>
            </div>
        </div>
    );
}

export default NewRegistration;
