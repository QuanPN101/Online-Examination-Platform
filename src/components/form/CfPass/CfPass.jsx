
import React from 'react';
import './CfPass.css';

const CfPass = () => {
    return (
        <div className="email-verification-container">
            <div className="email-verification-box">
                <h2 className="app-title">QuizZard</h2>
                <h3 className="email-verification-title">Kiểm tra Email</h3>
                <p className="email-verification-instructions">
                    Chúng tôi đã gửi mã xác minh OTP đến địa chỉ email của bạn, hãy kiểm tra email của bạn và nhập mã bên dưới.
                </p>
                <div className="otp-inputs">
                    <input type="text" maxLength="1" />
                    <input type="text" maxLength="1" />
                    <input type="text" maxLength="1" />
                    <input type="text" maxLength="1" />
                </div>
                <a href="#" className="resend-email-link">
                    Bạn không nhận được email?
                </a>
                <p className="resend-timer">Bạn có thể gửi lại mã sau 55 giây</p>
                <button className="email-verification-button">
                    Xác nhận
                </button>
                <a href="#" className="back-to-login-link">
                    Quay lại Đăng nhập
                </a>
            </div>
        </div>
    );
};

export default CfPass;
