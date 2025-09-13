import React from 'react';
import './BodyHeadStyle.css';
import fimage from '../image/hand1.png';
import { Link } from 'react-router-dom';
const Body = () => {
    return (
        <div className='container-fluid'>
            <div className='body-first'>
                <img src={fimage} alt='fimage' className='image-fluid'></img>
                <div className="card-1 text-center" >
                <div className="card-body">
                    <h1 className="card-title-6">Nền tảng Quiz đa dạng</h1>
                    <ul className='Item_1'>
                        <li>Quiz cho mọi người, mọi lúc, mọi nơi.</li>
                        <li>Học tập, giải trí, khám phá - Tất cả trong một quiz.</li>
                    </ul>
                    <p className="card-text-7">Hãy tham gia ngay để khám phá thế giới tri thức vô tận!</p>
                    <Link to='/dangky' className="btn-control-2" >ĐĂNG KÍ THỬ MIỄN PHÍ</Link>
                </div>
</div>

            </div>
            <div>

            </div>
        </div>
    );
};

export default Body;