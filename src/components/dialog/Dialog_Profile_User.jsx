import React from 'react';
import './Dialog_Profile_User.css';
import {Link} from 'react-router-dom'

const Dialog_Profile_User = () => {
  return (
    <div className="profile-dialog-wrapper">
        <div className="dialog_profile_user">
          <div><Link to='/trangchu-user/user-profile' className='dialog-item-user'>Hồ sơ cá nhân</Link></div>
          <div><Link to='/dangnhap' className="dialog-item-user">Đăng xuất</Link></div>
        </div>
    </div>
  );
};

export default Dialog_Profile_User;
