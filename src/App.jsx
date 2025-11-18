import './App.css'
import PageContainer from './container/PageContainer'
import Header from './components/Header'
import RouterConfig from './config/RouterConfig'
import Loading from './components/Loading'
import Drawer from "@mui/material/Drawer";
import { useDispatch, useSelector } from 'react-redux';
import { calculateTotals, handleDrawer, clearBasket, removeFromBasket, decreaseItem, addToBasket } from './redux/slices/BasketSlice';
import { useEffect } from 'react'

function App() {

  const dispatch = useDispatch();
  const { basketItems, isDrawerOpen, totalAmount } = useSelector(state => state.basket);


  useEffect(() => {
    dispatch(calculateTotals());
  }, [basketItems, dispatch])


  return (
    <div>
      <PageContainer>
        <Header />
        <RouterConfig />

        <Drawer
          className='drawer'
          anchor='right'
          open={isDrawerOpen}
          onClose={() => dispatch(handleDrawer())}

        >
          <div className='drawerWrap'>


            <div>
              <div className='flex-column'>
                <h2>Sepetiniz</h2>
                <hr style={{ border: "0.5px solid #ddd", margin: "10px 0" }} />
              </div>

              {basketItems && basketItems.map((product => {
                const lineTotal = product.price * product.quantity;
                const fixedlineTotal = Math.round(lineTotal * 100) / 100;
                return (

                  <div key={product.id} className='flex-row-basket' >





                    <div style={{ marginTop: '25px', marginLeft: '25px' }}>
                      <img src={product.image} width={60} height={60} />
                    </div>

                    <div className='basket-title'>
                      <h3 style={{ width: "250px", height: "60px" }}>{product.title}</h3>
                      <div className='flex-row' style={{ gap: "35px" }}>
                        <h2>{product.price} ₺</h2>
                        <h4>miktar:{product.quantity}</h4>
                        <h3>Beden:{product.size}</h3>
                      </div>
                    </div>

                    <div>
                      <button onClick={() => dispatch(addToBasket(product))}>+</button>
                      <button onClick={() => dispatch(decreaseItem(product.id))}>-</button>
                    </div>


                    <div>
                      {
                        product.quantity > 1 && (
                          <p>Ara toplam:{fixedlineTotal}</p>
                        )
                      }
                      <button onClick={() => dispatch(removeFromBasket(product.id))} style={{ backgroundColor: 'red', marginTop: "33px" }}>sil</button>
                    </div>



                  </div>

                )
              }

              ))
              }
            </div>






            <span>Toplam fiyat:{totalAmount}</span>
            <button onClick={() => dispatch(clearBasket())} >Sepeti temizle</button>
          </div>
        </Drawer>
        <Loading />
      </PageContainer>
    </div>
  )
}

export default App
