import React from 'react';
import banner from "../../assets/banner-main.png"
// import bgBanner from '../../assets/bg-shadow.png'
const Banner = () => {
    return (
        <div className='container mx-auto'>
            <img src={banner} alt="" />
        </div>
    );
};

export default Banner;