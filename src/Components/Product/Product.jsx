import React, { useState } from 'react';
import Heading from '../Heading/Heding';
import ProductList from '../ProductList/ProductList';
import Cart from '../Cart/Cart';

/**
 * Product Component - Main product section with category tabs and product listing
 * Features:
 * - Category-based product filtering tabs
 * - Product grid display
 * - Shopping cart integration
 * 
 * @param {Function} addToCart - Function to add products to the shopping cart
 * @param {Array} cartItems - Array of items currently in the shopping cart
 */
const Product = ({ id, addToCart, cartItems }) => {
    // Product categories for tabs - includes all categories from products data
    // Note: 'All' category shows products from all categories
    const products = ['All', 'Fruits', 'Vegetables', 'Dairy', 'Meat', 'Seafood'];
    
    // State to track active tab with 'All' as default selection
    const [activeTab, setActiveTab] = useState('All'); 

    return (
        <section id={id}>
            <div className='max-w-[1400px] mx-auto px-6 py-20 mb-10 mt-10'>
                {/* Section Heading Component */}
                <Heading highlight="Our" heading="Products" />
                
                {/* Category Tabs - Horizontal navigation for product categories */}
                <div className='flex gap-6 justify-center mt-16 mb-12 flex-wrap'>
                    {products.map(product => {
                        return (
                            <button 
                                key={product} 
                                className={`px-6 py-3 border border-gray-300 rounded-full transition-colors duration-300 mx-2 my-2 ${
                                    activeTab === product 
                                        ? 'bg-orange-500 text-white shadow-md' // Active tab styling
                                        : 'text-gray-700 hover:bg-green-600 hover:text-white hover:shadow-md' // Inactive tab styling
                                }`}
                                onClick={() => setActiveTab(product)} // Update active tab on click
                                aria-label={`View ${product} products`}
                            >
                                {product}
                            </button>
                        );
                    })}
                </div>
                
                {/* ProductList Component - Displays products filtered by active category */}
                <ProductList activeCategory={activeTab} addToCart={addToCart} /> 
              
            </div>
            
            {/* Cart Component - Displays current shopping cart items */}
            <Cart cartItems={cartItems} />
        </section>
    );
};

export default Product;
