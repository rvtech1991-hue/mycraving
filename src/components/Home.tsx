import React, { useState } from 'react'
import Display from './Display'

interface FormData{
  fName: string,
  lName: string,
  contactNo: string
}

const Home: React.FC =() => {
const [formData,setFormData] = useState<FormData>({
  fName: '',
  lName: '',
  contactNo: ''
});

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {name, value} = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
}

const [submitted,setSubmitted]= useState<FormData | null>(null);
const handleSubmit =() => {
  setSubmitted(formData);
};

const handleClear = () => {
  setFormData({
    fName:'',
    lName: '',
    contactNo:''
  });
  setSubmitted(null);
};

  return (
    <div className=''>
          <h1 className='man-heading'>First React App</h1> 

          <div className="container">
            <div className='row justify-content-center'>
              <div className='col-md-4 p-3 rounded-1' style={{backgroundColor :'#fae1dd'}}>
                <input type="text" name="fName" value={formData.fName} onChange={handleChange} className='form-control' placeholder='Enter First Name' />                              
                <input type="text" name="lName" value={formData.lName} onChange={handleChange} className='form-control mt-2' placeholder='Enter Last Name' />               
                <input type="text" name="contactNo" value={formData.contactNo} onChange={handleChange} className='form-control mt-2' placeholder='Enter Contact No.' />               
               
                <input className="btn btn-primary mt-2" onClick={handleSubmit} type="button" value="Submit" />       
                <button onClick={handleClear} className='btn btn-warning mt-2 pl-4' style={{ marginLeft: '1rem'}}> Clear Form </button>

                {submitted && <Display data={submitted} />}
              </div>

            </div>
          </div>

    </div>
  )
}

export default Home
