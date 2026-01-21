import Carousel from '@/components/homeComponents/Caorusel'
import TopCollege from '@/components/homeComponents/TopCollege'
import Widgets from '@/components/homeComponents/Widgets'
import React from 'react'

const page = () => {
  return (
    <div>
      <Carousel/>
      <Widgets/>
      <TopCollege/>
    </div>
  )
}

export default page
