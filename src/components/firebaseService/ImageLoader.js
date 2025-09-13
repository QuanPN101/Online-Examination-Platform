// src/components/ImageLoader.js
import React, { useState, useEffect } from 'react';
import { getImageUrl } from './firebaseGetImage'; 

const ImageLoader = ({ path, alt, className }) => {
    const [imageUrl, setImageUrl] = useState('');

    useEffect(() => {
        const fetchImageUrl = async () => {
            try {
                const url = await getImageUrl(path);
                setImageUrl(url);
            } catch (error) {
                console.error('Failed to fetch image URL:', error);
            }
        };

        fetchImageUrl();
    }, [path]);

    return (
        <img src={imageUrl} alt={alt} className={className} />
    );
};

export default ImageLoader;
