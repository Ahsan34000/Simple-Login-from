import React from 'react'
import { MdOutlineEmail } from "react-icons/md";
import { FaLock } from "react-icons/fa";
import SocialLogin from './components/socialLogin';
import InputField from './components/InputField';


const App = () => {
  return (
    <div className="login-container">
      <h1 className="form-title">log in with</h1>

      <SocialLogin />

      <p className="seperator"><span>or</span></p>

      <form action="#" className="login-form">

        <InputField type= "Email" placeholder="Email" icon="mail"/>
        <InputField type= "password" placeholder="password" icon="mail"/>

        <a href="" className="forget-pass-link">Forgot Password?</a>
        <button className="logi-button">Log In</button>
      </form>

      <p className="singup-text">Don&apos;t have an account? <a
       href="#">Singup now</a></p>
    </div>
  )
}

export default App