import React from 'react';
import './BodyStartStyle.css';
import exams from '../image/Exams.png';
import { Link } from 'react-router-dom';
const BodyStart = () => {
    return (
        <>
        <div className="card_start">
        <img src={exams} className="card-img-right" alt="..."/>
        <div className="card-body-1">
            <h1 className="card-title-1">Tạo quiz mỗi ngày</h1>
            <h1 className="card-title-1">Hoa hồng trong tay</h1>
            <ul className="ul-item-1">
                <li>Tạo quiz, chia sẽ và kiếm tiền</li>
                <p>Tạo sao không?</p>
            </ul>
            <div className="card-text-1">
                <p>Bạn có đam mê chia sẽ kiến thức?</p>
                <p>Bạn muốn kiếm thêm thu nhập mà không cần bỏ vốn?</p>
                <p>Bắt đầu hành trình kiếm tiền của mình ngay hôm nay!</p>
            </div>
            <Link to='/dangnhap' className="btn-pro-one-1">BẮT ĐẦU NGAY</Link>
        </div>
        </div>
        </>
    );
};

export default BodyStart;