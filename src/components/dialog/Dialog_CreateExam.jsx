// DiaLog_CreateExam.js
import React from 'react';
import { Link } from 'react-router-dom';
import './Dialog_CreateExam.css' // Tạo file CSS để tùy chỉnh style của dialog

const DiaLog_CreateExam = ({ onClose }) => {
  return (
    <div className="dialog-overlay">

      <div className="dialog-content">

        <div className="text_btn">         
            <h2 className='text_h2'>Bạn muốn tạo đề thi nào?</h2>
            <button className="close-btn" onClick={onClose}>X</button>
        </div>

        <div className="container_dialog">

            <Link to='tao-de-thi'  onClick={onClose} className='container_link'>
            <div className="qzExam">
                <h1 className='text_h1'>Quick review</h1>
                <p className='text_p'>Lorem ipsum dolor sit amet consectetur adipisicing elit</p>
            </div>
            </Link>

            {/* <Link to='/tao-de-thi'  onClick={onClose} className='container_link'> */}
            <div className="qzPrac">
                <h1 className='text_h1'>Quick Practice</h1>
                <p className='text_p'>Lorem ipsum dolor sit amet consectetur adipisicing elit</p>
            </div>

            {/* <Link to='/tao-de-thi'  onClick={onClose} className='container_link'> */}
            <div className="qzMini">
                <h1 className='text_h1'>Mini Game</h1>
                <p className='text_p'>Lorem ipsum dolor sit amet consectetur adipisicing elit</p>
            </div>


            {/* <Link to='/tao-de-thi'  onClick={onClose} className='container_link'> */}
            <div className="qzServay">
                <h1 className='text_h1'>Servay</h1>
                <p className='text_p'>Lorem ipsum dolor sit amet consectetur adipisicing elit</p>
            </div>


        </div>

      </div>

    </div>
  );
};

export default DiaLog_CreateExam;
