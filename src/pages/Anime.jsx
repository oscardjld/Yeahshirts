import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

function Anime() {
    return (
        <section className="bg-black text-white py-10 px-6 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Franelas Anime</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {products.anime.map((product) => (
            <ProductCard key={product.id} product={product} />
            ))}
        </div>
        </section>
    );
}

export default Anime;