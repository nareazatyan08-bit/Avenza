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
       
       <Header isMenu={true}/>
        
        <section className='mt-5 mb-15 px-10'>
            

            <div className='text-center mt-20 mb-10'>
                <h1 className="text-5xl text-[#4C2304] font-bakbak">
                    Our Menu
                </h1>

                <p className='text-2xl text-[#4C2304] font-baloo2 mt-3'>
                    Discover Your Favorite Drinks
                </p>
            </div>

            {
                isLoading ? <Loader /> :
                isError ? <p>Something went wrong!</p> : (

                    <div className='flex flex-wrap gap-6 justify-center'>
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
        <Footer/>
    </>
    )
}

export default Menu