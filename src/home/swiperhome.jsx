import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

import './styles.css';

// import required modules
import { Navigation } from 'swiper/modules';

export default function SwiperApp() {
  return (
    <>
      <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
        <SwiperSlide><div
                    style={{
                        backgroundImage: `url(${trendywoman})`,
                        width: '100%',
                        height: '650px',
                        display: 'flex',
                        color: 'white',
                        padding: '20px 0'
                    }}
                >

                    <Pinko>
                        <h1 style={{ marginRight: '180px' }}>PINKO</h1>
                        <Psale>
                            <h1 style={{ fontSize: '80px' }}>Premium sale-50%</h1>
                            <PinkoButtno>Premium shop</PinkoButtno>
                        </Psale>
                    </Pinko>
                </div></SwiperSlide>
        <SwiperSlide><div
                    style={{
                        backgroundImage: `url(${trendywoman})`,
                        width: '100%',
                        height: '650px',
                        display: 'flex',
                        color: 'white',
                        padding: '20px 0'
                    }}
                >

                    <Pinko>
                        <h1 style={{ marginRight: '180px' }}>PINKO</h1>
                        <Psale>
                            <h1 style={{ fontSize: '80px' }}>Premium sale-50%</h1>
                            <PinkoButtno>Premium shop</PinkoButtno>
                        </Psale>
                    </Pinko>
                </div></SwiperSlide>
        <SwiperSlide>Slide 3</SwiperSlide>
        <SwiperSlide>Slide 4</SwiperSlide>
      </Swiper>
    </>
  );
}
