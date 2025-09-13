import React from 'react';
import './BodyFeature.css';
import image_feature from '../image/image_feature.png';
import { Link } from 'react-router-dom';
const bodyFeature = () => {
    return (
        <div>
            <h1 className='h1-feature'>Tính năng nổi bật</h1>
            <span><i className="fa-solid fa-minus"></i></span>
            <div className="card-feature">
                <img src={image_feature} className="card-img-right-1" alt="..."/>
                <div className="card-body-feature">
                    <h1 className="card-title-feature">TẠO VÀ CHIA SẼ QUIZ</h1>
                    <p className="card-text-feature">Chỉ cần đăng nhập tài  
                    người dùng có thể tạo đề thi và chia sẽ cho các nhóm, 
                    tổ chức, lớp học để kiểm tra hoặc cùng nhau học tập, giải trí,...</p>
                    <Link to='/dangnhap' className="btn-feature-1">Tìm hiểu thêm</Link>
                </div>
            </div>

        </div>
    );
};

export default bodyFeature;