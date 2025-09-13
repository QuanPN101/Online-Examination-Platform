import React from 'react'
import  './PriceDetail.css'
import BodyPrice from '../home/bodyPrice/BodyPrice'
import Navbar from '../home/navbar/Navbar'
import Footer from '../home/footer/Footer'
const PriceDetail = () => {
  return (
    
    <div className='Price-wrapper'>
    <Navbar/>
    <div className='price-two'>  <BodyPrice/></div>
      <div className='header-price'>
        <h2>Chi tiết các gói đăng ký</h2>
      </div>
      <div className='price-trial'>
        <button className='button-none'>TRIAL</button>
      </div>
      <div className='title'><span>Dành cho người mới bắt đầu,
         hãy thử trải nghiệm các dịch vụ cơ bản của chúng tôi!</span>
      </div>
      <div class="feature-list">
    <ul>
        <li><span class="check-icon">✔</span> Một bài thi có tối đa 10 người tham gia.</li>
        <li><span class="check-icon">✔</span> Có 3 lượt tạo đề và 3 lượt tham gia mỗi ngày.</li>
        <li><span class="check-icon">✔</span> Chấm điểm tự động.</li>
        <li><span class="check-icon">✔</span> Trộn ngẫu nhiên câu hỏi, đáp án.</li>
        <li><span class="check-icon">✔</span> Thêm hướng dẫn, gợi ý giải câu hỏi.</li>
        <li><span class="check-icon">✔</span> Hỗ trợ sử dụng.</li>
    </ul>
</div>
<div className='button-sgn'>
      <button className='sign-up'>Đăng ký</button>
      </div>


      <div className='price-basic'>
        <button className='button-none'>BASIC</button>
      </div>
      <div className='title'><span>Dành cho các cá nhân, tổ chức 
        có nhu cầu sử dụng thường tạo bài thi và theo dõi kết quả.</span>
      </div>
      <div class="feature-list">
    <ul>
        <li><span class="check-icon">✔</span> Bao gồm tất cả tính năng của TRIAL.</li>
        <li><span class="check-icon">✔</span> Một bài thi có tối đa 50 người tham gia.</li>
        <li><span class="check-icon">✔</span> Không giới hạn lượt tạo đề và tham gia mỗi ngày.</li>
        <li><span class="check-icon">✔</span> Xếp loại kết quả thi.</li>
        <li><span class="check-icon">✔</span> Thêm hướng dẫn, gợi ý giải câu hỏi.</li>
        <li><span class="check-icon">✔</span> Tích hợp module ví tiền.</li>
    </ul>
</div>
     <div className='button-sgn'>
      <button className='sign-up'>Đăng ký</button>
      </div>

      <div className='price-premium'>
        <button className='button-none'>PREMIUM</button>
      </div>
      <div className='title'><span>Dành cho tổ chức lớn có nhu cầu sử dụng quy mô lớn.</span>
      </div>
      <div class="feature-list">
    <ul>
        <li><span class="check-icon">✔</span> Bao gồm tất cả tính năng của BASIC.</li>
        <li><span class="check-icon">✔</span> Không giới hạn số người tham gia.</li>
        <li><span class="check-icon">✔</span> Không giới hạn số câu hỏi tối đa trong 1 bài thi.</li>
        <li><span class="check-icon">✔</span> Quản lí ngân hàng đề thi riêng.</li>
        <li><span class="check-icon">✔</span> Thống kê lượt truy cập theo ngày, tháng.</li>
    </ul>
</div>
<div className='button-sgn'>
      <button className='sign-up'>Đăng ký</button>
      </div>
    <Footer/>
    </div>
  )
}

export default PriceDetail
