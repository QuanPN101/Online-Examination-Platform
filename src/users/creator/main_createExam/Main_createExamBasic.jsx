import React from 'react'
import './Main_createExamBasic.css'
import FormField from '../../../components/form/FormField';

const statusOptions =[
    { label: 'Công khai ', value: 'public' },
    { label: 'Riêng tư', value: 'private' },
  ];
function Main_createExamBasic() {

  return (
    <div className="main_item">

    <div className="main_item_left">
      <FormField
        type='text'
        label='Hình thức tổ chức'
        placeholder=''
        value = 'Quick Review'
        disabled
      />
      <FormField
        type='text'
        label='Tên bài thi'
        placeholder='Tên bài thi'
        
      />
      <FormField
        type='text'
        label='Chủ đề'
        placeholder='Chủ đề bài thi'
      />
      <FormField
        type='text'
        label='Người tạo đề'
        placeholder='Tên người tạo bài thi'  
      />
      <FormField
        type='file'
        label='Thêm ảnh'
      />
    </div>
    <div className="main_item_right">
        <FormField
        type='select'
        label='Trạng thái'
        options={statusOptions}
        placeholder=''
        />
        <form action="" className='form_mota'>
          <label className='label_mota'>Mô tả</label>
          <textarea type="text" placeholder='Nhập mô tả' className='mota'/>
        </form>

    </div>
  </div>
  )
}

export default Main_createExamBasic