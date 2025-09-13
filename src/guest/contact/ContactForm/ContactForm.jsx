import React from 'react'
import './ContactForm.css'
const ContactForm = () => {
  return (
    <div className=''>
      <form className='form-container'>
        <div className='form-group'>
          <label htmlFor="">Họ</label>
          <input type="text" placeholder='Nguyễn'/>
        </div>
      
        <div className='form-group'> 
          <label>Ten</label>
          <input type="text" placeholder='Xuan Linh' />
        </div>
        <div className='form-group'>
          <label htmlFor="">Email</label>
          <input type="text" placeholder='xuanlinh2208.dev@gmail.com'/>
        </div>
        <div className='form-group'>
          <label htmlFor="">So Dien Thoai</label>
          <input type="text" placeholder='0335548935' />
        </div>
        <div id = 'form-group-full'className='form-group'>
          <label htmlFor="">Message</label>
          <input id='input-full' type="text" placeholder='Write your message..' />
        </div>
        
        <button className='form-btn'>Gửi tin nhắn</button>
     
        
      
        

      </form>
    </div>
  )
}

export default ContactForm
