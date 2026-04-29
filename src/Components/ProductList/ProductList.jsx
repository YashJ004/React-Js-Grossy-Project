import React from 'react';
import allProducts from '../../data/products';
import discountImage from '../../assets/all-banner.jpg';

/**
 * ProductList Component - Displays a grid of products with search and filtering capabilities
 * Features:
 * - Category-based product filtering
 * - Real-time search functionality
 * - Text highlighting for search matches
 * - Discount section with toggle
 * - Add to cart functionality
 * 
 * @param {string} activeCategory - Currently selected category for filtering
 * @param {Function} addToCart - Function to add products to the shopping cart
 */
const ProductList = ({ activeCategory, addToCart }) => {
    // State to control discount section visibility
    const [showDiscounts, setShowDiscounts] = React.useState(false);
    
    // State to manage search query input
    const [searchQuery, setSearchQuery] = React.useState('');

    /**
     * Filter products based on active category and search query
     * Returns products that match both the selected category and search term
     */
    const filteredProducts = allProducts.filter(product => {
        const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    /**
     * Highlights search text in product names
     * Wraps matching text in a span with yellow background
     * @param {string} text - The full text to search within
     * @param {string} search - The search term to highlight
     * @returns {JSX.Element|string} - Text with highlighted matches or original text
     */
    const highlightSearchText = (text, search) => {
        if (!search) return text;

        // Create regex pattern to match search term (case insensitive)
        const regex = new RegExp(`(${search})`, 'gi');
        const parts = text.split(regex);

        // Map through parts and highlight matches
        return parts.map((part, index) => 
            part.toLowerCase() === search.toLowerCase() 
                ? <span key={index} className="bg-yellow-200 text-black">{part}</span>
                : part
        );
    };

    return (
        <section className="py-20">
                <div className="max-w-[1400px] mx-auto px-6">
                {/* Section Title */}
                <h2 className="text-2xl font-bold mb-6">Product List</h2>
                
                {/* Search Input - Allows users to search products by name */}
                <div className="mb-6">
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full md:w-1/3 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                
                {/* Products Grid - Responsive grid layout for product cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {filteredProducts.length === 0 ? (
                        // No results message when search returns empty
                        <div className="col-span-full text-center py-8">
                            <p className="text-gray-500 text-lg">No products found matching your search.</p>
                        </div>
                    ) : (
                        // Map through filtered products and display each as a card
                        filteredProducts.map(product => (
                            <div key={product.id} className="border rounded-lg overflow-hidden shadow-md">
                                {/* Product Image */}
                                <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                                
                                {/* Product Details */}
                                <div className="p-4">
                                    {/* Product Name with search highlighting */}
                                    <h3 className="text-lg font-semibold">
                                        {highlightSearchText(product.name, searchQuery)}
                                    </h3>
                                    
                                    {/* Pricing Information */}
                                    <p className="text-gray-600">Price: ₹{product.price}</p>
                                    <p className="text-red-600">Discount: ₹{product.discount}</p>
                                    <p className="text-gray-600">Final Price: ₹{product.price - product.discount}</p>
                                    
                                    {/* Add to Cart Button */}
                                    <button 
                                        className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                                        onClick={() => addToCart(product)}
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Discount Section - Promotional banner with toggle functionality */}
                <div className="mt-10 p-6 bg-cover bg-center" style={{ backgroundImage: `url(${discountImage})` }}>
                    <h2 className="text-2xl font-bold text-white">Special Discounts!</h2>
                    <p className="text-white">Get amazing discounts on selected products!</p>
                    
                    {/* Toggle Button for Discount Details */}
                    <button 
                        className="mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
                        onClick={() => setShowDiscounts(!showDiscounts)}
                    >
                        {showDiscounts ? 'Hide Discounts' : 'View Discounts'}
                    </button>
                    
                    {/* Discount Details (shown when toggled) */}
                    {showDiscounts && (
                        <div className="mt-4 text-white">
                            <p>Check out our latest discounts on selected items!</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default ProductList;
