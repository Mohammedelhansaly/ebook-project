import React, { useRef } from 'react'
import {Card, CardTitle} from '../../components/ui/card'
import { categoriesData } from '../../assets/data/data'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger.js'

const CategorieSection = () => {

  gsap.registerPlugin(useGSAP, ScrollTrigger)

  const container = useRef(null)
  useGSAP(()=>{
    const tl = gsap.timeline({
      defaults: {
        ease: 'power3.out',
        duration: 1,
      },
      scrollTrigger: {
        trigger: container.current,
        start: 'bottom 50%',
        toggleActions: 'play none none',
      },
    })
    for (let i = 0; i < categoriesData.length; i++){
      tl.from(`.categorie_card:nth-child(${i + 1})`, {
        y: 100,
        scale: 0.5,
        opacity: 0,
      } , '-=.7')
    }
  }, {scope:container})
  

  return (
    <div className='px-16 mt-10 ' >
      <h1 className='text-4xl font-semibold text-black text-center'>Book Categories</h1>
      <div className="categorie_cards mt-10 grid md:grid-cols-8 sm:grid-cols-2 gap-4">
        {
          categoriesData.map((category) => (
            <div
              className="categorie_card relative h-50 w-full rounded-2xl
              flex items-center justify-center overflow-hidden
              before:content-[''] before:absolute before:inset-0
              before:bg-black/40 before:z-10"
              key={category.id}
            >
              <img
                src={category.image}
                className="absolute inset-0 w-full h-full object-cover"
                alt={category.name}
              />

              <h3 className="text-white text-lg sm:text-xl font-semibold absolute bottom-1/3
              left-0 right-0 text-center z-20">
                {category.name}
              </h3>
            </div>
          ))
        }
         
      </div>
    </div>
  )
}

export default CategorieSection
