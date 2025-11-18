import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { setSelectedProduct, getAllProducts } from '../redux/slices/ProductsSlice';
import '../css/ProdactDetails.css'
import { useState } from 'react';
import { addToBasket } from '../redux/slices/BasketSlice';
function ProdactDetails() {

    const { id } = useParams();
    const dispatch = useDispatch();

    const { products, selectedProduct } = useSelector(state => state.products);

    const { title, price, description, image } = selectedProduct || {};


    useEffect(() => {
        // Load products if not already loaded
        if (!products || products.length < 1) {
            dispatch(getAllProducts());
        }
    }, [dispatch, products]);

    useEffect(() => {
        // When products are loaded, find and set the selected product
        if (products && products.length > 0) {
            const product = products.find(product => product.id === parseInt(id));
            if (product) {
                dispatch(setSelectedProduct(product));
            }
        }
    }, [id, products, dispatch]);

    const sizes = ["S", "M", "L", "XL"];
    const [selectedSize, setSelectedSize] = useState();

    const [quantity, setQuantity] = useState(1);

    const addBasket = () => {
        const payload = { id, title, price, description, image, quantity, size: selectedSize }
        if (!selectedSize)
            return;
        dispatch(addToBasket(payload));
    }





    return (
        <div className='flex-row'>


            <div>
                <img className='imagedetails' src={image} />
            </div>



            <div className='product-container'>

                <div >

                    <div>
                        <h1>{title}</h1>

                    </div>

                    <div style={{ color: " #4f2dcaff " }}>
                        <h2>{price} ₺</h2>
                    </div>


                    <div className='muted-small'>
                        Stokta :2-3 günde kargoda
                    </div>


                    <div >
                        <span>Beden:</span>

                        <div className='size-btn'>

                            {sizes.map((size) => (
                                <button
                                    key={size}
                                    className={`size-btn-margin ${selectedSize === size ? "active" : ""}`}
                                    onClick={() => setSelectedSize(size)}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>

                    </div>


                    <div className='btn-basket'>
                        <button
                            onClick={addBasket}
                            className='btn-addbasket'
                            disabled={!selectedSize}
                        >Sepete Ekle</button>
                        <button className='btn-addfavori'>Favorilere ekle</button>
                    </div>


                    <div>
                        <h3>Ürün Açıklaması</h3>
                        <p>{description}</p>

                    </div>
                </div>

            </div>


        </div>
    )
}

export default ProdactDetails