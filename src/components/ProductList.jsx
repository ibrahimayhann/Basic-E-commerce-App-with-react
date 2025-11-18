import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllProducts } from '../redux/slices/ProductsSlice';
import Product from './Product';

function productList() {

    const dispatch = useDispatch();
    const { products } = useSelector((store) => store.products);

    useEffect(() => {
        dispatch(getAllProducts());
    }, [])


    return (

        <div className='flex-row' style={{ flexWrap: 'wrap', marginTop: '20px', gap: '15px', }}>
            {products && products.map((product) => (

                <Product key={product.id} product={product} />

            ))

            }
        </div>







    )
}

export default productList