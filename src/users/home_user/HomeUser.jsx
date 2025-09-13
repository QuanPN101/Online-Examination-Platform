
import React from 'react';
import Header_user from '../../components/header_user/Header_user';
import SideBar_user from '../../components/sidebar_user/SideBar_user';
import {Outlet} from 'react-router-dom';
import './HomeUser.css';


function HomeUser() {
  return (
    <div className="container_home_user">
      <div className="header_user"> <Header_user/> </div>
      <div className="sidebar_user"> <SideBar_user/> </div>
      <div className='main_content_user'>      
      <Outlet/>
      </div>
      </div>
  )
}

export default HomeUser