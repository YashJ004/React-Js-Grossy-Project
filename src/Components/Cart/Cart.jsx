import React from 'react'; // Importing React

/**
 * Cart Component - Displays the shopping cart with selected products and their quantities
 * Features:
 * - Lists all items in the cart with their quantities and prices
 * - Calculates and displays the total price
 * 
 * @param {Array} cartItems - Array of items currently in the shopping cart
 */
const Cart = ({ cartItems }) => {
    // Safety check: ensure cartItems is always an array to prevent runtime errors
    const safeCartItems = cartItems || [];
    
    // Calculate total price after applying discounts for each item
    // Formula: (price - discount) * quantity for each item, summed together
    const totalPrice = safeCartItems.reduce((total, item) => {
        return total + (item.price - item.discount) * item.quantity; // Apply discount
    }, 0);

    return (
        <div className="cart">
            <h2 className="text-2xl font-bold">Shopping Cart</h2>
            <div>
                {safeCartItems.map(item => (
                    <div key={item.id} className="flex justify-between">
                        {/* Display product name and quantity */}
                        <span>{item.name} (x{item.quantity})</span>
                        {/* Display total price for this item */}
                        <span>₹{(item.price - item.discount) * item.quantity}</span>
                    </div>
                ))}
            </div>
            {/* Display total price for all items in the cart */}
            <h3 className="text-xl">Total: ₹{totalPrice}</h3>
        </div>
    );
};

export default Cart;
