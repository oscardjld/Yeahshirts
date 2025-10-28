function CartFooter({ total }) {
    return (
        <div className="bg-black p-4 border-t border-gray-700">
        <div className="flex justify-between items-center">
            <h4 className="mb-0 text-white">Total: ${total.toFixed(2)}</h4>
            <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">Finalizar compra</button>
        </div>
        </div>
    );
}
export default CartFooter;