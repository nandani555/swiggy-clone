import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import Restaurant from "./component/Restaurant";
import RestaurantMenu from "./component/Restaurantmenu";
import {BrowserRouter, Routes, Route} from "react-router";
import Home from "./component/Home";
import SearchFood from "./component/SearchFood";
import SecondHome from "./component/SecondHome";
import {Provider} from "react-redux";
import Checkout from "./component/Checkout";
import { store } from "./stored/stored";
function App(){ 
    return(
      <>
      <Provider store={store}>
     <BrowserRouter>
     <Routes>
      <Route path="/" element={<Home></Home>}></Route>
      <Route element={<SecondHome></SecondHome>}>
      <Route path="/restaurant" element={<Restaurant></Restaurant>}></Route>
      <Route path="/city/delhi/:id" element={<RestaurantMenu></RestaurantMenu>}></Route>
      <Route path="/city/delhi/:id/search" element={<SearchFood></SearchFood>}></Route>
      </Route>
       <Route path="/Checkout" element={<Checkout></Checkout>}></Route>
     </Routes>
     
     </BrowserRouter>
     </Provider>
      </>  
    )
}
ReactDOM.createRoot(document.getElementById('root')).render(<App></App>);