import React from 'react';
import './BodyPrice.css';
import { Link } from 'react-router-dom';

const BodyPrice = () => {
    return (
        <div>
            <h1 className="h1-price">Đăng kí gói thành viên</h1>
            <span><i className="fa-solid fa-minus tem-1"></i></span>
            <br/>
            <div className="card-all">
            <div className="card-price">
                <div className="card-body-price">
                    <h1 className="card-title-price">TRIAL</h1>
                    <h5 className="card-subtitle mb-2 text-body-secondary">Miễn phí</h5>
                    <p className="card-text-price">
                        <i class="fa-regular fa-square-check icon-2"></i>
                        &#160;  7 ngày dùng thử miễn phí.</p>
                    <p className="card-text-price">
                        <i class="fa-regular fa-square-check icon-2 "></i>
                        &#160;  10 người tham gia 1 bài quiz.</p>
                    <p className="card-text-price">
                        <i class="fa-regular fa-square-check icon-2"></i>
                        &#160;  3 lượt tạo đề & 3 lượt tham gia mỗi ngày.</p>
                    <Link to='/dangky' className="btn-signup-one">Đăng ký</Link>
                    <br/>
                    <Link to="/banggia" className='btn-link-one'>Chi tiết</Link>
                </div>
            </div>

            <div className="card-price">
                <div className="card-body-price">
                    <h1 className="card-title-price">BASIC</h1>
                    <h5 className="card-subtitle mb-2 text-body-secondary">49.000 đ/tháng</h5>
                    <p className="card-text-price">
                        <i class="fa-regular fa-square-check icon-2"></i>
                        &#160;  Tất cả tính năng của TRIAL.</p>
                    <p className="card-text-price">
                        <i class="fa-regular fa-square-check icon-2 "></i>
                        &#160;  50 người tham gia 1 bài quiz.</p>
                    <p className="card-text-price">
                        <i class="fa-regular fa-square-check icon-2"></i>
                        &#160;  Không giới hạn lượt tạo và tham gia mỗi ngày.</p>
                    <Link to='/dangky' className="btn-signup-one">Đăng ký</Link>
                    <br/>
                    <Link to='/banggia' className='btn-link-one'>Chi tiết</Link>
                </div>
            </div>

            <div className="card-price">
                <div className="card-body-price">
                    <h1 className="card-title-price">PREMIUM</h1>
                    <h5 className="card-subtitle mb-2 text-body-secondary">79.000 đ/tháng</h5>
                    <p className="card-text-price">
                        <i class="fa-regular fa-square-check icon-2"></i>
                        &#160;  Tất cả tính năng của BASIC.</p>
                    <p className="card-text-price">
                        <i class="fa-regular fa-square-check icon-2 "></i>
                        &#160;  Không giới hạn số người tham gia.</p>
                    <p className="card-text-price">
                        <i class="fa-regular fa-square-check icon-2"></i>
                        &#160;  Không giới hạn số câu hỏi tối đa trong 1 bài quiz.</p>
                    <Link to='/dangky' className="btn-signup-one">Đăng ký</Link>
                    <br/>
                    <Link to='/banggia' className='btn-link-one'>Chi tiết</Link>
                </div>
            </div>
            </div>
        </div>
    );
};

export default BodyPrice;