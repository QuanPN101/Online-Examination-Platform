import React from 'react'
import { FaSearch } from 'react-icons/fa';
import './Input_tkdt.css';

const Input_tkdt = () => {
  return (
    <div className='input_timkiemdethi'>
        <input type='text' placeholder='Tìm kiếm đề thi'/>
        <FaSearch className='img_search'/>
    </div>
  )
}

export default Input_tkdt