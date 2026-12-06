import React from 'react'
import img from '../../assets/images/hero.jpg'
import { DownloadIcon, Star } from 'lucide-react'

const Book = ({data}) => {
  return (
    <div className=' flex flex-col'>
        <img className='w-full h-55 md:h-70 object-cover' src={data?.cover} alt="" />
        <div className='mt-4 flex justify-between items-start '>
            <p className='w-3/4 font-semibold'>{data?.title}</p>
            <div className='star flex items-center gap-1'>
                <Star className='text-yellow-400' size={24} strokeWidth={1.75} />
                <span className='text-sm font-semibold text-gray-500'>{data?.rating}</span>
            </div>
        </div>
      
    </div>
  )
}

export default Book
