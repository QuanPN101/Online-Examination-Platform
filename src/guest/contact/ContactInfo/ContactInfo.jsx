import React from 'react'
import './ContactInfo.css'
import {Images} from '../../../components/assets'

// import { PhoneInTalk,Email,LocationOn } from '@mui/icons-material'
const ContactInfo = () => {
  return (
    <div className='Info-container'>
      <div className='Title'>Thông tin liên hệ</div>
      <div>
        <ul className='Info-list'>
            <li className='Info-item center-item'>
                <div className='Item-icon'><img src={Images.phone} className='phone'></img></div>
                <div className='Item-des'>0123456789</div>
            </li>
            <li className='Info-item center-item'>
                <div className='Item-icon'><img src={Images.email} className='email'></img></div>
                <div className='Item-des'>quizZard@gmail.com</div>
            </li>
            <li className='Info-item center-item'>
                <div className='Item-icon'><img src={Images.location} className='location'></img></div>
                <div className='Item-des'>77 Nguyễn Huệ, Phú Nhuận, Thành phố Huế, 
                    Thừa Thiên Huế, Việt Nam</div>
            </li>
        </ul>
       </div>
      <ul className='Shape-Info'>
        <li></li>
        <li></li>
        <li></li>
      </ul>
    </div>
  )
}

export default ContactInfo
