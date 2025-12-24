import React from 'react'
import  { MdOutlineEmail } from "react-icons/md";
import {FaLock} from "react-icons/fa";

const InputField = ({type , placeholder, }) => {
  return (
   <div className="input-wrapper">
             <input type={type} placeholder={placeholder}
              className="input-feild" required />
            <MdOutlineEmail className='icon'/>
            </div>
             
  )
}

export default InputField