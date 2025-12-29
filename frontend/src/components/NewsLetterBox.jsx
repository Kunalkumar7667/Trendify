import React from 'react'

const NewsLetterBox = () => {

    const onsublimHandler = (event) => {
        event.preventDefault();
    }
  return (
    <div className='text-center mt-40'>
        <p className='text-2xl font-medium text-gray-800'>Subscribe now for get latest update</p>
        <p className='text-gray-500 mt-3'>
            Get exclusive access to our latest products, promotions and events.
        </p>
        <form onSubmit={onsublimHandler} className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 bg-gray-200  rounded-lg border border-gray-300 pl-3'>
            <input type="email" placeholder='Enter your email' className='w-full  sm:flex-1 bg-gray-200 outline-none'/>
            <button type='submit' className='bg-black text-white text-sm px-8  py-3 rounded '>Subscribe</button>
        </form>
    </div>
  )
}

export default NewsLetterBox
