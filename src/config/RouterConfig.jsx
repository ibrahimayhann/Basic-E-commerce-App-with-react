import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import ProdactDetails from '../components/ProdactDetails'

function RouterConfig() {
    return (
        <Routes>
            <Route path='/' element={<Home />} ></Route>
            <Route path='/product-details/:id' element={<ProdactDetails></ProdactDetails>} ></Route>
        </Routes>
    )
}

export default RouterConfig