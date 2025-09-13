import React from 'react'
import FormField from '../../../components/form/FormField'
import './Main_createExam_config.css'

const config_questionOptions =[
  { label: 'Có', value: 'yes' },
  { label: 'Không', value: 'no' },
];

function Main_createExam_config() {

  return (
    <div className="container_config">
      <div className="config_left">
        <div className="config_question">
          <FormField
          type='select'
          label='Đảo câu hỏi'
          options={config_questionOptions}
          />
          <FormField
          type='select'
          label='Đảo câu trả lời'
          options={config_questionOptions}
          />
        </div>
        <div className="config_question">
        <FormField
        type='select'
        label='Hiển thị đáp án'
        options={config_questionOptions}
        />
        <FormField
        type='select'
        label='Giải thích'
        options={config_questionOptions}
        />
        </div>

        <div className='time_setup'>
          <p className='text_time'>Thời gian</p>
          <div className='time_exa'>
            <form action="" className='time_exam'>
              <label htmlFor="" className='label_time'>Mỗi câu: </label>
              <input type='number' placeholder='Giây' className='input_time'/>
              
              <br />

              <label htmlFor="" className='label_time'>Cả bài: </label>
              <input type="number" placeholder='Phút'className='input_time'/>

              <br />
              <label htmlFor="" className='label_time'>Hạn cuối: </label>
              <input type="datetime-local" className='input_time'/>

            </form>
          </div>
        </div>
      </div>

      <div className="config_right">
        <FormField
        type='text'
        value='Không giới hạn'
        label='Số lần tham gia'
        disabled
        />
        <FormField
        type='text'
        label='Yêu cầu xác thực'
        value='Không'
        disabled
        />
        <div className="dang_nhap-gian_lan">
          <FormField
          type='select'
          label='Yêu cầu đăng nhập'
          options={config_questionOptions}
          />
          <FormField
          type='select'
          label='Chống gian lận'
          options={config_questionOptions}
          />
        </div>
        <FormField
        type='text'
        label='Mã truy cập'
        placeholder='Tạo mã'
        />
        <FormField
        type='text'
        label='Chia sẻ'
        value='https:/quizzard.com/H&5UI0'
        disabled
        />
      </div>
    </div>
  )
}

export default Main_createExam_config