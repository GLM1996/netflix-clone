import React, { useEffect, useRef } from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data'

const TitleCards = ({ title, category }) => {

  const cardsRef = useRef(null);

  // Esta función SÍ debería funcionar
  const handleWheel = (e) => {
    if (cardsRef.current) {
      // Evita el scroll vertical por defecto
      e.preventDefault();
      // Mueve el scroll horizontal con la rueda
      cardsRef.current.scrollLeft += e.deltaY;
    }
  }

  useEffect(() => {
    cardsRef.current.addEventListener('wheel', handleWheel)
  }, [])

  return (
    <div className='mt-[50px] mb-[30px]'>
      <h2 className='mb-2'>{title ?? 'Popular on Netflix'}</h2>
      <div className='flex overflow-x-auto scrollbar-hide gap-2.5 pb-4' ref={cardsRef}>
        {cards_data.map((card, index) => (
          <div className='relative flex-none' key={index}>
            <img className='w-[240px] rounded cursor-pointer' src={card.image} alt="" />
            <p className='absolute bottom-2.5 right-2.5 text-white font-semibold text-sm bg-black/50 px-2 py-1 rounded'>
              {card.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TitleCards