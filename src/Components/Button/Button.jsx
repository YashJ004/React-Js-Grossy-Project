import React from 'react'

const Button = (props) => {
  return (
   <button className='bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-full text-lg hover:scale-105 hover:to-orange-500 transition-all duration-300'>
   {props.content}
    </button>
  )
}

export default Button