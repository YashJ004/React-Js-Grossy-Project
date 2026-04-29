import React from 'react'

const Heding = (props) => {
  return (
    <div className='w-fit  mx-auto '>
    <h1 className='md:text-3xl font-bold '>
      
      
    </h1>
    <div className='w-25 h-1 text-orange-500  mt-2 mb-4'>
        <h1 className='text-3xl font-bold text-center text-orange-500'>
            {props.hightlight} <span className='text-zinc-800'>{props.heading}</span>       
        </h1>
    

    </div>
    </div>
  )
}

export default Heding