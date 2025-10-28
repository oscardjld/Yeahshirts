

const Contactanos = () => {
    return (
        <section className="bg-black py-10 px-6">
            <div className="max-w-xl mx-auto text-center">
                <h2 className="mb-6 text-white text-2xl font-bold">Contáctanos</h2>
                <form className="space-y-6">
                <div className="text-left">
                    <label htmlFor="nombre" className="block text-white mb-1">Nombre</label>
                    <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    className="w-full bg-black text-white border border-gray-700 px-4 py-2 rounded"
                    placeholder="Tu nombre"
                    required
                    />
                </div>
                <div className="text-left">
                    <label htmlFor="correo" className="block text-white mb-1">Correo electrónico</label>
                    <input
                    type="email"
                    id="correo"
                    name="correo"
                    className="w-full bg-black text-white border border-gray-700 px-4 py-2 rounded"
                    placeholder="tucorreo@email.com"
                    required
                    />
                </div>
                <button type="submit" className="w-full bg-pink-600 text-white py-2 rounded hover:bg-pink-700 transition">Enviar</button>
                </form>
            </div>
        </section>
    );
};

export default Contactanos;
