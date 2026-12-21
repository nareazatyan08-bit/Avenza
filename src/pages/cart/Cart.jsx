import ProductCard from "../../components/productCard/ProductCard";
import { Link } from 'react-router-dom';
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

function Cart() {
    const { cartCount, cart } = useContext(CartContext);

    if (cartCount === 0) {
        return (
            <section className="mx-auto w-full max-w-4xl px-4 sm:px-6 py-10 sm:py-16 text-center">

                <h1 className="text-2xl sm:text-3xl text-[#4C2304] font-bold">
                    Your Cart is Empty
                </h1>

                <p className="mt-3 text-sm sm:text-base text-gray-500">
                    You haven't added any products yet.
                </p>

                <Link
                    to="/menu"
                    className="mt-6 inline-block rounded-3xl bg-[#4C2304] px-5 py-3 text-[#D3C6B1] hover:bg-[#D3C6B1] hover:text-[#4C2304] transition-all duration-200"
                >
                    Continue Shopping
                </Link>

            </section>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6 lg:gap-8 px-4 sm:px-6 lg:px-10 py-10 justify-items-center">

            {cart.map(item => (
                <ProductCard
                    key={item.cartItemId}
                    product={item}
                />
            ))}

        </div>
    );
}

export default Cart;