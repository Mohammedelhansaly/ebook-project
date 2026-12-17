import React from 'react'
import logo from '../../assets/images/logo-bookchimp.png'
import { Link } from 'react-router-dom'
const Footer = () => {
  return (
    <footer className="px-6 md:px-16 relative after:content[''] after:absolute after:w-full md:after:w-full after:bg-[linear-gradient(17deg,rgba(235,149,63,0.81)_13%,rgba(237,221,83,0.44)_37%,rgba(111,153,217,0.7)_100%)] after:h-96 after:h-[600px]   after:left-0 after:bottom-0 after:-z-30 ">
        <div className="flex flex-col md:flex-row items-start justify-between gap-10 py-10 border-b border-gray-500/30 text-gray-500">
            <div>
                <img className="w-34 md:w-32" src={logo} alt="dummyLogoColored" />
                <p className="max-w-[410px] mt-6">BookChimp is your destination for discovering amazing books, exploring new genres, and finding inspiration through reading. Open a book and discover a whole new world.</p>
            </div>
            <div className="flex flex-wrap justify-between w-full md:w-[45%] gap-5">
                <div>
                    <h3 className="font-semibold text-base text-gray-900 md:mb-5 mb-2">Quick Links</h3>
                    <ul className="text-sm space-y-1">
                        <li><Link to="/" className="hover:underline transition">Home</Link></li>
                        <li><Link to="/about" className="hover:underline transition">About Us</Link></li>
                        <li><Link to="/books" className="hover:underline transition">Books</Link></li>
                        <li><Link to="/blog" className="hover:underline transition">Blog</Link></li>
                        <li><Link to="/contact" className="hover:underline transition">Contact Us</Link></li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-semibold text-base text-gray-900 md:mb-5 mb-2">Need Help?</h3>
                    <ul className="text-sm space-y-1">
                        <li><a href="#" className="hover:underline transition">Delivery Information</a></li>
                        <li><a href="#" className="hover:underline transition">Return & Refund Policy</a></li>
                        <li><a href="#" className="hover:underline transition">Payment Methods</a></li>
                        <li><a href="#" className="hover:underline transition">Track your Order</a></li>
                        <li><a href="#" className="hover:underline transition">Contact Us</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-semibold text-base text-gray-900 md:mb-5 mb-2">Follow Us</h3>
                    <ul className="text-sm space-y-1">
                        <li><a href="#" className="hover:underline transition">Instagram</a></li>
                        <li><a href="#" className="hover:underline transition">Twitter</a></li>
                        <li><a href="#" className="hover:underline transition">Facebook</a></li>
                        <li><a href="#" className="hover:underline transition">YouTube</a></li>
                    </ul>
                </div>
            </div>
        </div>
        <p className="py-4 text-center text-sm md:text-base text-gray-500/80">
            Copyright 2025 © PrebuiltUI All Right Reserved.
        </p>
    </footer>
  )
}

export default Footer
