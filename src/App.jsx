import React, { useState } from 'react';
import Home from './Components/Home/Home';
import Product from './Components/Product/Product';
import Values from './Components/Values/Values';
import Footer from './Components/Footer/Footer';
import CartModal from './Components/Cart/CartModal';
import CartPage from './Components/Cart/CartPage';
import AboutUs from './Components/AboutUs/AboutUs';
import ContactUs from './Components/ContactUs/ContactUs';

/**
 * Main App Component - Root component of the Grossy grocery store application
 * Features:
 * - Centralized state management for shopping cart
 * - Cart modal functionality
 * - Component composition and routing
 */
const App = () => {
  // Centralized cart state management - stores all items in the shopping cart
  const [cartItems, setCartItems] = useState([]);
  
  // State to control the visibility of the cart modal
  const [isCartOpen, setIsCartOpen] = useState(false);

  /**
   * Add to cart function - Adds a product to the cart or increments quantity if already exists
   * @param {Object极速飞艇开奖结果查询官网-极速飞艇开奖结果查询官网网址-极速飞艇开奖结果查询官网下载-极速飞艇开奖结果查询官网app} product - The product object to add to cart
   */
  const addToCart = (product) => {
    setCartItems(prevItems => {
      // Check if product already exists in cart
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        // If exists, increase quantity by 1
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      // If new item, add with initial quantity of 1
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  /**
   * Update item quantity function - Changes the quantity of a specific cart item
   * @param {string} productId - ID of the product to update
   * @param {number} newQuantity - New quantity value
   */
  const updateQuantity = (productId, newQuantity) => {
    // If quantity becomes 0 or less, remove the item instead
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    // Update the quantity for the specific product
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  /**
   * Remove item from cart function - Completely removes an item from the cart
   * @param {string} productId - ID of the product to remove
   */
  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  /**
   * Open cart modal function - Makes the cart modal visible
   */
  const openCart = () => setIsCartOpen(true);
  
  /**
   * Close cart modal function - Hides the cart modal
   */
  const closeCart = () => setIsCartOpen(false);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1 pt-20">
        {/* Home component with hero section and introduction */}
        <Home id="home" onCartClick={openCart} />
        
        {/* Product component with category tabs and product listing */}
        <Product id="products" cartItems={cartItems} addToCart={addToCart} />
        
        {/* Values component showcasing store values and benefits */}
        <Values />
        
        {/* About Us Section */}
        <AboutUs id="about" />
        
        {/* Contact Us Section */}
        <ContactUs id="contact" />
        
        {/* Full Cart Page */}
        <CartPage cartItems={cartItems} onUpdateQuantity={updateQuantity} onRemoveItem={removeFromCart} />
      </main>
      
      {/* Footer - Now positioned at absolute bottom */}
      <Footer />
      
      {/* Cart Modal - Overlay component for shopping cart management */}
      <CartModal
        cartItems={cartItems}
        isOpen={isCartOpen}
        onClose={closeCart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
      />
    </div>
  );
}

export default App;
