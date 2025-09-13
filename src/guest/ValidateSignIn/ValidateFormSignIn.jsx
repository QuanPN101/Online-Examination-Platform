
// import {Visibility,VisibilityOff } from '@mui/icons-material';
import './ValidateFormSignIn.css'
import React, { useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import Navbar from '../home/navbar/Navbar';
import HomeUser from '../../users/home_user/HomeUser';

const ValidateFormSignIn = () => {
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });

    const [errors, setErrors] = useState({});
    const [passwordShown, setPasswordShown] = useState(false);

    const togglePasswordVisibility = () => {
        setPasswordShown(!passwordShown);
    };

    const validate = (name, value) => {
        let error = "";

        switch (name) {
            case "username":
                if (value.trim() === '') {
                    error = "Tên đăng nhập không được để trống";
                }
                break;
            case "password":
                if (value.trim() === '') {
                    error = "Mật khẩu không được để trống";
                } else if (value.length < 6) {
                    error = "Mật khẩu phải có ít nhất 6 ký tự";
                }
                break;
            default:
                break;
        }
        setErrors((prevErrors) => ({ ...prevErrors, [name]: error }));
      
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        validate(name, value);
    };
    const handleSubmit = (e) => {
        e.preventDefault();

        if (validate()) {
            // <Routes>
            //     <Route path='/trangchu-user' element={<HomeUser/>}/>
            // </Routes>
        }
    };

    return (
        <div>
            <Navbar/>
            <div className="login-container">
            <div className="login-box">
                <h2>Chào mừng bạn đến với QuizZard</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Tên đăng nhập"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                    />
                    {errors.username && <p className="error">{errors.username}</p>}

                    <div className="password-field">
                        <input
                            type={passwordShown ? "text" : "password"}
                            placeholder="Mật khẩu"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}S
                        />
                        <span onClick={togglePasswordVisibility}>
                        {/* {passwordShown ? <Visibility/> : <VisibilityOff/>} */}
                        </span>
                    </div>
                    {errors.password && <p className="error">{errors.password}</p>}

                    <a href="#" className="forgot-password">Quên mật khẩu?</a>
                    <Link to='/trangchu-user' className='link_home_user'><button className='link_home_user'>Đăng nhập</button></Link>
                </form>

                <div className="or-divider">
                    <span>or</span>
                </div>

                <button className="google-login">
                    <img src="https://img.icons8.com/color/16/000000/google-logo.png" alt="Google logo" />
                    Đăng nhập với Google
                </button>

                <p className="signup-link">
                    Bạn chưa có tài khoản? <Link to='/dangky'>Đăng ký!</Link>
                </p>
              
            </div>
        </div>
        </div>
    );
};


export default ValidateFormSignIn
