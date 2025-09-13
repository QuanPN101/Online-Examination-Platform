import React from 'react'
import './UserProfile.css'
import FormField from '../../../components/form/FormField'
import { Link } from 'react-router-dom';

const genderOptions = [
  { label: 'Nam', value: 'male' },
  { label: 'Nữ', value: 'female' },
  { label: 'Khác', value: 'other' },
];

function UserProfile(uImgSrc, userName, uEmail, uTel, uBirthDay, uGender, uCountry) {
  return (
    <div className="body">

      <div className='container_p'>
      <h1 className='h1_p'>Hồ sơ cá nhân</h1>

      <div className="main">

        <div className="profile">

          <div className='img_p'><img src="./img/anh_cr7.jpg" alt=""/></div>

          <div>
            <p className='hvt'>Admin</p>
            <p className='email'>uEmail</p>
          </div>

        </div>

      </div>
      
      <form action="">
        <div className='container_infor'>
          <div className="in4_left">
            <FormField
            type='text'
            label='Họ và tên'
            placeholder='Cristiano Ronaldo'
            />
            <FormField
            type='email'
            label='Email'
            placeholder='CristianoRonaldo007@gmail.com'
            />
            <FormField
            type='tel'
            label='Số điện thoại'
            placeholder='0907686868'
            />
            <FormField
            type='date'
            label='Ngày sinh'
            placeholder='10/10/1998'
            />
          </div>
          <div className="in4_right">
            <FormField
            type='select'
            label='Giới tính'
            options={genderOptions}
            placeholder=''
            />
            <FormField
            type='text'
            label='Quê quán'
            placeholder='Portugal'
            />
            <FormField
            type='text'
            label='Đổi mật khẩu'
            className='change_password'
            />
            <FormField
            type='Text'
            label='Xóa tài khoản'
            className='delete_account'
            />
          </div>
        </div>
      </form>
    </div>

    <button className='btn_luu'>Lưu</button>
    </div>
  )
}

export default UserProfile