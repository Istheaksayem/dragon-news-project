import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='flex items-center gap-5 bg-base-200 p-3'>
            <p className='text-base-100 bg-secondary px-3 py-3'>latest</p>
            <Marquee className='flex gap-5'pauseOnHover={true} speed={60}>
                <p className='font-bold'>Lorem ipsum dolor sit amet consectetur
                    adipisicing elit. Excepturi dolor cum ducimus non
                    expedita repellat incidunt libero quaerat quo! Reiciendis quibusdam similique consequatur.
                </p>
                <p className='font-bold'>Lorem ipsum dolor sit amet consectetur
                    adipisicing elit. Excepturi dolor cum ducimus non
                    expedita repellat incidunt libero quaerat quo! Reiciendis quibusdam similique consequatur.
                </p>
                <p className='font-bold'>Lorem ipsum dolor sit amet consectetur
                    adipisicing elit. Excepturi dolor cum ducimus non
                    expedita repellat incidunt libero quaerat quo! Reiciendis quibusdam similique consequatur.
                </p>
            </Marquee>

        </div>
    );
};

export default LatestNews;