import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

function Rock() {
    return (
        <div className="bg-black text-white py-10 px-6 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Franelas Rock</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.rock.map((product) => (
            <ProductCard key={product.id} product={product} />
            ))}
        </div>
        </div>
    );
}

export default Rock;