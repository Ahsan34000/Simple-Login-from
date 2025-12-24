import React from 'react'

const SocialLogin = () => {
  return (
     <div className="social-login">
        <button className='social-button'>
          <img src="google.avif" alt="Google" height="40px" width="40px" className="social-icon" />
          Google
        </button>
         <button className='social-button'>
          <img src="apple.png" alt="Apple"  height="40px" width="40px" className="social-icon" />
          Apple
        </button>
      </div>
  )
}

export default SocialLogin