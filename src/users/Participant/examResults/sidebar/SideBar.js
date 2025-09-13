import React from 'react';
import { Link } from 'react-router-dom';
import './SideBar.css';

const SideBar = () => {
  return (
    <div className="sidebar">
      <ul>
        <li>
          <Link to="/tao-de-thi" className="ul_li_a">Tạo đề thi</Link>
          <ul className="sb_ul">
            <li><Link to="/kham-pha-de-thi" className="a_nho">Khám phá đề thi</Link></li>
            <li><Link to="/quan-ly-bai-thi" className="a_nho">Quản lý bài thi</Link></li>
            <li><Link to="/bao-cao-thong-ke" className="a_nho">Báo cáo thống kê</Link></li>
            <li><Link to="/danh-gia-bai-thi" className="a_nho">Đánh giá bài thi</Link></li>
            <li><Link to="/ngan-hang-cau-hoi" className="a_nho">Ngân hàng câu hỏi</Link></li>
            <li><Link to="/hoa-hong" className="a_nho">Hoa hồng</Link></li>
          </ul>
        </li>
        <li>
          <Link to="/tham-gia-thi" className="ul_li_a">Tham gia thi</Link>
          <ul>
            <li><Link to="/ket-qua-bai-thi" className="a_nho">Kết quả bài thi</Link></li>
            <li><Link to="/de-thi-cong-khai" className="a_nho">Đề thi công khai</Link></li>
          </ul>
        </li>
        <li><Link to="/lich-su" className="a_nho">Lịch sử</Link></li>
        <li><Link to="/diem-thuong" className="a_nho">Điểm thưởng</Link></li>
        <li><Link to="/nang-cap-goi" className="a_nho">Nâng cấp gói</Link></li>
        <li><Link to="/gui-phan-hoi" className="a_nho">Gửi phản hồi</Link></li>
        <li><Link to="/" className="ul_li_a">Trang chủ</Link></li>
        <li><Link to="/huong-dan" className="ul_li_a">Hướng dẫn</Link></li>
        <li><Link to="/lien-he" className="ul_li_a">Liên hệ</Link></li>
      </ul>
    </div>
  )
}

export default SideBar;
