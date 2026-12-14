import './App.css'
import Footer from './features/footer/Footer'
import Navbar from './features/navbar/Navbar'
import BestBooks from './sections/bestbook/BestBooks'
import Blog from './sections/blog/Blog'
import BookCollection from './sections/bookcollection/BookCollection'
import CategorieSection from './sections/categorie/CategorieSection'
import HeroSection from './sections/hero/HeroSection'
import Information from './sections/information/Information'
import Newsletter from './sections/newsletter/Newsletter'
import ServicesSection from './sections/services/ServicesSection'
import Testimonial from './sections/testimonial/Testimonial'

function App() {

  return (
   <>
   <div className='relative w-full h-screen z-20'>
    <Navbar/>
    <HeroSection/>
   </div>
   <ServicesSection/>
   <CategorieSection/>
   <BestBooks/>
   <Information/>
   <BookCollection/>
   <Testimonial/>
   <Blog/>
   <Newsletter/>
    <Footer/>

   </>
  )
}

export default App
