import './App.css'
import Footer from './features/footer/Footer'
import Navbar from './features/navbar/Navbar'
import BestBooks from './sections/bestbook/BestBooks'
import CategorieSection from './sections/categorie/CategorieSection'
import HeroSection from './sections/hero/HeroSection'
import Information from './sections/information/Information'
import ServicesSection from './sections/services/ServicesSection'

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
    <Footer/>

   </>
  )
}

export default App
