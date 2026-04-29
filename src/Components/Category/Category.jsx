import React from 'react'
import fruitsVeggies from '../../assets/fruits-and-veggies.png'
import dairyEggs from '../../assets/dairy-and-eggs.png'
import meatSeafood from '../../assets/meat-and-seafood.png'

const Category = () => {
  const categories = [
    {
      id: 1,
      name: "Fruits & Vegetables",
      image: fruitsVeggies,
      count: "150+ items",
      description: "Fresh, organic fruits and vegetables sourced daily from local farms"
    },
    {
      id: 2,
      name: "Dairy & Eggs",
      image: dairyEggs,
      count: "80+ items",
      description: "Farm-fresh dairy products including milk, cheese, yogurt, and free-range eggs"
    },
    {
      id: 3,
      name: "Meat & Seafood",
      image: meatSeafood,
      count: "120+ items",
      description: "Premium quality meats and fresh seafood delivered daily from trusted suppliers"
    }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Shop by Category
          </h1>
          <p className="text-lg text-gray-600">
            Discover fresh products across all categories
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <div
              key={category.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            >
              <div className="p-6">
                <div className="flex justify-center mb-4">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-32 w-32 object-contain"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 text-center mb-2">
                  {category.name}
                </h3>
                <p className="text-gray-600 text-center mb-2">
                  {category.count}
                </p>
                <p className="text-sm text-gray-500 text-center">
                  {category.description}
                </p>
                <button className='mt-4 px-4 py-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors center block mx-auto'>
                  See all</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Category
