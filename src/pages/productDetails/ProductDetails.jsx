
import { useParams, Link } from "react-router-dom";
import products from '../../data/products';
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

function ProductDetails() {
    const { productId } = useParams();
    const { addToCart } = useContext(CartContext);

    const product = products.data.find(item => item.id === +productId);

    if (!product) {
        return (
            <div className="mx-auto max-w-4xl w-full px-4 sm:px-6 py-8 sm:py-10">
                <h1 className="text-xl sm:text-2xl font-bold text-red-600">
                    Product Not Found
                </h1>

                <Link
                    to="/"
                    className="mt-4 inline-block text-[#4C2304] hover:underline"
                >
                    Back to Home
                </Link>
            </div>
        );
    }

    return (
        <section className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10">

            <Link
                to="/menu"
                className="mb-5 sm:mb-6 inline-block font-baloo2 text-sm sm:text-base text-[#4C2304] hover:underline"
            >
                ← Back to Products
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 rounded-2xl bg-white p-4 sm:p-6 lg:p-8 shadow-sm">

                <img
                    src={product.img}
                    alt={product.name}
                    className="h-56 sm:h-72 md:h-100 w-full rounded-xl object-cover"
                />

                <div className="flex flex-col justify-center">

                    <h1 className="mt-2 md:mt-4 text-2xl sm:text-3xl font-bakbak text-[#4C2304]">
                        {product.name}
                    </h1>

                    <p className="mt-3 text-sm sm:text-base text-gray-600 font-baloo2">
                        Category: {product.category}
                    </p>

                    <p className="mt-4 sm:mt-5 text-xl sm:text-2xl font-baloo2 text-[#4C2304]">
                        {product.price} AMD
                    </p>

                    <button
                        onClick={() => addToCart(product)}
                        className="mt-5 sm:mt-6 w-full sm:w-fit rounded-3xl bg-[#4C2304] px-6 py-3 text-[#D3C6B1] cursor-pointer hover:scale-105 active:scale-85 transition-all duration-200"
                    >
                        Add to Cart
                    </button>

                </div>
            </div>
        </section>
    );
}

export default ProductDetails;
