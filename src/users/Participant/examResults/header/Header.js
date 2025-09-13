import React from 'react'
import Input_tkdt from '../header/Input_tkdt';
import Input_header from '../header/Input_header';
import Button_taobaithi from '../header/Button_taobaithi';
import Button_profile from '../header/Button_profile';
import quizz from '../img1/quizz.png';
import './Header.css';


const Header = () => {
  return (
    <div className="container_header">
            <img src={quizz} alt="" className='img_logo'/>
            <Input_tkdt/>
            <Button_taobaithi/>
            <Input_header/>
            <Button_profile/>
    </div>
  )
}

export default Header
