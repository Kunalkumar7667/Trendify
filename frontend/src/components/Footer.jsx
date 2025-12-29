import React from 'react'
import { assets } from '../assets/assets'
import { NavLink } from 'react-router-dom'

const Footer = () => {
  return (
    // footer Section
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        <div>
            <img src={assets.logo} className='mb-3 w-32' alt="" />
            <p className='w-full md:w-2/3 text-gray-600'>
                trendify policy is to respect the privacy of all users. We do not collect any personal information about our users.
            </p>
        </div>

        <div>
            <p className='text-xl font-medium mb-3'>Trendify</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <NavLink onClick={()=>setVisible(false)}   to='/' >Home</NavLink>
                <NavLink onClick={()=>setVisible(false)}   to='/collection' >Collection</NavLink>
                <NavLink onClick={()=>setVisible(false)}   to='/about' >About</NavLink>
                <NavLink onClick={()=>setVisible(false)}   to='/contact' >Contact</NavLink>
            </ul>
        </div>

        <div>
            <p className='text-xl font-medium mb-5'>Get in Touch</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                    <li>+91 6200790591</li>
                    <li>akumar.12121999@gmail.com</li>
            </ul>
        </div>

      </div>

      <div>
        <hr className='w-full md:w-11 lg:w-full h-[2px] bg-[#414141]' />
        <p className='py-5 text-sm text-center text-gray-700'>Copyright 2025@ code & create - all Right Reserved</p>
      </div>
    </div>
  )
}

export default Footer
