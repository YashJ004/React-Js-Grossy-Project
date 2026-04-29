import React from 'react'
import Heding from '../Heading/Heding'
import { FaHeart, FaLeaf, FaSeedling, FaShield } from "react-icons/fa6";
import basketFullVegetables from '../../assets/basket-full-vegetables.png';

const Values = () => {
    // Moved values array inside component for better scope management
    const values = [
        {
            id: 1,
            title: "Quality",
            pera: "We ensure the highest quality standards in all our products.",
            icon: <FaHeart className="text-green-600 text-2xl" />
        },
        {
            id: 2,
            title: "Sustainability",
            pera: "We are committed to sustainable practices that protect the environment.",
            icon: <FaLeaf className="text-green-600 text-2xl" />
        },
        {
            id: 3,
            title: "Customer Satisfaction",
            pera: "Our customers are at the heart of everything we do.",
            icon: <FaShield className="text-green-600 text-2xl" />
        },
        {
            id: 4,
            title: "Innovation",
            pera: "We embrace innovation to continuously improve our products and services.",
            icon: <FaSeedling className="text-green-600 text-2xl" />
        },
    ]

    return (
        // Added background color for better visual separation
        <section className="bg-gray-50">
            <div className='max-w-[1400px] mx-auto px-6 py-20'>
                <Heding hightlight="Our" heading="Values" />
                
                {/* Enhanced layout - responsive flex container for values and image */}
                <div className='flex flex-col lg:flex-row items-center gap-12 mt-12'>
                    
                    {/* Values display section - takes half width on desktop */}
                    <div className='w-full lg:w-1/2 ml-auto'>
                        {/* Grid layout for value cards - 2 columns on larger screens */}
                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                            {/* Content container right-aligned using ml-auto */}
                            {values.map((value) => (
                                // Individual value card with hover effects
                                <div 
                                    key={value.id} 
                                    className='bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 hover:bg-orange-50 shadow-orange-100'
                                >
                                    {/* Icon and title container */}
                                    <div className='flex items-center mb-3'>
                                        <div className='p-3 bg-green-100 rounded-full mr-4'>
                                            {value.icon}
                                        </div>
                                        <h3 className='text-xl font-semibold text-gray-800'>
                                            {value.title}
                                        </h3>
                                    </div>
                                    {/* Description text with improved styling */}
                                    <p className='text-gray-600 text-sm leading-relaxed'>
                                        {value.pera}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    {/* Image section - takes half width on desktop */}
                    <div className='w-full lg:w-1/2 flex justify-center'>
                        <img 
                            src={basketFullVegetables} 
                            alt="Fresh vegetables in basket" 
                            className='w-fit h-auto rounded-lg shadow-lg transition-transform duration-300 hover:scale-105 shadow-orange-200'
                            // Image is centered within its container
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Values
