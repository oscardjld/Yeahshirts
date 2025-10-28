import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Anime from './pages/Anime';
import Rock from './pages/Rock';
import TV from './pages/TV';
import Gamer from './pages/Gamer';
import Login from './pages/Login';
import About from './pages/About';
import Footer from './components/Footer';
import Cart from './pages/Cart'; 
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';


function App() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white relative">
      <Navbar />

      <main className="flex-1 pt-16 px-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/anime" element={<Anime />} />
          <Route path="/rock" element={<Rock />} />
          <Route path="/tv" element={<TV />} />
          <Route path="/gamer" element={<Gamer />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
        </Routes>
        <Link
            to="https://wa.me/584126504389" 
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition duration-300"
          >
            <FaWhatsapp className="text-2xl" />
          </Link>
      </main>

      <Footer />
      <Cart />
      <ToastContainer position="bottom-right" autoClose={2000} />
    </div>
  );
}

export default App;
