import React, {useState} from 'react'
import './Button_profile.css';
import {Link} from 'react-router-dom';
import Dialog_Profile_User from '../../dialog/Dialog_Profile_User';

const Button_profile = () => {

  const [isOpen, setIsOpen] = useState(false);
  
  const toggleDialog = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="form_profile">

        <Link to='user-profile'>
          <div className="img_profile">
            <img src="./img/anh_cr7.jpg" alt="" className='img_profile_img'/>
          </div>
        </Link>

        <div className="ten_chucVu">
            <p className="tenDangNhap">Cristiano</p>
            <p className="chucVu">Student</p>
        </div>
    
        <div className="menu_profile" onClick={toggleDialog}>
            <img src="./img/menu.svg" alt="" ></img>
            {isOpen && (<Dialog_Profile_User/>)}
        </div>
    </div>
  )
}

export default Button_profile