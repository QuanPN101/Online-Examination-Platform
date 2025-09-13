import React from 'react';
import './BodyNews.css';
import image_new from '../image/news image.png';
const BodyNews = () => {
    return (
        <div>
            <h1 className='h1-news'>Tin tức</h1>
            <span><i className="fa-solid fa-minus icon-news"></i></span>
            <div className='card-container-news'>
            <div className='card-all-news'>
            <div className='card-news'>
                <img src={image_new} alt='' className='image-news'></img>
            </div>
            <p className='p-news'>QuizZard thông báo...</p>
            </div>

            <div className='card-all-news'>
            <div className='card-news'>
                <img src={image_new} alt='' className='image-news'></img>
            </div>
            <p className='p-news'>QuizZard thông báo...</p>
            </div>

            <div className='card-all-news'>
            <div className='card-news'>
                <img src={image_new} alt='' className='image-news'></img>
            </div>
            <p className='p-news'>QuizZard thông báo...</p>
            </div>
            </div>
        {/* bản sao 2 */}
            <div className='card-container-news'>
            <div className='card-all-news'>
            <div className='card-news'>
                <img src={image_new} alt='' className='image-news'></img>
            </div>
            <p className='p-news'>QuizZard thông báo...</p>
            </div>

            <div className='card-all-news'>
            <div className='card-news'>
                <img src={image_new} alt='' className='image-news'></img>
            </div>
            <p className='p-news'>QuizZard thông báo...</p>
            </div>

            <div className='card-all-news'>
            <div className='card-news'>
                <img src={image_new} alt='' className='image-news'></img>
            </div>
            <p className='p-news'>QuizZard thông báo...</p>
            </div>
            </div>
        </div>
    );
};

export default BodyNews;