import React from 'react'
import './Join.css'
import {Images} from '../../components/assets'
import Footer from '../home/footer/Footer'
import Navbar from '../home/navbar/Navbar'

const Join = () => {
  return (
    <div className='container-fluid-4'>
    <Navbar/>
        <div className='content-1'>
            <div>
                <img src={Images.logo} alt="" className='img-linh-1'/>
            </div>
            <div className="input-container">
                <input type ='text' className='code-input' placeholder='Nhập mã'></input>
                <button class="join-btn">Tham gia</button>
            </div>
        </div>
    </div>

  )
}

export default Join
