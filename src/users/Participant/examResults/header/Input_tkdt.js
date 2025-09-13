import React from 'react'
import './Input_tkdt.css';
import search1 from '../img1/search.svg';

const Input_tkdt = () => {
  return (
    <div className='input_timkiemdethi'>
        <input type='text' placeholder='Tìm kiếm đề thi'/>
        <img src={search1} className='img_search'/>
    </div>
  )
}

export default Input_tkdt
