import React from "react";
import "./Button_profile.css";
import { Link } from "react-router-dom";
import ava1 from '../img1/avata_profile.jpg';
import menu1 from '../img1/menu.svg';
const Button_profile = () => {
  return (
    <div>
      <div className="form_profile">
        <Link to="/user-profile">
          <div className="img_profile">
            <img src={ava1} alt="" className="img_profile_img" />
          </div>
        </Link>

        <div className="ten_chucVu">
          <p className="tenDangNhap">Cristiano</p>
          <p className="chucVu">Student</p>
        </div>

        <div className="menu_profile">
          <img src={menu1} alt=""></img>
        </div>
      </div>
    </div>
  );
};

export default Button_profile;
