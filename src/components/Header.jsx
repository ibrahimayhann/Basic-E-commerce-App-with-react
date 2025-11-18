import React from 'react'
import '../css/Header.css'
import logoo from '../images/logoo.png'
import { MdOutlineShoppingCart } from "react-icons/md";
import { Badge } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { handleDrawer } from '../redux/slices/BasketSlice';

function header() {

    const { basketItems } = useSelector(state => state.basket);
    const dispatch = useDispatch();


    return (
        <div style={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex', flexDirection: 'row' }} >

            <div className='flex-row'>
                <img className='logo' src={logoo} alt="Logo" />
                <p className='logo-txt'>Ayhan A.Ş.</p>
            </div>

            <div>
                <input className='search-bar' placeholder='Bir şeylere arayın' type="text" />
                <span className="search-icon">🔍</span>

                <Badge onClick={() => dispatch(handleDrawer())} badgeContent={basketItems.length} color="primary" >
                    <MdOutlineShoppingCart />
                </Badge>
            </div>


        </div>
    )
}

export default header