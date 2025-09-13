import React from 'react'
import Input_header from './item_header_user/Input_header';
import Button_profile from './item_header_user/Button_profile';
import Button_taobaithi from './item_header_user/Button_taobaithi';
import Input_tkdt from './item_header_user/Input_tkdt';
import './Header_user.css';
import ImageLoader from '../firebaseService/ImageLoader';
import { Link } from 'react-router-dom';

const Header_user = () => {
  return (
    <div className="container_header">
            <Link to='/trangchu-user'><ImageLoader path="Logo/logo.png" alt="Logo" className='img_logo' /></Link>
            <Input_tkdt/>
            <Button_taobaithi/>
            <Input_header/>
            <Button_profile/>
    </div>
  )
}

export default Header_user