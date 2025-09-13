import React from 'react';
import './FormExamPublic.css';
import { useNavigate } from 'react-router-dom'; 

function FormExam({ imgSrc, examName, userName, createTime, visits, likes, examId }) {
  const navigate = useNavigate();

  const handleStartClick = () => {
    console.log('Navigating to:', `/trangchu-user/de-thi-cong-khai/${examId}`);
    navigate(`/trangchu-user/de-thi-cong-khai/${examId}`);
  };

  return (
    <div className="container_formExam">
        {/* Ảnh của đề thi */}
        <div className="img_exam">
            <img src={imgSrc} alt="Exam" className='img_exam_img'/>
        </div>
        {/* Tên đề thi + Tên người tạo + Ngày giờ tạo */}
        <p className='name_Exam'>{examName}</p>
        <p className='name_UserCreateExam'>{userName}</p>
        <p className='time_createExam'>
          {/* {createTime ? new Date(createTime).toLocaleString() : 'N/A'} */}
          {createTime }
        </p>
        {/* Số lượt thi + Số tim + Số sao */}
        <div className='infor_exam'>
          {/* Số lượt thi */}
          <div className='user_visits'>
            <img src="./img/user.svg" alt="Visits" className='user_visits_img'/>
            <p className='user_visits_p'>{visits}</p>
          </div>
          {/* Số tim */}
          <div className='user_like'>
              <img src="./img/like.svg" alt="Likes" className='user_like_img'/>
            <p className='user_like_p'>{likes}</p>
          </div>
          {/* Số sao */}
          <div className='user_star'>
            <img src="./img/star.svg" alt="Star" className='user_star_img'/>
            <img src="./img/star.svg" alt="Star" className='user_star_img'/>
            <img src="./img/star.svg" alt="Star" className='user_star_img'/>
            <img src="./img/star.svg" alt="Star" className='user_star_img'/>
            <img src="./img/star.svg" alt="Star" className='user_star_img'/>
          </div>
        </div>
        
        {/* Nút bắt đầu + nút tùy chon */}
        <div className='start_menu_exam'>
          <p className='start_menu_exam_p' onClick={handleStartClick}>Tham gia thi</p>
          <img src="./img/menu.svg" alt="Menu" className='start_menu_exam_img'/>
        </div>
    </div>
  );
}

export default FormExam;