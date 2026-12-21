
import { useState, useEffect } from 'react'
import ProductCard from '../../components/productCard/ProductCard'
import { fetchProducts } from '../../api/productsApi'
import Loader from '../../components/loader/Loader'
import Header from '../../components/header/Header'
import Footer from '../../components/footer/Footer'

function Menu() {
    const [productData, setProductdata] = useState({})
    const [isLoading, setIsLoading] = useState(true)
    const [isError, setIsError] = useState(false)

    useEffect(() => {
        async function loadProducts() {
            try {
                setIsLoading(true)
                setIsError(false)

                const data = await fetchProducts()
                setProductdata(data)
            } catch {
                setIsError(true)
            } finally {
                setIsLoading(false)
            }
        }

        loadProducts()
    }, [])

    const allProducts = productData?.data || []

    return (
        <>
            <Header />

            <section className='mt-5 mb-15 px-4 sm:px-6 lg:px-10'>

                <div className='text-center mt-24 sm:mt-20 mb-8 sm:mb-10'>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl text-[#4C2304] font-bakbak">
                        Our Menu
                    </h1>

                    <p className='text-lg sm:text-xl lg:text-2xl text-[#4C2304] font-baloo2 mt-3'>
                        Discover Your Favorite Drinks
                    </p>
                </div>

                {
                    isLoading ? <Loader /> :

                    isError ? (
                        <p className="text-center text-red-600 text-base sm:text-lg">
                            Something went wrong!
                        </p>
                    ) : (

                        <div className='flex flex-wrap gap-5 sm:gap-6 justify-center'>
                            {allProducts.map(item => (
                                <ProductCard
                                    product={item}
                                    key={item.id}
                                />
                            ))}
                        </div>

                    )
                }

            </section>

            <Footer />
        </>
    )
}

export default Menu
