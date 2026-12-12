import { categoriesData } from '../../assets/data/data'


const CategorieSection = () => {

  return (
    <div className='px-6 md:px-16 mt-16 md:mt-10' >
      <h1 className='text-2xl md:text-4xl font-semibold text-black text-center'>Book Categories</h1>
      <div className="categorie_cards mt-10 grid md:grid-cols-4 lg:grid-cols-8 grid-cols-2 gap-4">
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
                fetchPriority='high'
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
