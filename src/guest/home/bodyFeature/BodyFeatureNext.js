import React from 'react';
import './BodyFeatureNext.css';
import logo2 from '../image/image_2.png'
import { Link } from 'react-router-dom';
const BodyFeatureNext = () => {
    return (
        <div>
            <div className="card-feature-1">
                <img src={logo2} className="card-img-right-2" alt="..."/>
                <div className="card-body-feature-1">
                    <h1 className="card-title-feature-1">THAM GIA THI THÔNG QUA NHIỀU HÌNH THỨC</h1>
                    <p className="card-text-feature-1">Bạn có thể tham gia qua liên kết hoặc mã số mà không cần đăng nhập.
                    Ngoài ra khi bạn đăng nhập, có thể tham gia các đề thi có sẵn. </p>
                    <Link to='/dangnhap' className="btn-feature-1">Tìm hiểu thêm</Link>
                </div>
            </div>
        </div>
    );
};

export default BodyFeatureNext;