import React from 'react';
import './BodyFooter.css';
import avatar from '../image/images_4.png'
const BodyFooter = () => {
    return (
        <div>
            <h1 className="h1-end">Đánh giá của người dùng</h1>
            <span><i className="fa-solid fa-minus icon-end"></i></span>
            <div className='card-all-bodyfooter'>
            <div className='card-bodyfooter'>
                <img src={avatar} alt='avatar' className='image-avatar'></img>
                <p className='p-avatar'>Linh Nguyen</p>
                <br/>
                <p className='p-avatar-1'>@teacher</p>
                <h5 className='h5-title'>Website mang lại trải nghiệm rất tốt, tôi rất hài lòng!</h5>
                <p className='p-date'>10.08.2024</p>
            </div>
            <div className='card-bodyfooter'>
                <img src={avatar} alt='avatar' className='image-avatar'></img>
                <p className='p-avatar'>Linh Nguyen</p>
                <br/>
                <p className='p-avatar-1'>@teacher</p>
                <h5 className='h5-title'>Website mang lại trải nghiệm rất tốt, tôi rất hài lòng!</h5>
                <p className='p-date'>10.08.2024</p>
            </div>
            <div className='card-bodyfooter'>
                <img src={avatar} alt='avatar' className='image-avatar'></img>
                <p className='p-avatar'>Linh Nguyen</p>
                <br/>
                <p className='p-avatar-1'>@teacher</p>
                <h5 className='h5-title'>Website mang lại trải nghiệm rất tốt, tôi rất hài lòng!</h5>
                <p className='p-date'>10.08.2024</p>
            </div>
            </div>
        {/* bản sao 2 */}
            <div className='card-all-bodyfooter'>
            <div className='card-bodyfooter'>
                <img src={avatar} alt='avatar' className='image-avatar'></img>
                <p className='p-avatar'>Linh Nguyen</p>
                <br/>
                <p className='p-avatar-1'>@teacher</p>
                <h5 className='h5-title'>Website mang lại trải nghiệm rất tốt, tôi rất hài lòng!</h5>
                <p className='p-date'>10.08.2024</p>
            </div>
            <div className='card-bodyfooter'>
                <img src={avatar} alt='avatar' className='image-avatar'></img>
                <p className='p-avatar'>Linh Nguyen</p>
                <br/>
                <p className='p-avatar-1'>@teacher</p>
                <h5 className='h5-title'>Website mang lại trải nghiệm rất tốt, tôi rất hài lòng!</h5>
                <p className='p-date'>10.08.2024</p>
            </div>
            <div className='card-bodyfooter'>
                <img src={avatar} alt='avatar' className='image-avatar'></img>
                <p className='p-avatar'>Linh Nguyen</p>
                <br/>
                <p className='p-avatar-1'>@teacher</p>
                <h5 className='h5-title'>Website mang lại trải nghiệm rất tốt, tôi rất hài lòng!</h5>
                <p className='p-date'>10.08.2024</p>
            </div>
            </div>
        
        </div>
    );
};

export default BodyFooter;