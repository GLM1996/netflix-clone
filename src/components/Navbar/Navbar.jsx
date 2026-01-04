import React from 'react'
import logo from '../../assets/logo.png'
import search_icon from '../../assets/search_icon.svg'
import bell_icon from '../../assets/bell_icon.svg'
import profile_img from '../../assets/profile_img.png'
import caret_icon from '../../assets/caret_icon.svg'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {

  const navigate = useNavigate()
  return (
    <div className="w-full px-[6%] py-5 flex justify-between fixed text-sm text-[#e5e5e5] bg-gradient-to-b from-[rgba(0,0,0,0.7)] from-10% to-transparent z-10">
      <div className='flex items-center gap-[50px]'>
        <img className='w-[90px]' src={logo} alt='logo' />
        <ul className='flex gap-[20px]'>
          <li className='cursor-pointer'>Home</li>
          <li className='cursor-pointer'>TV Shows</li>
          <li className='cursor-pointer'>Movies</li>
          <li className='cursor-pointer'>New & Popular</li>
          <li className='cursor-pointer'>My List</li>
          <li className='cursor-pointer'>Browse by Languages</li>
        </ul>
      </div>
      <div className='flex gap-[20px] items-center'>
        <img src={search_icon} alt="search" className='w-[20px] cursor-pointer' />
        <p>Children</p>
        <img src={bell_icon} alt="bell" className='w-[20px] cursor-pointer' />
        <div className='relative flex items-center gap-[10px] cursor-pointer group'>
          <img className='rounded-[4px] w-[35px]' src={profile_img} alt="" />
          <img src={caret_icon} alt="" />

          <div className='hidden group-hover:block absolute top-full right-0 w-max p-[18px_22px] rounded-[2px] bg-[#191919]'>
            <p className='text-[13px] cursor-pointer' onClick={()=>navigate('/login')}>
              Sign Out of Netflix
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar