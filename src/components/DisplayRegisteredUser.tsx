import React from "react";
import { StringDecoder } from "string_decoder";

interface RegistrationForm{
    name: string,
    contactNo: string,
    state: string,
    emailId: string
}

interface Display{
    data: RegistrationForm
}

const DisplayRegisteredUser: React.FC<Display> = ({data}) =>{
    console.log('display data: ', data);

    if(!data || !data.name){
        return null;
    }

    return(
        <div className="mt-4 mb-4">
          <h4>Name:  <strong>{data.name}</strong></h4>
            <h4>Email Id: <strong>{data.emailId}</strong></h4>
            <h4>State: <strong> {data.state}</strong></h4>
            <h4>Contact No. <strong>{data.contactNo}</strong></h4>
            
        </div>

    );
}

export default DisplayRegisteredUser;