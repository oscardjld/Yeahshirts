import { motion } from 'framer-motion';

function About() {
    return (
        <div className="bg-black text-white py-10 px-6">
        <motion.h2
            className="text-3xl font-bold mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
        >
            Sobre YeahShirts
        </motion.h2>

        <motion.p
            className="text-gray-400 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
        >
            <strong>YeahShirts</strong> es un proyecto real de e-commerce creado con React, Vite y Tailwind, que combina diseño visual impactante, estructura modular y experiencia de usuario cuidadosamente pensada. Cada componente está construido con precisión, animaciones fluidas y una narrativa visual que conecta con el usuario.


        </motion.p>

        <motion.p
            className="mt-6 text-gray-400 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
        >
            Este proyecto fue desarrollado por <strong>Russo</strong>, Front-End Developer especializado en interfaces animadas y diseño emocional. YeahShirts no solo demuestra su dominio técnico, sino también su capacidad para transformar ideas en experiencias memorables. Es una muestra viva de su enfoque profesional: modularidad, control visual total y evolución constante.
        </motion.p>
        </div>
    );
}

export default About;