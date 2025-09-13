import React, {useState} from 'react';
import './Button_taobaithi.css';
import plus from '../img1/plus.svg';

const Button_taobaithi = () => {

  return (
    <div>
      <div className="btn_taodethi" >
        <img src={plus} className="img_taodethi" alt="Tạo bài thi"/>  
        <p className="text_taodethi">Tạo đề thi</p>
      </div>   
    </div>
  );
};

export default Button_taobaithi;
