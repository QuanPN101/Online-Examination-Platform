// NewPassword.jsx
import React from 'react';
import './CreatePass.css';

const CreatePass = () => {
    return (
        <div className="new-password-container">
            <div className="new-password-box">
                <h2 className="app-title">QuizZard</h2>
                <h3 className="new-password-title">Tạo mật khẩu mới</h3>
                <p className="new-password-instructions">
                    Nhập mật khẩu mới nếu bạn quên.
                </p>
                <input
                    type="password"
                    className="new-password-input"
                    placeholder="Mật khẩu"
                />
                <input
                    type="password"
                    className="new-password-input"
                    placeholder="Xác nhận mật khẩu"
                />
                <button className="new-password-button">
                    Tiếp tục
                </button>
            </div>
        </div>
    );
};

export default CreatePass;
