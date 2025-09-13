import React from 'react'
import './Contact.css'
import ContactInfo from './ContactInfo/ContactInfo'
import ContactForm from './ContactForm/ContactForm'
import Footer from '../home/footer/Footer'
import BodyPrice from '../home/bodyPrice/BodyPrice'
import Navbar from '../home/navbar/Navbar'
const Contact = () => {
  return (
    <div>
    <Navbar/>
    <div className='Contact-Wrapper'>
        <div className="title">
            <h2>Liên hệ với chúng tôi</h2>
            <span>Bất kỳ câu hỏi hoặc nhận xét? Chỉ cần viết cho chúng tôi một tin nhắn!</span>
        </div>
        <div className='Contact-Container'>
            <ContactInfo />
            <ContactForm  />
        </div>
       
    </div>
    <Footer/>
    </div>
  )
  
}

export default Contact
