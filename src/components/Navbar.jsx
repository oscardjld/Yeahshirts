import { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaShoppingCart } from 'react-icons/fa';
import { CartContext } from '../context/CartContext';
import Logo from '../assets/Logo.png';

function Navbar() {
    const { cartItems, toggleCart } = useContext(CartContext);
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    useEffect(() => {
        const handleScroll = () => {
        setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
        className={`fixed top-0 left-0 w-full z-60 shadow-md transition duration-300 ${
            scrolled ? 'bg-black/40 backdrop-blur-sm' : 'bg-black'
        }`}
        >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2" onClick={closeMenu}>
            <img src={Logo} alt="YeahShirts Logo" className="h-12" />
            <span className="font-bold text-xl"></span>
            </Link>

            {/*Categorías*/}
            <div className="hidden lg:flex flex-1 justify-center items-center gap-6 text-lg">
            <Link to="/anime" onClick={closeMenu} className="hover:text-pink-600 text-lg">Anime</Link>
            <Link to="/rock" onClick={closeMenu} className="hover:text-pink-600 text-lg">Rock</Link>
            <Link to="/tv" onClick={closeMenu} className="hover:text-pink-600 text-lg">TV</Link>
            <Link to="/gamer" onClick={closeMenu} className="hover:text-pink-600 text-lg">Gamer</Link>
            </div>

            {/* Iconos */}
            <div className="flex items-center gap-4">
            {/* Hamburguesa */}
            <button
                className="lg:hidden text-white focus:outline-none"
                onClick={toggleMenu}
            >
                <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                />
                </svg>
            </button>

            {/* Login */}
            <Link to="/login" onClick={closeMenu}>
                <FaUser />
            </Link>

            {/* Carrito */}
            <button
                onClick={() => {
                closeMenu();
                toggleCart();
                }}
                className="relative flex items-center gap-2 hover:text-pink-500"
            >
                <FaShoppingCart />
                <span>{cartItems.length} T-Shirts</span>
                {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-3 bg-pink-600 text-white text-xs px-2 py-0.5 rounded-full">
                    {cartItems.length}
                </span>
                )}
            </button>
            </div>
        </div>

        {/* MENÚ MOBILE */}
        <div
            className={`flex-col lg:hidden items-center gap-6 ${
            isOpen ? 'flex' : 'hidden'
            } absolute top-full left-0 w-full bg-black/90 backdrop-blur-md px-6 py-4 transition duration-300`}
        >
            <Link to="/anime" onClick={closeMenu} className="hover:text-pink-600 text-lg">Anime</Link>
            <Link to="/rock" onClick={closeMenu} className="hover:text-pink-600 text-lg">Rock</Link>
            <Link to="/tv" onClick={closeMenu} className="hover:text-pink-600 text-lg">TV</Link>
            <Link to="/gamer" onClick={closeMenu} className="hover:text-pink-600 text-lg">Gamer</Link>
        </div>
        </nav>
    );
}

export default Navbar;