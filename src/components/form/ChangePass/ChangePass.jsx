// ForgotPassword.jsx
import React from 'react';
import './ChangePass.css';

const ChangePass = () => {
    return (
        <div className="forgot-password-container">
            <div className="forgot-password-box">
                <h2 className="app-title">QuizZard</h2>
                <h3 className="forgot-password-title">Quên mật khẩu</h3>
                <p className="forgot-password-instructions">
                    Nhập email của bạn để nhận liên kết đặt lại mật khẩu.
                </p>
                <input
                    type="text"
                    className="forgot-password-input"
                    placeholder="Email, điện thoại và tên người dùng"
                />
                <a href="#" className="forgot-password-link">
                    Quên Email?
                </a>
                <button className="forgot-password-button">
                    Gửi liên kết đặt lại
                </button>
                <a href="#" className="back-to-login-link">
                    Quay lại Đăng nhập
                </a>
            </div>
        </div>
    );
};

export default ChangePass;
