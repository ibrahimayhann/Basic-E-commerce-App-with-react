import React from 'react'
import { useNavigate } from 'react-router-dom';


function Product({ product }) {//propsu süslü parantez ile aldık süslü olmasa aşağıda product.product yapmak zourunda kalırdık


    const { id, title, price, image } = product;

    const navigate = useNavigate();

    return (


        <div className='card' onClick={() => navigate(`/product-details/${id}`)}>
            <div>
                <img className='image' src={image} alt={title} width="100" />
            </div>

            <div style={{ textAlign: 'center' }}>
                <p style={{ height: '86px' }} >{title}</p>
                <h3>{price} ₺</h3>
            </div>





        </div>



    )
}

export default Product