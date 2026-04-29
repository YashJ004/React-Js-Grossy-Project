import React from 'react';
import { HiShoppingBag, HiX } from "react-icons/hi";

/**
 * CartModal Component - Displays a sidebar modal for shopping cart management
 * Features:
 * - Shows cart items with images, quantities, and prices
 * - Allows quantity adjustment and item removal
 * - Calculates total price with discounts applied
 * - Responsive design for mobile and desktop
 * 
 * @param {Array} cartItems - Array of items currently in the shopping cart
 * @param {boolean} isOpen - Boolean indicating whether the modal should be visible
 * @param {Function} onClose - Callback function to close the modal
 * @param {Function} onUpdateQuantity - Function to update the quantity of a specific item
 * @param {Function} onRemoveItem - Function to completely remove an item from the cart
 */
const CartModal = ({ cartItems, isOpen, onClose, onUpdateQuantity, onRemoveItem }) => {
    // Safety check: ensure cartItems is always an array to prevent runtime errors
    const safeCartItems = cartItems || [];
    
    // Calculate total price after applying discounts for each item
    // Formula: (price - discount) * quantity for each item, summed together
    const totalPrice = safeCartItems.reduce((total, item) => {
        return total + (item.price - item.discount) * item.quantity;
    }, 0);

    // Calculate total number of items in cart (sum of all quantities)
    const totalItems = safeCartItems.reduce((total, item) => total + item.quantity, 0);

    // Don't render anything if modal is not open - improves performance
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop - Semi-transparent overlay that closes modal when clicked */}
            <div 
                className="absolute inset-0 bg-black bg-opacity-50 transition-opacity"
                onClick={onClose}
            />
            
            {/* Cart Sidebar - Slides in from the right side of the screen */}
            <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl transform transition-transform duration-300 ease-in-out">
                {/* Header section with cart title and close button */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <div className="flex items-center gap-3">
                        <HiShoppingBag className="text-2xl text-orange-500" />
                        <h2 className="text-xl font-bold">Your Cart ({totalItems})</h2>
                    </div>
                    {/* Close button with hover effect */}
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        aria-label="Close shopping cart"
                    >
                        <HiX className="text-xl" />
                    </button>
                </div>

                {/* Cart Items section - Scrollable area for cart contents */}
                <div className="flex-1 overflow-y-auto p-6">
                    {safeCartItems.length === 0 ? (
                        // Empty cart state - shows when no items are in cart
                        <div className="text-center py-12">
                            <HiShoppingBag className="text-4xl text-gray-300 mx-auto mb-4" />
                            <p className="text-gray-500 text-lg">Your cart is empty</p>
                            <p className="text-gray-400">Start shopping to add items!</p>
                        </div>
                    ) : (
                        // Cart items list - displays all items in the cart
                        <div className="space-y-4">
                            {safeCartItems.map(item => (
                                <div key={item.id} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
                                    {/* Product image thumbnail */}
                                    <img 
                                        src={item.image} 
                                        alt={item.name}
                                        className="w-16 h-16 object-cover rounded"
                                    />
                                    <div className="flex-1">
                                        {/* Product name */}
                                        <h3 className="font-semibold text-sm">{item.name}</h3>
                                        {/* Price per item after discount */}
                                        <p className="text-gray-600 text-sm">₹{item.price - item.discount} each</p>
                                        {/* Quantity controls - allows user to adjust quantity */}
                                        <div className="flex items-center gap-2 mt-2">
                                            <button
                                                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                                className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center hover:bg-gray-300"
                                                disabled={item.quantity <= 1}
                                                aria-label="Decrease quantity"
                                            >
                                                -
                                            </button>
                                            <span className="w-8 text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                                className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center hover:bg-gray-300"
                                                aria-label="Increase quantity"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        {/* Total price for this item (price * quantity) */}
                                        <p className="font-semibold">₹{(item.price - item.discount) * item.quantity}</p>
                                        {/* Remove item button - completely removes from cart */}
                                        <button
                                            onClick={() => onRemoveItem(item.id)}
                                            className="text-red-500 hover:text-red-700 text-sm mt-1"
                                            aria-label="Remove item from cart"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer section - Total price and action buttons */}
                {safeCartItems.length > 0 && (
                    <div className="border极速飞艇开奖结果查询官网-极速飞艇开奖结果查询官网网址-极速飞艇开奖结果查询官网下载-极速飞艇开奖结果查询官网app-t border-gray-200 p-6">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-lg font-semibold">Total:</span>
                            <span className="text-xl font-bold text-orange-500">₹{totalPrice}</span>
                        </div>
                        {/* Checkout button - primary action */}
                        <button className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
                            Proceed to Checkout
                        </button>
                        {/* Continue shopping button - secondary action */}
                        <button
                            onClick={onClose}
                            className="w-full mt-3 border border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                        >
                            Continue Shopping
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartModal;
