import React from 'react'
import BodyHead from '../home/bodyHead/BodyHead';
import BodyStart from '../home/bodyStart/BodyStart';
import BodyFeature from '../home/bodyFeature/BodyFeature';
import BodyFeatureNext from '../home/bodyFeature/BodyFeatureNext';
import BodyFeatureEnd from '../home/bodyFeature/BodyFeatureEnd';
import BodyFeatureFooter from '../home/bodyFeature/BodyFeatureFooter';
import BodyPrice from '../home/bodyPrice/BodyPrice';
import BodyNews from '../home/bodyNews/BodyNews';
import BodyFooter from '../home/bodyFooter/BodyFooter';
import Footer from '../home/footer/Footer';
import { Link } from 'react-router-dom';
import Navbar from '../home/navbar/Navbar';

function Page_TrangChu() {
  return (
    <div to='' className=''>
            <Navbar/>
            <BodyHead/>
            <BodyStart/>
            <BodyFeature/>
            <BodyFeatureNext/>
            <BodyFeatureEnd/>
            <BodyFeatureFooter/>
            <BodyPrice/>
            <BodyNews/>
            <BodyFooter/>
            <Footer/>
    </div>
  )
}

export default Page_TrangChu
