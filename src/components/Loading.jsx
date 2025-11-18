import React from 'react'
import { CircularProgress } from '@mui/material';
import { Backdrop } from '@mui/material';
import { useSelector } from 'react-redux';

function Loading() {

    const { loading } = useSelector((store) => store.products);
    return (
        <Backdrop
            sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
            open={loading}>
            <CircularProgress color="inherit" />
        </Backdrop>
    )
}

export default Loading