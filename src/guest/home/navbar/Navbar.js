import React from 'react';
import './NavbarStyle.css';
import logo from "../image/quizz.png";
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
      <nav className="navbar navbar-expand-lg container-fluid">
       <Link to="/"> <img src = {logo} alt='logo' className='navbar-brand img-fluid'></img></Link>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <div className=" text-input-2">
          <input type="text" className="form-control-1" placeholder="Tìm kiếm đề thi" aria-label="Recipient's username" aria-describedby="basic-addon2"/>
            <span className="input-group" id="basic-addon2">
            <i type ='submit' className="fa-solid fa-magnifying-glass icon_12"></i>
            </span>
        </div>
            <ul className="navbar-nav mr-auto">
              <li className="nav_tem">
                <Link to="/" className='nav_link'>Trang chủ</Link>
              </li>
              <li className="nav-item">
                <Link to='/banggia' className='nav_link'>Bảng giá</Link>
              </li>
              <li className="nav-item">
                <Link to='' className='nav_link'>Đề thi</Link>
              </li>
              <li className="nav-item">
                <Link to='' className='nav_link'>Hướng dẫn</Link>
              </li>
              <li className="nav-item">
                <Link to='/lienhe' className='nav_link'>Liên hệ</Link>
              </li>
            </ul>
            <Link to='/nhapma'><button type='button' className='btn-search'>Nhập mã</button></Link>
            <Link to='/dangnhap'><button type="button" className="btn-1">Đăng nhập</button></Link> 
        </div>
        </nav>
    );
};
export default Navbar;
