import React from 'react';

/**
 * CartPage - Full dedicated cart page showing all items with quantity controls, prices, totals
 */
const CartPage = ({ cartItems, onUpdateQuantity, onRemoveItem }) => {
  const safeCartItems = cartItems || [];
  
  const totalPrice = safeCartItems.reduce((total, item) => {
    return total + (item.price - item.discount) * item.quantity;
  }, 0);

  const totalItems = safeCartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <section id="cart" className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">Shopping Cart ({totalItems} items)</h1>
        
        {safeCartItems.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-2xl font-semibold text-gray-600 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-8">Add items from Products section</p>
            <a href="#products" className="bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition">Continue Shopping</a>
          </div>
        ) : (
          <>
            {/* Cart Items Table */}
            <div className="bg-white rounded-lg shadow-xl overflow-hidden mb-8">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b">
                    <th className="p-6 text-left font-semibold text-gray-800">Product</th>
                    <th className="p-6 text-left font-semibold text-gray-800">Price</th>
                    <th className="p-6 text-center font-semibold text-gray-800">Quantity</th>
                    <th className="p-6 text-right font-semibold text-gray-800">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {safeCartItems.map(item => {
                    const itemTotal = (item.price - item.discount) * item.quantity;
                    return (
                      <tr key={item.id} className="border-b hover:bg-gray-50">
                        <td className="p-6">
                          <div className="flex items-center gap-4">
                            <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                            <div>
                              <h3 className="font-semibold">{item.name}</h3>
                              <p className="text-sm text-gray-500">₹{item.price - item.discount} each</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-6 font-semibold text-gray-800">₹{item.price - item.discount}</td>
                        <td className="p-6">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                              className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-300 disabled:opacity-50"
                              disabled={item.quantity <= 1}
                            >
                              -
                            </button>
                            <span className="w-12 text-center font-semibold text-lg">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-300"
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td className="p-6 font-semibold text-right text-green-600">₹{itemTotal.toFixed(2)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Totals & Actions */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 bg-white p-8 rounded-lg shadow-xl">
              <div>
                <h3 className="text-2xl font-bold text-gray-800">Total: ₹{totalPrice.toFixed(2)}</h3>
                <p className="text-gray-600">{totalItems} items</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                <a href="#products" className="block px-8 py-3 border border-gray-300 rounded-lg font-semibold text-center hover:bg-gray-50 transition">
                  Continue Shopping
                </a>
                <button className="px-8 py-3 bg-orange-500 text-white rounded-lg font-bold hover:bg-orange-600 transition">
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default CartPage;
