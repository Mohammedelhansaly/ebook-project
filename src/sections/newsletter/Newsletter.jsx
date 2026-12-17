import React, { useRef } from 'react'
import cover from '../../assets/images/download.webp'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { useGSAP } from '@gsap/react'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import gsap from 'gsap'


const Newsletter = () => {

    gsap.registerPlugin(useGSAP, ScrollTrigger)

  const container = useRef(null)
  useGSAP(()=>{
    const tl = gsap.timeline({
      defaults: {
        ease: 'power3.out',
        duration: 1.5,
      },
      scrollTrigger: {
        trigger: container.current,
        start: 'top 5%',
        toggleActions: 'play none none ',
      },
    })

    tl.from('.section',{
      opacity: 0,
      y: 150,
    })
  }, {scope:container})
  return (
    <div ref={container}>
    <div  className='section relative py-10 md:grid md:grid-cols-2 text-center md:text-start my-16 px-6 md:px-16 flex flex-col md:flex-row gap-0 md:gap-10 items-center justify-between before:content-[""] before:absolute before:bg-amber-500 before:top-0 before:left-1/2 before:-translate-x-1/2 before:w-[95%] before:h-full  before:rounded-2xl before:-z-10'>
        <div className="cover relative w-full hidden md:block after:content-[''] after:absolute after:bg-amber-500 after:top-0 after:left-0 after:w-full after:h-full  after:opacity-60 after:z-10">
            <img src={cover} alt="" />
        </div>
      <div className="form ">
        <h2 className='text-2xl md:text-4xl font-semibold text-black '>Stay Inspired. Never Miss a Story.</h2>
        <p className='mt-5 text-gray-700'>Subscribe to our newsletter and be the first to discover new releases, exclusive recommendations, reading tips, and the latest updates from BookChimp.</p>
        <form className='mt-10 flex flex-col gap-4'>
            <Input type="email" placeholder='Enter your email' className='px-4 bg-white py-5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500' />
            <Button className='text-white px-6 py-5 bg-blue-800 hover:bg-blue-900'>Subscribe Now</Button>
        </form>
      </div>
    </div>
    </div>
  )
}

export default Newsletter
