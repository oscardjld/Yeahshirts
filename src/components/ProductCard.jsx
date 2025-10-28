import { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';

function ProductCard({ product }) {
    const { addToCart, cartItems } = useContext(CartContext);
    const [isAdded, setIsAdded] = useState(false);

    if (!product) return null; // protección contra errores

    const handleAddToCart = () => {
        if (!product.id || !product.title) {
        console.warn('Producto inválido:', product);
        return;
        }

        addToCart({ ...product, cantidad: 1 });
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 10000);
    };

    const isInCart = cartItems?.some(item => item.id === product.id);

    return (
        <div className="bg-black text-white rounded overflow-hidden shadow-md h-full flex flex-col">
        <div className="aspect-3/4 bg-black">
            <img
            src={product.image}
            className="w-full h-full object-cover"
            alt={product.title || 'Producto'}
            />
        </div>
        <div className="p-4 flex flex-col justify-between grow">
            <h5 className="text-lg font-semibold">{product.title}</h5>
            <p className="text-pink-400">${product.price}</p>
            <button
            className={`mt-4 py-2 px-4 rounded ${isInCart || isAdded ? 'bg-green-600' : 'bg-pink-600'} text-white transition`}
            onClick={handleAddToCart}
            disabled={isInCart || isAdded}
            >
            {isInCart || isAdded ? 'Agregado ✅' : 'Comprar ahora'}
            </button>
        </div>
        </div>
    );
}

export default ProductCard;