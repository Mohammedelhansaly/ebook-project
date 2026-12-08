import { Button } from '../../components/ui/button'
import React from 'react'

const Information = () => {
  return (
    <div className="my-12 px-10 md:px-16 flex relative after:content[''] after:absolute after:w-full md:after:w-2/3 after:bg-[linear-gradient(17deg,rgba(235,149,63,0.81)_13%,rgba(237,221,83,0.44)_37%,rgba(111,153,217,0.7)_100%)] after:h-[450px] md:after:h-[100vh] after:rounded-e-xl after:left-0 after:top-0 after:-z-10">
      <div className='left mt-10 flex flex-col md:block justify-center items-center'>
        <h6 className='text-center md:text-start font-semibold text-gray-200'>INFORMATION</h6>
        <h1 className='text-center md:text-start mt-6 md:mt-10 text-2xl/10  md:text-7xl/20 font-semibold w-2/3 md:w-2/4'>Try our new feature Audiobook here for <span className="text-orange-500">Free! </span></h1>
        <p className='mt-5 md:text-start text-gray-500 w-full text-sm md:text-base text-center md:w-1/2' >A lectus ac pulvinar tincidunt accumsan. Ullamcorper dolor at lectus ac, sed facilisis hac. Molestie aliquam ut blandit nibh vulputate lectus in sit. Egestas in dolor dui purus tincidunt eget cras nisl est aliquam ut blandit nibh vulputate lectus ullamcorper.</p>
        <Button className=" mt-5 text-white px-6 py-5 bg-blue-800 hover:bg-blue-900">
            View All
        </Button>
      </div>
      <div className='right'>
        <div className="card">

        </div>
      </div>
    </div>
  )
}

export default Information
