import React from 'react'
import './Home.css'
import Navbar from '../../components/Navbar/Navbar'
import hero_banner from '../../assets/hero_banner.jpg'
import hero_title from '../../assets/hero_title.png'
import play_icon from '../../assets/play_icon.png'
import info_icon from '../../assets/info_icon.png'
import TitleCards from '../../components/TitleCards/TitleCards'
import Footer from '../../components/Footer/Footer'

const Home = () => {
  return (
    <div className='home'>
      <Navbar />
      <div className='relative'>
        <img className='w-full [mask-image:linear-gradient(to_right,transparent,black_75%)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_75%)]' src={hero_banner} alt="" />
        <div className='absolute w-full pl-[6%] bottom-0'>
          <img className='w-[90%] max-w-[420px] mb-7' src={hero_title} alt="" />
          <p className='max-w-[700px] text-[17px] mb-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas ducimus mollitia quia ipsum! Quod adipisci neque similique minus iste illo, soluta quae mollitia harum, nisi nulla at, iusto veritatis amet!</p>
          <div className='flex gap-2.5 mb-[50px]'>
            <button className='inline-flex items-center py-2 px-5 gap-2.5 rounded cursor-pointer bg-white text-black font-semibold hover:bg-[#ffffffbf]'><img className='w-[25px]' src={play_icon} alt="" />Play</button>
            <button className='inline-flex items-center py-2 px-5 gap-2.5 rounded cursor-pointer bg-gray-600 text-[#fff] font-semibold hover:bg-[#6d6d6e66]'><img className='w-[25px]' src={info_icon} alt="" />More Info</button>
          </div>
          <TitleCards title={"Popular on Netflix"} />
        </div>
      </div>
      <div className='pl-[6%]'>
        <TitleCards title={"Blockbuster Movies"} />
        <TitleCards title={"Only on Netflix"} />
        <TitleCards title={"Upcoming"} />
        <TitleCards title={"Top Pics for You"} />
      </div>
      <Footer/>
    </div>
  )
}

export default Home