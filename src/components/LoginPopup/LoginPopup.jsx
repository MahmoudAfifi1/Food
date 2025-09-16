import React, { useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'
export const LoginPopup = ({ setShowLogin }) => {
    const [currState, setCurrState] = useState("Login")
    return (
        <div className='login-popup'>
            <form className='login-popup-container' action="">
                <div className="login-popup-title">
                    <h2>{currState}</h2>
                    <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="" />
                </div>
                <div className="login-popup-inputs">
                    {currState === "Sign Up" && <input type="text" placeholder='Your Name' required />}
                    <input type="email" placeholder='Your Email' required />
                    <input type="password" placeholder='Your Password' required />
                    {currState === "Sign Up" && <input type="password" placeholder='Confirm Password' required />}
                </div>
                <button>{currState === "Sign Up" ? "Create account" : "Login"}</button>
                <div className="login-popup-condition">
                    <input type="checkbox" required />
                    <p>By Continuing ,I Agree to the terms of use & privacy</p>
                </div>


                {currState === "Login"
                    ? <p>Don't have an account? <span onClick={() => setCurrState("Sign Up")}>Sign Up here</span></p>
                    : <p>Already have an account? <span onClick={() => setCurrState("Login")}>Login here</span></p>
                }
            </form >
        </div >
    )
}
