import React, { useState } from 'react'
import './LoginSignup.css'
import person_img from '../assets/person.png'
import password_img from '../assets/password.png'
import email_img from '../assets/email.png'


const LoginSignup = () => {

    const [action, setAction] = useState("Sign Up")

    return (
        <div className='container'>
            <div className="header">
                <div className="text">{action}</div>
                <div className="underline"></div>
            </div>
            <div className="inputs">
                {action !== "Login" && (
                    <div className="input">
                        <img src={person_img} alt="profile pic" />
                        <input type="text" placeholder='Name' />
                    </div>
                )}

                <div className="input">
                    <img src={email_img} alt="email" />
                    <input type="email" placeholder='Email ID' />
                </div>
                <div className="input">
                    <img src={password_img} alt="password" />
                    <input type="password" placeholder='Password' />
                </div>
            </div>
            {action === "Login" && (
                <div className="forgot-password">
                    Forgot Password <span>Click here</span>
                </div>
            )}
            <div className="submit-container">
                <div className={action === "Login" ? "submit gray" : "submit"} onClick={() => { setAction("Sign Up") }}>Sign Up</div>
                <div className={action === "Sign Up" ? "submit gray" : "submit"} onClick={() => { setAction("Login") }}>Login</div>
            </div>
        </div>
    )
}

export default LoginSignup
