import React from 'react'
import youtube_icon from '../../assets/youtube_icon.png'
import twitter_icon from '../../assets/twitter_icon.png'
import instagram_icon from '../../assets/instagram_icon.png'
import facebook_icon from '../../assets/facebook_icon.png'

const Footer = () => {
  return (
    <div className='py-[30px] px-1 max-w-[1000px] my-0 mx-auto'>
      <div className='flex gap-[20px] my-[40px] mx-0'>
        <img className='w-[30px] cursor-pointer' src={youtube_icon} alt="" />
        <img className='w-[30px] cursor-pointer' src={twitter_icon} alt="" />
        <img className='w-[30px] cursor-pointer' src={instagram_icon} alt="" />
        <img className='w-[30px] cursor-pointer' src={facebook_icon} alt="" />
      </div>
      <ul className='grid gap-[15px] mb-[30px] grid-cols-4'>
        <li>Audio Description</li>
        <li>Help Center</li>
        <li>Audio Description</li>
        <li>Gift Cards</li>
        <li>Audio Description</li>
        <li>Help Center</li>
        <li>Audio Description</li>
        <li>Help Center</li>
        <li>Audio Description</li>
        <li>Help Center</li>
        <li>Audio Description</li>
        <li>Help Center</li>
      </ul>
      <p className='text-gray-500 text-sm text-center font-light tracking-wide'>
        © {new Date().getFullYear()} NombreEmpresa. Todos los derechos reservados.
      </p>
    </div>
  )
}

export default Footer