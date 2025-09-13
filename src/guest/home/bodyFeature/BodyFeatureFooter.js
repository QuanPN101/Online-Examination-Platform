import React from 'react';
import './BodyFeatureFooter.css';
import logo4 from '../image/image_4.png';
import { Link } from 'react-router-dom';

const BodyFeatureFooter = () => {
    return (
        <div>
            <div className="card-feature-3">
                <img src={logo4} className="card-img-left-4" alt="..."/>
                <div className="card-body-feature-3">
                    <h1 className="card-title-feature-3">BÁO CÁO THỐNG KÊ TRỰC QUAN</h1>
                    <p className="card-text-feature-3">Thống kê kết quả trên 1 bài thi chi tiết theo bài thi, người tham gia, câu hỏi.
                    Thống kê phía người tạo đề và phía người tham gia.</p>
                    <Link to='/dangnhap' className="btn-feature-3">Tìm hiểu thêm</Link>
                </div>
            </div>
        </div>
    );
};

export default BodyFeatureFooter;