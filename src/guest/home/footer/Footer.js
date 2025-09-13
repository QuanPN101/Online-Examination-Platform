import React from "react";
import footer1 from '../image/quizz.png';
import pay1 from '../image/pay1.png';
import pay2 from '../image/pay2.png';
import "./Footer.css";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <div className="footer-all">
      <div className="footer-1">
        <Link to="/lienhe" className="a-contac">
          Liên hệ
        </Link>
        <p className="p-contac-one-1">
          <i className="fa-solid fa-phone-volume"></i>
          <Link to="/lienhe" className="a-contac-one-1">
            0986575754
          </Link>
        </p>
        <p className="p-contac-one-1">
          <i className="fa-solid fa-envelope"></i>
          <Link to="/lienhe" className="a-contac-one-1">
            quizZard@gmail.com
          </Link>
        </p>
        <p className="p-contac-one-1">
          <i className="fa-solid fa-location-dot"></i>
          <Link to="/lienhe" className="a-contac-one-1">
            77 Nguyễn Huệ, phường Phú Nhuận, Thành Phố Huế
          </Link>
        </p>
      </div>
      <div className="footer-2">
        <Link to="/huongdan" className="a-contac-two">
          Thông tin pháp lý
        </Link>
        <Link to="/huongdan" className="a-contac-two-1">
          Bản quyền
        </Link>
        <Link to="/huongdan" className="a-contac-two-1">
          Chính sách bảo mật
        </Link>
        <Link to="/huongdan" className="a-contac-two-1">
          Điều khoản sử dụng
        </Link>
        <Link to="/huongdan" className="a-contac-two-1">
          Giấy phép
        </Link>
        <br/>
      </div>
      <div className="footer-3">
        <Link to="/dangnhap" className="a-contac-three">
          Liên kết nhanh
        </Link>
        <Link to="/" className="a-contac-three-1">Trang chủ</Link>
        <Link to="/banggia" className="a-contac-three-1">Bảng giá</Link>
        <Link to="/huongdan" className="a-contac-three-1">Hướng dẫn</Link>
        <Link to='/tintuc' className="a-contac-three-1">
          Tin tức
        </Link>
        <Link to='lienhe' className="a-contac-three-1">
          Câu hỏi thường gặp
        </Link>
      </div>
      <div className="footer-4">
        <img src={footer1} alt="footer" className="img-footer"></img>
        <h4 className="h4-footer">NỀN TẢNG QUIZ TOÀN DIỆN CHO MỌI NHU CẦU</h4>
        <Link to="/banggia" className="a-footer">Phương thức thanh toán</Link>
        <br/>
        <img src={pay1} alt="#pay1" className="img-pay1"></img>
        <img src={pay2} alt="#pay2" className="img-pay2"></img>

      </div>
    </div>
  );
};

export default Footer;
