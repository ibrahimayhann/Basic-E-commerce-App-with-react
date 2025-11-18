import React from 'react'
import { Route } from 'react-router-dom'
import ProductList from '../components/ProductList'
function Home() {
    return (
        <div>
            <ProductList></ProductList>
        </div>
    )
}

export default Home