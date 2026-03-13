import React from 'react'
import { socialImgs } from '../constants'

const Foter = () => {
  return (
    <footer className='footer'>
        <div className='footer-container'>
            <div className='flex flex-col justify-center md:items-start items-center'>
                <a href="/">Visit My Blog</a>

            </div>

            <div className='socials'>
                {socialImgs.map((img) =>(
                    <a href={img.url} key={img.url} className='icon' target='_blank'>
                        <img src={img.imgPath} alt="" />
                    </a>
                ))}

            </div>

            <div className='flex flex-col justify-center'>
                <p className='text-center md:text-end'>
                    {new Date().getFullYear()} Ali Dev | All right reserved.
                </p>

            </div>

        </div>

    </footer>
  )
}

export default Foter