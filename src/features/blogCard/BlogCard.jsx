import React from 'react'

const BlogCard = ({blog}) => {
  return (
    <div className='flex flex-col bg-white overflow-hidden rounded-xl shadow-md min-h-64 '>
      <img src={blog.image} alt="" />
      <div className='p-6'>
        <h3 className='text-xl font-semibold text-black'>{blog.title}</h3>
        <p className='text-gray-500 mt-6'>{blog.date}</p>
      </div>
    </div>
  )
}

export default BlogCard
