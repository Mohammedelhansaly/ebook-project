import { Button } from '../../components/ui/button'
import book1 from '../../assets/images/book1.jpg'
import book3 from '../../assets/images/book3.jpg'
import React, { useRef } from 'react'
import { Play } from 'lucide-react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import {ScrollTrigger} from 'gsap/ScrollTrigger'

const Information = () => {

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
        toggleActions: 'play none none',
      },
    })

    tl.from('.title',{
      opacity: 0,
      y: 100,
    })
    .from('.card',{
      opacity:0,
      y:100
    }, '<')
  }, {scope:container})

  const smallData = [
    {
      id: 1,
      title: "Audiobook",
      desc: "Listen to your favorite books anytime, anywhere.",
      image: book1,
      link: "#"
    },
    {
      id: 2,
      title: "Ebook",
      desc: "Read your favorite books anytime, anywhere.",
      image: book3,
      link: "#"
    }
  ]
  return (
    <div ref={container} className=" my-12 px-6 md:px-16 xl:px-32 flex flex-col md:flex-row gap-10  relative after:content[''] after:absolute after:w-full md:after:w-2/3 after:bg-[linear-gradient(17deg,rgba(235,149,63,0.81)_13%,rgba(237,221,83,0.44)_37%,rgba(111,153,217,0.7)_100%)] after:h-96 md:after:h-[610px] after:rounded-e-xl after:left-0 after:top-0 after:-z-10">
      <div className='left mb-15 mt-10 flex flex-col md:block justify-center items-center'>
        <h6 className='text-center md:text-start font-semibold text-gray-200 uppercase'>Reading Recommendations</h6>
        <h1 className='title text-center md:text-start mt-6 md:mt-10 text-2xl/10  md:text-7xl/20 font-semibold w-3/4 md:w-2/4'>Not Sure What to Read  <span className="text-orange-500">Next ?</span></h1>
        <p className='mt-10 md:text-start text-gray-500 w-full text-sm md:text-base text-center md:w-1/2' >Let us help you find your next favorite. Explore handpicked recommendations based on popular genres, exciting stories, and reader favorites.</p>
        <Button className=" mt-10 text-white px-6 py-5 bg-blue-800 hover:bg-blue-900">
            Find Your Next Read
        </Button>
      </div>
          <div  className='right md:flex-col md:absolute md:top-10 md:right-20 '>

      
{
  smallData.map((item) => (
    <div
      key={item.id}
      className="card mb-10 w-full min-h-64 bg-white rounded-lg shadow-md flex items-center gap-4"
    >
      {/* Image */}
      <div className="card-image p-4 shrink-0">
        <img
          className="w-36 h-55 object-cover rounded-md"
          src={item.image}
          alt={item.title}
        />
      </div>

      {/* Information */}
      <div className="card-body flex-1 min-w-0 p-4">
        <span className="px-2 py-1 rounded-sm bg-orange-500 text-white">
          Free
        </span>

        <h2 className="mt-4 text-2xl font-semibold">
          {item.title}
        </h2>

        <p className="mt-4 text-sm text-gray-500">
          {item.desc}
        </p>

        <div className="mt-4 flex items-center gap-1">
          <a href={item.link} className="text-blue-800">
            Learn More
          </a>
          <Play className="text-transparent" fill="blue" size={20} strokeWidth={1.75} />
        </div>
      </div>
    </div>
  ))
}

                </div>

    </div>
  )
}

export default Information
