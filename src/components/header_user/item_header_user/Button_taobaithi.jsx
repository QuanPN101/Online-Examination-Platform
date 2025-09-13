import React, {useState} from 'react';
import './Button_taobaithi.css';
import DiaLog_CreateExam from '../../dialog/Dialog_CreateExam'


const Button_taobaithi = () => {
  const [isDialogOpen, setDialogOpen] = useState(false);

  const handleOpenDialog = () => {
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    
    setDialogOpen(false);
  };

  return (
    <div>
      <div className="btn_taodethi" onClick={handleOpenDialog}>
        <img src='./img/plus.svg' className="img_taodethi" alt="Tạo bài thi"/>  
        <p className="text_taodethi">Tạo đề thi</p>
      </div>   
      {isDialogOpen && <DiaLog_CreateExam onClose={handleCloseDialog}/>}
    </div>
  );
};

export default Button_taobaithi;
