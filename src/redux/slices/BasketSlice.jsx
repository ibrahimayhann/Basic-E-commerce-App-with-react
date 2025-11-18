import { createSlice } from "@reduxjs/toolkit";

const getBasketFromLocalStorage = () => {
    const basketItems = localStorage.getItem("basketItems")
    if (basketItems) {
        return JSON.parse(basketItems);
    }
    return [];
};


const initialState = {
    // Sepetteki ürünlerin listesi
    basketItems: getBasketFromLocalStorage(),

    // Sepetin toplam fiyatı (hesaplanan değer)
    totalAmount: 0,

    // Sepetteki toplam ürün sayısı (quantity toplamı)
    totalCount: 0,

    isDrawerOpen: false,

};



const writeBasketToLocalStorage = (basketItems) => {
    localStorage.setItem("basketItems", JSON.stringify(basketItems));
}

// --------------------------------------------------------
// 📌 Slice oluşturma
// "basket" adında bir slice oluşturuyoruz.
// reducers: state'i değiştiren fonksiyonları içerir.
// createSlice otomatik olarak action creator'ları da üretir.
// --------------------------------------------------------
export const basketSlice = createSlice({
    name: "basket",
    initialState,

    reducers: {
        // --------------------------------------------------------
        // 🛒 1) Sepete ürün ekleme
        // Eğer ürün sepette varsa quantity += 1 yapılır.
        // Sepette yoksa yeni ürün olarak eklenir.
        // --------------------------------------------------------
        addToBasket: (state, action) => {
            // Sepette bu ID’ye sahip ürün var mı kontrol et
            const itemIndex = state.basketItems.findIndex(
                (item) => item.id === action.payload.id
            );

            // Eğer ürün sepette varsa → quantity artır
            if (itemIndex >= 0) {
                state.basketItems[itemIndex].quantity += 1;
            }
            // Eğer ürün sepette yoksa → yeni ürün ekle
            else {
                // Yeni ürünün quantity’si her zaman 1 ile başlar
                state.basketItems.push({ ...action.payload, quantity: 1 });
            }
            writeBasketToLocalStorage(state.basketItems);
        },

        // --------------------------------------------------------
        // 🔽 2) Ürünü azaltma (decreaseItem)
        // quantity > 1 ise azalt
        // quantity == 1 ise ürünü tamamen siler
        // --------------------------------------------------------
        decreaseItem: (state, action) => {
            const itemIndex = state.basketItems.findIndex(
                (item) => item.id === action.payload
            );

            // Ürün 1'den fazlaysa → quantity azalt
            if (state.basketItems[itemIndex].quantity > 1) {
                state.basketItems[itemIndex].quantity -= 1;
            }
            // Ürün 1 ise → tamamen çıkart
            else {
                state.basketItems = state.basketItems.filter(
                    (item) => item.id !== action.payload
                );
            }
            writeBasketToLocalStorage(state.basketItems);
        },

        // --------------------------------------------------------
        // ❌ 3) Ürünü sepete tamamen silme
        // reduce veya quantity bakmadan direkt kaldırır.
        // --------------------------------------------------------
        removeFromBasket: (state, action) => {
            state.basketItems = state.basketItems.filter(
                (item) => item.id !== action.payload
            );
            writeBasketToLocalStorage(state.basketItems);

        },

        // --------------------------------------------------------
        // 🗑️ 4) Sepeti tamamen temizle
        // --------------------------------------------------------
        clearBasket: (state) => {
            state.basketItems = [];
            writeBasketToLocalStorage([]);
        },

        // --------------------------------------------------------
        // 📊 5) Sepetin toplam fiyatını ve toplam adetini hesaplama
        // Bu işlem her ekleme/çıkarma sonrası çağrılır.
        // --------------------------------------------------------
        calculateTotals: (state) => {
            // reduce ile tüm ürünleri dolaşıp toplamları hesaplıyoruz.
            const { totalAmount, totalCount } = state.basketItems.reduce(
                (total, item) => {
                    // Her ürünün toplam fiyatı → price * quantity
                    total.totalAmount += item.price * item.quantity;

                    // Toplam ürün adedi → quantity toplamı
                    total.totalCount += item.quantity;

                    return total;
                },
                {
                    totalAmount: 0, // başlangıç toplam fiyat
                    totalCount: 0,  // başlangıç toplam adet
                }
            );

            // Kuruşları yuvarlamak için matematiksel yöntem
            state.totalAmount = Math.round(totalAmount * 100) / 100;

            // Toplam ürün adedini state’e yaz
            state.totalCount = totalCount;
        },

        handleDrawer: (state) => {
            state.isDrawerOpen = !state.isDrawerOpen;
        },

    },

});

// --------------------------------------------------------
// 📌 Action'ları export ediyoruz
// Bu sayede component içinde dispatch(addToBasket(...)) şeklinde kullanabiliriz.
// --------------------------------------------------------
export const {
    addToBasket,
    decreaseItem,
    removeFromBasket,
    clearBasket,
    calculateTotals,
    handleDrawer,
} = basketSlice.actions;




// --------------------------------------------------------
// 📌 Reducer export → store.js içinde gerekli
// configureStore({ reducer: { basket: basketReducer } })
// --------------------------------------------------------
export default basketSlice.reducer;




//export const getQuantityById = (state, id) => {

//    const selectedItem = state.basket.basketItems.find((items) => items.id === id);
//  return selectedItem ? selectedItem.quantity : 0;

//}boş boş yadım zaten ürünün quanti bilgisi var içinde 