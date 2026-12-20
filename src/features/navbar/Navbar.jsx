
import React, { useRef, useState } from 'react'
import logo from '../../assets/images/logo-bookchimp.png'
import { Heart, Menu, X } from 'lucide-react'
import { Button } from '../../components/ui/button'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Link, useLocation } from 'react-router-dom'

gsap.registerPlugin(useGSAP)

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const container = useRef(null)
  useGSAP(() => {
    const tl = gsap.timeline({
      defaults: {
        ease: 'power3.out',
        duration: 1.5,
      },
    })

    tl.from('.logo', {
      y: -50,
      opacity: 0,
    })
    .from('.nav-content li', {
      y: -50,
      opacity: 0,
    }, '<')
    .from ('.actions',{
      y: -50,
      opacity: 0,
    }, '<')
  }, { scope: container })

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <nav
      ref={container}
      className="relative z-50 w-full h-20 px-6 md:px-16
      flex items-center justify-between"
    >
      {/* Logo */}
      <div className="logo w-28 md:w-40 lg:w-46 shrink-0">
        <img src={logo} alt="Bookchimp logo" className="w-full h-auto" />
      </div>

      {/* Navigation */}
      <ul
        className={`
          nav-content
          absolute md:static
          top-20 md:top-auto
          left-0
          w-full md:w-auto
          bg-white backdrop-blur-md md:backdrop-blur-none md:bg-transparent
          shadow-md md:shadow-none
          flex flex-col md:flex-row
          items-center
          md:gap-4
          lg:gap-8
          md:h-20
          md:py-0
          z-10
          transition-all duration-300 ease-in-out
          ${isMenuOpen
            ? 'opacity-100 translate-y-0 visible'
            : 'opacity-0 -translate-y-3 invisible md:opacity-100 md:translate-y-0 md:visible'
          }
        `}
      >
        <li className="p-3 w-full max-md:hover:bg-blue-100">
          <Link to="/" onClick={closeMenu}
            className="font-semibold transition hover:text-blue-800">
            Home
          </Link>
        </li>

        <li className="p-3 w-full max-md:hover:bg-blue-100">
          <Link to="/books" onClick={closeMenu}
            className="font-semibold transition hover:text-blue-800">
            Books
          </Link>
        </li>

        <li className="p-3 w-full max-md:hover:bg-blue-100">
          <Link to="/about-us" onClick={closeMenu}
            className="font-semibold transition hover:text-blue-800">
            About
          </Link>
        </li>

        <li className="p-3 w-full max-md:hover:bg-blue-100">
          <Link to="/contact" onClick={closeMenu}
            className="font-semibold transition hover:text-blue-800">
            Contact
          </Link>
        </li>
      </ul>

      {/* Actions */}
      <div className="actions flex items-center gap-6 md:gap-7">

        <div className="relative cursor-pointer">
          <span className="absolute -top-2 -right-2 w-4 h-4
            bg-red-600 text-white text-[10px] rounded-full
            flex items-center justify-center">
            0
          </span>

          <Heart className="text-gray-900 stroke-1" size={24} strokeWidth={1.75} />
        </div>

        <Button className="text-white px-6 py-5 bg-blue-800 hover:bg-blue-900">
          Connexion
        </Button>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(prev => !prev)}
          className="md:hidden text-gray-900 bg-white/20 backdrop-blur-sm rounded-md p-2 cursor-pointer"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen
            ? <X size={24} strokeWidth={1.75} />
            : <Menu size={24} strokeWidth={1.75} />
          }
        </button>

      </div>
    </nav>
  )
}

export default Navbar
