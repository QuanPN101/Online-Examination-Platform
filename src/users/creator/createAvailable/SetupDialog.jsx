import React from 'react';
import "bootstrap/dist/css/bootstrap.min.css";

const SetupDialog = ({ isOpen, onClose }) => {
    const HandleQuizStart = ()=>{
        //dialog
        console.log("Bắt đầu đây!!!")
    }
    const HandleSetTimeStart = () =>{
        //dialog minni gồm 1 label và 1 nút
        console.log("Bắt đầu sau nè!!")
    }
    return (
        <div className={`modal fade ${isOpen ? 'show d-block' : ''}`} style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }} tabIndex="-1" role="dialog">
            <div className="modal-dialog" role="document">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">TỔ CHỨC THI</h5>
                        <button type="button" className="close" onClick={onClose} aria-label="Close">
                            <span aria-hidden="true">&times;</span>
                        </button>
                    </div>
                    <div className="modal-body">
                        {/* Nội dung hộp thoại */}
                        <p>Đây là nội dung của hộp thoại.</p>
                        <div>
                            {/* mã số */}
                            <div>Mã số</div>
                            <button>Chia sẽ</button>
                        </div>
                        <label htmlFor="" className='label_time'>Thời gian kết thúc: </label>
                        <input type="datetime-local" className='input_time'/>
                        
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={HandleQuizStart}>Bắt đầu ngay</button>
                        <button type="button" className="btn btn-primary" onClick={HandleSetTimeStart}>Đặt thời gian</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SetupDialog;

// import React from 'react'
// import { Dialog, DialogTitle, DialogContent, makeStyles, Typography } from '@material-ui/core';
// import Controls from "./controls/Controls";
// import CloseIcon from '@material-ui/icons/Close';

// const useStyles = makeStyles(theme => ({
//     dialogWrapper: {
//         padding: theme.spacing(2),
//         position: 'absolute',
//         top: theme.spacing(5)
//     },
//     dialogTitle: {
//         paddingRight: '0px'
//     }
// }))

// export default function SetupDialog(props) {

//     const { title, children, openPopup, setOpenPopup } = props;
//     const classes = useStyles();

//     return (
//         <Dialog open={openPopup} maxWidth="md" classes={{ paper: classes.dialogWrapper }}>
//             <DialogTitle className={classes.dialogTitle}>
//                 <div style={{ display: 'flex' }}>
//                     <Typography variant="h6" component="div" style={{ flexGrow: 1 }}>
//                         {title}
//                     </Typography>
//                     <Controls.ActionButton
//                         color="secondary"
//                         onClick={()=>{setOpenPopup(false)}}>
//                         <CloseIcon />
//                     </Controls.ActionButton>
//                 </div>
//             </DialogTitle>
//             <DialogContent dividers>
//                 {children}
//             </DialogContent>
//         </Dialog>
//     )
// }