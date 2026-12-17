import React from 'react'
import ServicesSection from '../../sections/services/ServicesSection'
import CategorieSection from '../../sections/categorie/CategorieSection'
import BestBooks from '../../sections/bestbook/BestBooks'
import Information from '../../sections/information/Information'
import BookCollection from '../../sections/bookcollection/BookCollection'
import Testimonial from '../../sections/testimonial/Testimonial'
import Blog from '../../sections/blog/Blog'
import Newsletter from '../../sections/newsletter/Newsletter'

const Home = () => {
  return (
    <div>
      <ServicesSection/>
   <CategorieSection/>
   <BestBooks/>
   <Information/>
   <BookCollection/>
   <Testimonial/>
   <Blog/>
   <Newsletter/>
    </div>
  )
}

export default Home
