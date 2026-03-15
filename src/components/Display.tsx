import React from 'react'

interface FormData{
    fName: string,
    lName: String,
    contactNo: string
}

interface DisplayData{
    data: FormData
}

const Display: React.FC<DisplayData> = ({data}) => {
  return (
    <div style={{ marginTop: '20px', backgroundColor: '#fae1dd' }}>
      <h3>Submitted Data</h3>
        <p>Entered First Name: {data.fName} </p>
        <p>Entered Last Name: {data.lName} </p>
        <p>Entered Contact No.: {data.contactNo} </p>
    </div>
  )
}

export default Display
