import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer className="bg-black border-t border-gray-700 py-6 mt-10">
            <div className="text-center text-gray-400 max-w-7xl mx-auto px-6">

                <p>&copy; {new Date().getFullYear()} YeahShirts. Todos los derechos reservados.</p>
                <p className="mt-2">
                <Link to="/about" className="text-white underline mr-4">Sobre nosotros</Link>
                
                </p>
                <hr className="border-gray-700 my-4" />
                <p className="text-white italic">
                Este proyecto fue desarrollado por <strong>Russo</strong> Front-End Developer & Designer.
                </p>
            </div>
        </footer>
    );
}

export default Footer;