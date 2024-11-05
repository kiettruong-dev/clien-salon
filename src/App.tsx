//node_modules
import { Route, Routes, useLocation } from "react-router-dom"
import { useContext, useEffect } from "react"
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
import { useAppDispatch } from "./stores"
import { AuthContext } from "./context/auth"
import { get_user } from "./stores/global/actions"
import LayoutUnSlider from "./layout/layout_unslider"
import LayoutSlider from "./layout/layout_slider"
import ManagerScreen from "./screens/07_Manager/manager_screen"
import BookingServiceScreen from "./screens/08_Booking_Service/booking_service_screen"
import { get_card_product, get_card_service } from "./stores/home/actions"
import CartServiceScreen from "./screens/09_Cart_Service/cart_service_screen"
import ServiceSummaryScreen from "./screens/10_Service_Summary/service_summary_screen"
import CartProductScreen from "./screens/11_Cart_Product/cart_product_screen"
import PlaceOrderScreen from "./screens/12_Place_Order/place_order_screen"
import PaymentScreen from "./screens/13_Payment/payment_screen"
import PredictScreen from "./screens/14_Predict/predict_screen"
//styled


const App = () => {

  // -------------------------- VAR ---------------------------
  const dispatch = useAppDispatch()
  const location = useLocation()
  // -------------------------- STATE -------------------------
  const { isUser } = useContext(AuthContext)
  // -------------------------- REDUX -------------------------
  // -------------------------- FUNCTION ----------------------
  // -------------------------- EFFECT ------------------------
  useEffect(() => {

    dispatch(get_user())
    dispatch(get_card_service())
    dispatch(get_card_product())

  }, [isUser])
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])
  // -------------------------- RENDER ------------------------ 
  // -------------------------- MAIN --------------------------
  return (
    <Routes>
      <Route path="/" element={<LayoutRoot />}>
        <Route path="/" element={<LayoutSlider />} >

          <Route path={URL.home} element={<HomeScreen />} />
          <Route path={URL.products} element={<ShopProductScreens />} />
          <Route path={URL.services} element={<ServiceScreen />} />
        </Route>
        <Route path="/" element={<LayoutUnSlider />} >

          <Route path={URL.login} element={<LoginScreen />} />
          <Route path={URL.register} element={<RegisterScreen />} />
          <Route path={URL.manager} element={<ManagerScreen />} />
          <Route path={URL.servicesDetail} element={<ServiceDetailScreens />} />
          <Route path={URL.productDetail} element={<ProductDetailScreens />} />
          <Route path={URL.booking} element={<BookingServiceScreen />} />
          <Route path={URL.cartService} element={<CartServiceScreen />} />
          <Route path={URL.cartProduct} element={<CartProductScreen />} />
          <Route path={URL.summaryService} element={<ServiceSummaryScreen />} />
          <Route path={URL.placeOrder} element={<PlaceOrderScreen />} />
          <Route path={URL.payment} element={<PaymentScreen />} />
          <Route path={URL.predict} element={<PredictScreen />} />
          <Route path="*" element={<PageNotFoundScreen />}></Route>
        </Route>


      </Route>

    </Routes>
  )
}

export default App