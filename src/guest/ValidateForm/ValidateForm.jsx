
import React, { useState } from 'react';
import './ValidateForm.css'
import { Link } from 'react-router-dom';
import Navbar from '../home/navbar/Navbar';

const ValidateForm = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        phone: '',
        email: '',
        password: ''
    });

    const [errors, setErrors] = useState({});
    const [passwordShown, setPasswordShown] = useState(false);

    const togglePasswordVisibility = () => {
        setPasswordShown(!passwordShown);
    };

    // Hàm kiểm tra điều kiện nhập liệu
    const validate = (name, value) => {
        let error_1 = "";

        switch (name) {
            case "firstName":
                if (value.trim() === '') {
                    error_1 = "Tên không được để trống";
                }
                break;
            case "phone":
                const phone = value.trim();
                if (isNaN(phone) || phone.length < 10 || phone.length > 11) {
                    error_1 = "Số điện thoại không hợp lệ";
                }
                break;
            case "email":
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(value)) {
                    error_1 = "Email không hợp lệ";
                }
                break;
            case "password":
                if (value.length < 6) {
                    error_1 = "Mật khẩu phải có ít nhất 6 ký tự";
                }
                break;
            default:
                break;
        }

        setErrors((prevErrors) => ({ ...prevErrors, [name]: error_1 }));
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        validate(name, value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Kiểm tra tính hợp lệ toàn bộ form khi người dùng gửi
        const isValid = Object.values(errors).every((error_1) => error_1 === "") &&
                        Object.values(formData).every((value) => value.trim() !== "");

        if (isValid) {
            alert("Form đã được submit thành công!");
        }
    };

    return (
        <div className='main_login'>
            <Navbar/>
            <div className="register-container">
                <div className="register-box">
                    <h2>Chào mừng bạn đến với QuizZard</h2>
                    <h3>Đăng ký tài khoản của bạn</h3>
                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            name="firstName"
                            placeholder="Họ Tên"
                            value={formData.firstName}
                            onChange={handleChange}
                        />
                        {errors.firstName && <p className="error_1">{errors.firstName}</p>}


                        <input
                            type="tel"
                            name="phone"
                            placeholder="Số điện thoại"
                            value={formData.phone}
                            onChange={handleChange}
                        />
                        {errors.phone && <p className="error_1">{errors.phone}</p>}

                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                        />
                        {errors.email && <p className="error_1">{errors.email}</p>}

                        <div className="password-field">
                            <input
                                type={passwordShown ? "text" : "password"}
                                name="password"
                                placeholder="Mật khẩu"
                                value={formData.password}
                                onChange={handleChange}
                            />
                            <span onClick={togglePasswordVisibility}>
                            </span>
                        </div>
                        {errors.password && <p className="error_1">{errors.password}</p>}

                        <button type="submit">Đăng ký</button>
                    </form>
                    <p>Bạn đã có tài khoản chưa? <Link to='/dangnhap'>Đăng nhập</Link></p>
                </div>
            </div>
        </div>
    );
};

export default ValidateForm;
