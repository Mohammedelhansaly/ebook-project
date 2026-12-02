import React, { useRef } from 'react'
import logo from '../../assets/images/logo-bookchimp.png'
import { Heart, Menu, Search, User, X } from 'lucide-react'
import { Button } from '../../components/ui/button'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const Navbar = () => {

  const [isMenuOpen, setIsMenuOpen] = React.useState(false)
  gsap.registerPlugin(useGSAP)
  
  const container = useRef(null)
  useGSAP(()=>{
    const tl = gsap.timeline({
      defaults:{
        ease:'power3.out',
        duration: 1.5,
      },
    })
    tl.from('.logo',{
      y:-200,
      opacity:0,
    })
    .from('.list',{
      y:-200,
      opacity:0,
    }, '<')
  },{scope:container})
  return (
    <div ref={container} className='w-full h-24 flex items-center justify-between -z-10 px-16'>
      <div className="logo w-46">
        <img src={logo} alt="" />
      </div>
      
    <div className="list flex items-center justify-between">

      {/* Navigation */}
      <ul className={`
        max-md:absolute max-md:-top-10 max-md:left-0
        max-md:w-full max-md:h-90
        max-md:flex-col max-md:justify-start max-md:pt-12
        max-md:bg-white/90 max-md:backdrop-blur-md
        flex items-center justify-center flex-col md:flex-row
        gap-8 text-gray-900 text-sm font-normal
        transition-all duration-300 ease-in-out
        ${isMenuOpen
          ? 'max-md:translate-x-0 max-md:opacity-100'
          : 'max-md:-translate-x-full max-md:opacity-0 max-md:pointer-events-none'
        }
      `}>

        <li className="font-semibold transition hover:text-blue-800">Home</li>
        <li className="font-semibold transition hover:text-blue-800">Books</li>
        <li className="font-semibold transition hover:text-blue-800">About</li>
        <li className="font-semibold transition hover:text-blue-800">Contact</li>

      </ul>

      {/* Actions */}
      <div className="actions flex items-center gap-8 ml-14">

        <div className="favorite relative">
          <div className="w-4 h-4 bg-red-600 flex justify-center items-center rounded-full absolute bottom-4 left-4">
            <p className="text-white text-xs">0</p>
          </div>
          <Heart className="text-gray-900 stroke-1" />
        </div>

        <Button className="text-white px-6 py-5 bg-blue-800 hover:bg-blue-900">
          Connexion
        </Button>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-gray-600"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMenuOpen
            ? <X size={22} strokeWidth={1.75} />
            : <Menu size={22} strokeWidth={1.75} />
          }
        </button>

      </div>
    </div>
    </div>
  )
}

export default Navbar
