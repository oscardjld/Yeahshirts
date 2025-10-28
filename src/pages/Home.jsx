import { useContext, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import Testimonials from '../components/Testimonials';
import '../assets/styles.css';
import Rockfront from '../assets/Rockfront.png';
import Tvfront from '../assets/Tvfront.png';
import Animefront from '../assets/Animefront.png';
import Gamerfront from '../assets/Gamerfront.png';
import products from '../data/products';
import Logo2 from '../assets/Logo yeah.png';
import Contactanos from '../components/Contactanos';
import { toast } from 'react-toastify';
import FuzzyText from '../components/FuzzyText';
import LightRays from '../components/LightRays'; 
import ElectricBorder from '../components/ElectricBorder';



function Home() {
    const [enableHover, setEnableHover] = useState(true);
    const hoverIntensity = 0.5;

    const { addToCart, cartItems } = useContext(CartContext);

    const categorias = [
        { nombre: 'Anime', imagen: Animefront, ruta: '/anime' },
        { nombre: 'Rock', imagen: Rockfront, ruta: '/rock' },
        { nombre: 'TV', imagen: Tvfront, ruta: '/tv' },
        { nombre: 'Gamer', imagen: Gamerfront, ruta: '/gamer' },
    ];

    const scrollToCategorias = () => {
        const section = document.getElementById('categorias');
        if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const handleAddToCart = (product) => {
        if (!product || !product.id || !product.title) {
        console.warn('Producto inválido:', product);
        return;
        }

        const alreadyInCart = cartItems.some(item => item.id === product.id);

        if (!alreadyInCart) {
        addToCart({ ...product, cantidad: 1 });

        toast.success(`🛒 "${product.title}" agregado al carrito`, {
            position: 'bottom-right',
            autoClose: 2000,
        });
        } else {
        toast.info(`⚠️ "${product.title}" ya está en el carrito`, {
            position: 'bottom-right',
            autoClose: 2000,
        });
        }
    };

    return (
        <div className="bg-black text-white">
        {/* Hero */}
        
        <section className="relative w-full h-[600px] overflow-hidden">
                {/* Fondo animado */}
                <LightRays
                    raysOrigin="top-center"
                    raysColor="fb0e75"
                    raysSpeed={1.5}
                    lightSpread={0.8}
                    rayLength={1.2}
                    followMouse={true}
                    mouseInfluence={0.1}
                    noiseAmount={0.1}
                    distortion={0.05}
                    className="absolute inset-0 w-full h-full z-0"
                />

                {/* Contenido centrado */}
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4 max-w-7xl mx-auto overflow-hidden">
                    <motion.img
                    src={Logo2}
                    alt="YeahShirts Logo"
                    className="mb-4 max-h-52 w-auto object-contain"
                    />
                    <FuzzyText
                    baseIntensity={0.2}
                    hoverIntensity={hoverIntensity}
                    enableHover={enableHover}
                    fontSize="clamp(2.5rem, 8vw, 4rem)"
                    fontWeight={900}
                    fontFamily="'Orbitron', sans-serif"
                    color="#fff"
                    >
                    YeahShirts
                    </FuzzyText>
                    <p className="text-white mt-4 text-lg">Camisetas con actitud. Diseño único, estilo auténtico.</p>
                    <button
                    onClick={scrollToCategorias}
                    className="mt-6 bg-pink-600 text-white px-6 py-2 rounded hover:bg-pink-700 transition"
                    >
                    Explora la colección
                    </button>
                </div>
            </section>
        {/*categorias destacadas*/}
        <section id="categorias" className="py-10 px-6 max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">Categorías destacadas</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {categorias.map((cat, i) => (
                <motion.div
                    key={cat.nombre}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.2 }}
                >
                    <ElectricBorder glowColor="#fb0e75" borderRadius={12} thickness={2}>
                        <Link to={cat.ruta}>
                            <div className="bg-transparent rounded overflow-hidden shadow-md hover:shadow-lg transition">
                            <img
                                src={cat.imagen}
                                alt={cat.nombre}
                                className="w-full h-40 object-contain bg-transparent"
                            />
                            <div className="p-4 text-center">
                                <h5 className="font-semibold">{cat.nombre}</h5>
                            </div>
                            </div>
                        </Link>
                    </ElectricBorder>
                </motion.div>
                ))}
            </div>
        </section>

        {/* Productos populares */}
        <section className="py-10 px-6 max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">Lo más popular</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.values(products).flat().filter(p => p.popular).map((prod, i) => {
                const isAdded = cartItems.some(item => item.id === prod.id);
                return (
                <motion.div
                    key={prod.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.2 }}
                    className="bg-black/80 backdrop-blur-md rounded shadow-md overflow-hidden flex flex-col border-2 border-white"
                >
                    <img
                    src={prod.image}
                    alt={prod.title}
                    className="w-full h-72 object-cover"
                    />
                    <div className="p-4 flex flex-col justify-between grow">
                    <h5 className="text-lg font-semibold">{prod.title}</h5>
                    <p className="text-pink-600">${prod.price}</p>
                    <button
                        className={`mt-4 py-2 px-4 rounded ${isAdded ? 'bg-green-600' : 'bg-pink-600'} text-white transition`}
                        onClick={() => handleAddToCart(prod)}
                        disabled={isAdded}
                    >
                        {isAdded ? 'Agregado ✅' : 'Comprar ahora'}
                    </button>
                    </div>
                </motion.div>
                );
            })}
            </div>
        </section>

        {/* Frase de Yeah */}
        <section className="py-10 px-6 text-center max-w-7xl mx-auto">
            <motion.h3
            className="text-white text-xl italic font-semibold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            >
            “Hacemos realidad tus sueños en T-Shirt's.”
            </motion.h3>
        </section>

        <Testimonials />
        <Contactanos />
        </div>
    );
}

export default Home;