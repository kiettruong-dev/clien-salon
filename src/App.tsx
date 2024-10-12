//node_modules
import { Route, Routes, useLocation } from "react-router-dom"
import { useEffect } from "react"
//components
import LayoutRoot from "./layout/layout_root"
import HomeScreen from "./screens/02_Home/home_screen"
import ServiceScreen from "./screens/03_Service/service_screen"
import PageNotFoundScreen from "./screens/00_PageNotFound/page_not_found_screen"
import ServiceDetailScreens from "./screens/04_Service_Detail/service_detail_screens"
import ShopProductScreens from "./screens/05_Shop_Product/shop_product_screens"
import ProductDetailScreens from "./screens/06_Product_Detail/product_detail_screens"
import LoginScreen from "./screens/01_Login/login_screen"
import RegisterScreen from "./screens/00_Register/register_screen"
//actions
//selector
//function
//constants
import { URL } from "./constants/menu/url_menu"
//styled


const App = () => {

  // -------------------------- VAR ---------------------------
  const location = useLocation()
  // -------------------------- STATE -------------------------
  // -------------------------- REDUX -------------------------
  // -------------------------- FUNCTION ----------------------
  // -------------------------- EFFECT ------------------------
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])
  // -------------------------- RENDER ------------------------ 
  // -------------------------- MAIN --------------------------
  return (
    <Routes>
      <Route path="/" element={<LayoutRoot />}>
        <Route path={URL.login} element={<LoginScreen />} />
        <Route path={URL.register} element={<RegisterScreen />} />
        <Route path={URL.home} element={<HomeScreen />} />
        <Route path={URL.services} element={<ServiceScreen />} />
        <Route path={URL.servicesDetail} element={<ServiceDetailScreens />} />
        <Route path={URL.products} element={<ShopProductScreens />} />
        <Route path={URL.productDetail} element={<ProductDetailScreens />} />
        <Route path="*" element={<PageNotFoundScreen />}></Route>
      </Route>
    </Routes>
  )
}

export default App