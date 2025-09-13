import React from "react";
import "./BodyExams.css";

const BodyExams = ({ resultData }) => { 

  return (
    <div>
      <h2 className="head-h2">DANH SÁCH KẾT QUẢ CÁC BÀI THI ĐÃ THAM GIA</h2>
      <div className="table-input-1">
        <div className="icon-input">
          <span className="input-group-text-1">
            <i className="fa-solid fa-magnifying-glass icon-1-input"></i>
          </span>
          <input
            type="text"
            placeholder="Tìm kiếm"
            className="form-control input_timkiem"
          ></input>
        </div>
        <table className="table table-hover table-1t">
          <thead>
            <tr>
              <th scope="col">Tên bài thi</th>
              <th scope="col">Tổng số câu hỏi</th>
              <th scope="col">Câu hỏi đúng</th>
              <th scope="col">Câu hỏi sai</th>
              <th scope="col">Điểm số</th>
              <th scope="col">Xếp hạng</th>
              <th scope="col">Thời gian làm bài</th>
              <th scope="col">Thời gian hoàn thành</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Toán</td>
              <td>30</td>
              <td>25</td>
              <td>5</td>
              <td>8.5</td>
              <td>2</td>
              <td>30 phút</td>
              <td>14:00-12/08/2024</td>
            </tr>
            <tr>
              <td>Anh văn</td>
              <td>40</td>
              <td>30</td>
              <td>10</td>
              <td>7</td>
              <td>8</td>
              <td>24 phút</td>
              <td>16:00-11/07/2024</td>
            </tr>
            <tr>
              <td>Địa lý</td>
              <td>20</td>
              <td>19</td>
              <td>1</td>
              <td>9.5</td>
              <td>2</td>
              <td>37 phút</td>
              <td>9:00-15/06/2024</td>
            </tr>
            <tr>
              <td>Toán</td>
              <td>30</td>
              <td>25</td>
              <td>5</td>
              <td>8.5</td>
              <td>2</td>
              <td>30 phút</td>
              <td>14:00-12/08/2024</td>
            </tr>
            <tr>
              <td>Toán</td>
              <td>30</td>
              <td>25</td>
              <td>5</td>
              <td>8.5</td>
              <td>2</td>
              <td>30 phút</td>
              <td>14:00-12/08/2024</td>
            </tr>
            <tr>
              <td>Toán</td>
              <td>30</td>
              <td>25</td>
              <td>5</td>
              <td>8.5</td>
              <td>2</td>
              <td>30 phút</td>
              <td>14:00-12/08/2024</td>
            </tr>
            <tr>
              <td>Toán</td>
              <td>30</td>
              <td>25</td>
              <td>5</td>
              <td>8.5</td>
              <td>2</td>
              <td>30 phút</td>
              <td>14:00-12/08/2024</td>
            </tr>
            <tr>
              <td>Toán</td>
              <td>30</td>
              <td>25</td>
              <td>5</td>
              <td>8.5</td>
              <td>2</td>
              <td>30 phút</td>
              <td>14:00-12/08/2024</td>
            </tr>
            <tr>
              <td>Toán</td>
              <td>30</td>
              <td>25</td>
              <td>5</td>
              <td>8.5</td>
              <td>2</td>
              <td>30 phút</td>
              <td>14:00-12/08/2024</td>
            </tr>
            <tr>
              <td>Toán</td>
              <td>30</td>
              <td>25</td>
              <td>5</td>
              <td>8.5</td>
              <td>2</td>
              <td>30 phút</td>
              <td>14:00-12/08/2024</td>
            </tr>
            <tr>
              <td>Toán</td>
              <td>30</td>
              <td>25</td>
              <td>5</td>
              <td>8.5</td>
              <td>2</td>
              <td>30 phút</td>
              <td>14:00-12/08/2024</td>
            </tr>
            <tr>
              <td>Toán</td>
              <td>30</td>
              <td>25</td>
              <td>5</td>
              <td>8.5</td>
              <td>2</td>
              <td>30 phút</td>
              <td>14:00-12/08/2024</td>
            </tr>
            <tr>
              <td>Toán</td>
              <td>30</td>
              <td>25</td>
              <td>5</td>
              <td>8.5</td>
              <td>2</td>
              <td>30 phút</td>
              <td>14:00-12/08/2024</td>
            </tr>
            
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BodyExams;
