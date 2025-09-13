import React from 'react';
import logo3 from '../image/image_3.png';
import './BodyFeatureEnd.css';
import { Link } from 'react-router-dom';
const BodyFeatureEnd = () => {
    return (
        <div>
            <div className="card-feature-2">
                <img src={logo3} className="card-img-right-3" alt="..."/>
                <div className="card-body-feature-2">
                    <h1 className="card-title-feature-2">TÙY CHỈNH HÌNH THỨC VÀ CHẾ ĐỘ THAM GIA QUIZ</h1>
                    <p className="card-text-feature-2">Tùy chọn đảo câu hỏi, cấu hình thang điểm và thời gian phù hợp với nhu cầu cá nhân. </p>
                    <Link to="/dangnhap" className="btn-feature-2">Tìm hiểu thêm</Link>
                </div>
            </div>
        </div>
    );
};

export default BodyFeatureEnd;