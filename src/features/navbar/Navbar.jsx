
import React, { useRef, useState } from 'react'
import logo from '../../assets/images/logo-bookchimp.png'
import { Heart, Menu, X } from 'lucide-react'
import { Button } from '../../components/ui/button'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

gsap.registerPlugin(useGSAP)

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const container = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline({
      defaults: {
        ease: 'power3.out',
        duration: 1,
      },
    })

    tl.from('.logo', {
      y: -50,
      opacity: 0,
    })
    .from('.nav-content', {
      y: -50,
      opacity: 0,
    }, '<')
  }, { scope: container })

  // Close menu when clicking a navigation link
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <nav
      ref={container}
      className="relative z-50 w-full h-20 px-5 sm:px-8 lg:px-16 
      flex items-center justify-between "
    >
      {/* Logo */}
      <div className="logo w-24  sm:w-40 lg:w-46 shrink-0">
        <img src={logo} alt="Bookchimp logo" className="w-full h-auto" />
      </div>

      {/* Desktop / Mobile Navigation */}

      <ul
        className={`
          nav-content
          absolute md:static
          top-20 md:top-auto
          left-0
          w-full md:w-auto
        bg-white backdrop-blur-md md:backdrop-blur-none md:bg-transparent
          shadow-md md:shadow-none
          flex flex-col md:flex-row md:
          items-center
           md:gap-8
           md:h-20
          md:py-0
          z-10
          transition-all duration-300 ease-in-out
          ${isMenuOpen
            ? 'opacity-100 translate-y-0 visible'
            : 'opacity-0 -translate-y-3 invisible md:visible md:opacity-100 md:translate-y-0'
          }
        `}
      >
        {/* Navigation links */}
          <li className='p-3 w-full max-md:hover:bg-blue-100 '>
            <a href="/" onClick={closeMenu}
              className="font-semibold transition hover:text-blue-800">
              Home
            </a>
          </li>

          <li className='p-3 w-full max-md:hover:bg-blue-100'>
            <a href="/books" onClick={closeMenu}
              className="font-semibold transition hover:text-blue-800 hover:bg-none">
              Books
            </a>
          </li>

          <li className='p-3 w-full max-md:hover:bg-blue-100'>
            <a href="/about" onClick={closeMenu}
              className="font-semibold transition hover:text-blue-800">
              About
            </a>
          </li>

          <li className='p-3 w-full max-md:hover:bg-blue-100'>
            <a href="/contact" onClick={closeMenu}
              className="font-semibold transition hover:text-blue-800">
              Contact
            </a>
          </li>
        {/* Actions */}
       
      </ul>
     
           <div className=" nav-content flex  items-center gap-6 md:gap-7">
          <div className="relative cursor-pointer">
            <span className="absolute -top-2 -right-2 w-4 h-4 
              bg-red-600 text-white text-[10px] rounded-full 
              flex items-center justify-center">
              0
            </span>

            <Heart className="text-gray-900 stroke-1" size={22} />
          </div>

          <Button className="text-white px-6 py-5 bg-blue-800 hover:bg-blue-900">
            Connexion
          </Button>
          <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="md:hidden text-gray-900 p-2 cursor-pointer"
        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isMenuOpen}
      >
        {isMenuOpen ? <X size={24} strokeWidth={1.75} /> : <Menu size={24} strokeWidth={1.75} />}
      </button>
        </div>
      
      {/* Mobile menu button - Always outside the menu */}
      
       
    </nav>
  )
}

export default Navbar
