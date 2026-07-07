import React from 'react'
import "./login.css";
import { FaGoogle, FaFacebook, FaRegUserCircle, FaEyeSlash} from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";

const login = () => {
    return (
        <div className='login-container'>
            <div className='login-card'>
                <h1>Welcome to <span>Unstop</span></h1>

                <button className='social'>
                    <FaGoogle className='icon' />
                    Login with Google</button>
                    
                <button className='social'>
                    <FaFacebook className='ion' />
                    Login with Facebook</button>

                <div className='divider'>
                    <span>OR</span>
                </div>

                <div className='input'>
                    <label>Username</label>
                    <div className='input-box'> <FaRegUserCircle className='left-icon'/>
                        <input type="text" placeholder='Enter username' />
                    </div>
                </div>

                <div className='input'>
                    <label>Email</label>
                    <div className='input-box'> <MdOutlineMail className='left-icon'/>
                        <input type="text" placeholder='Enter email' />
                    </div>
                </div>

                <div className='input'>
                    <label>Password</label>
                    <div className='input-box'> <RiLockPasswordFill className='left-icon'/>
                        <input type="text" placeholder='*********' />
                        <FaEyeSlash className='left-icon'/>
                    </div>
                </div>

                <button className='login-btn'>Login</button>

                <p className='register'>
                    Don't have an account? <span>Register</span>
                </p>
            </div>
        </div>
    )
}

export default login
