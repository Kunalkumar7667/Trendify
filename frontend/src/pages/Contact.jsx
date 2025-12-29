import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox.jsx'

const Contact = () => {
  return (
    <div>
      
          <div className='text-center text-2xl pt-10 border-t border-gray-400'>
                <Title text1={'Contact'} text2={'Us'}/>
          </div>

          <div className='my-8 flex flex-col justify-center md:flex-row gap-10 mb-28 '>
                <img className='w-1/3 md:max-w-[480px]' src={assets.contact_img} alt="" />
                <div className='flex flex-col justify-center items-start gap-6'>
                      <p className='font-semibold text-xl text-gray-600'>Our Store</p>
                      <p className='text-gray-500'>Kali Bagh<br />845438, Bettiah Bihar</p>
                      <p className='text-gray-500'>Contact: 6200790591 <br />akumar.12121999@gmail.com</p>
                      <p className='font-semibold text-gray-700'>Careers at Forever</p>
                      <p className='text-gray-500'>Learn more about our teams and job openings.</p>
                      <button className='border border-black px-8 py-2 text-sm hover:bg-black hover:text-white transition-all duration-500 rounded'>Explore Jobs</button>
                </div>
          </div>

          <NewsLetterBox/>
    </div>
  )
}

export default Contact
