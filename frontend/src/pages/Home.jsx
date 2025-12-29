import React from 'react'
import Hero from '../components/Hero'
import LatestCollection from '../components/LatestCollection.jsx'
import BestSeller from '../components/BestSeller.jsx'
import OurPolicy from '../components/OurPolicy.jsx'
import NewsLetterBox from '../components/NewsLetterBox.jsx'

const Home = () => {
  return (
    <div>
      <Hero/>
      <BestSeller/>
      <LatestCollection/>   
      <NewsLetterBox/>  
      <OurPolicy/>
    </div>
  )
}

export default Home
