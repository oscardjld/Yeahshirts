import Slider from 'react-slick';
import { motion } from 'framer-motion';

    const testimonials = [
    {
        name: 'Ana Gonzalez.',
        text: 'Las camisetas son increíbles. La calidad y el diseño me encantaron.',
    },
    {
        name: 'Jesus Marin.',
        text: 'YeahShirts tiene estilo. Me preguntan todo el tiempo dónde las compré.',
    },
    {
        name: 'Luisa Fernandez.',
        text: 'Me llegó rápido y el empaque estaba brutal. ¡Repetiré seguro!',
    },
    {
        name: 'Daniel Ferrer.',
        text: 'Que bueno que tienen tallas grandes!',
    },
    {
        name: 'Jairo Ramirez.',
        text: 'Personalizan y todo, increible experiencia con Yeah!',
    },
    ];

    function Testimonials() {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        autoplay: true,
        autoplaySpeed: 4000,
        slidesToShow: 1,
        slidesToScroll: 1,
    };

    return (
        <section className="bg-pink-600 text-white py-10">
            <div className="container mx-auto px-4">
                <motion.h2 className="text-center mb-6 text-2xl font-bold">Lo que dicen nuestros clientes</motion.h2>
                <Slider {...settings}>
                {testimonials.map((t, i) => (
                    <div key={i}>
                    <motion.div className="text-center px-4">
                        <p className="italic text-lg">“{t.text}”</p>
                        <h5 className="mt-3 font-bold">{t.name}</h5>
                    </motion.div>
                    </div>
                ))}
                </Slider>
            </div>
        </section>
    );
}

export default Testimonials;