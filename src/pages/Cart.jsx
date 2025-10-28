import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import CartFooter from '../components/CartFooter';

function Cart() {
    const { cartItems, removeFromCart, isCartOpen, closeCart } = useContext(CartContext);
    const total = cartItems.reduce((acc, item) => acc + item.price * item.cantidad, 0);

    if (!isCartOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-end pointer-events-none">
        
        <div
            className="absolute inset-0 bg-black bg-opacity-80 lg:hidden pt-16 pointer-events-auto"
            onClick={closeCart}
        ></div>

        {/* Panel del carrito */}
        <div className="w-full max-w-md h-screen bg-black/80 backdrop-blur-md text-white flex flex-col relative z-10 pointer-events-auto">
            {/* Header */}
            <div className="p-4 border-b border-gray-700 flex justify-between items-center shrink-0">
            <h2 className="text-xl font-bold">Tu carrito</h2>
            <button className="text-white hover:text-red-500" onClick={closeCart}>✕</button>
            </div>

            {/* Scrollable items */}
            <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4">
            {cartItems.length === 0 ? (
                <p className="text-gray-400">No hay productos en el carrito.</p>
            ) : (
                cartItems.map((item) => (
                <div key={item.id} className="bg-gray-600 p-4 rounded flex justify-between items-center">
                    <div>
                    <h5 className="font-semibold">{item.title}</h5>
                    <p className="text-sm text-gray-300">${item.price} × {item.cantidad}</p>
                    </div>
                    <button
                    className="text-red-400 hover:text-red-600"
                    onClick={() => removeFromCart(item.id)}
                    >
                    Eliminar
                    </button>
                </div>
                ))
            )}
            </div>

            {/* Footer fijo */}
            {cartItems.length > 0 && (
            <div className="border-t border-gray-700 p-4 shrink-0">
                <CartFooter total={total} />
            </div>
            )}
        </div>
        </div>
    );
}

export default Cart;