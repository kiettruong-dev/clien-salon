//node_modules
//components
//actions
//selector
//function
//constants
//styled

import { Route, Routes } from "react-router-dom"
import LayoutRoot from "./layout/layout_root"
import HomeScreen from "./screens/02_Home/home_screen"
import { URL } from "./constants/menu/url_menu"
import ServiceScreen from "./screens/03_Service/service_screen"
import PageNotFoundScreen from "./screens/00_PageNotFound/page_not_found_screen"
import ServiceDetailScreens from "./screens/04_Service_Detail/service_detail_screens"

const App = () => {

  // -------------------------- VAR ---------------------------
  // -------------------------- STATE -------------------------
  // -------------------------- REDUX -------------------------
  // -------------------------- FUNCTION ----------------------
  // -------------------------- EFFECT ------------------------
  // -------------------------- RENDER ------------------------ 
  // -------------------------- MAIN --------------------------
  return (
    <Routes>
      <Route path="/" element={<LayoutRoot />}>
        <Route path={URL.home} element={<HomeScreen />} />
        <Route path={URL.services} element={<ServiceScreen />} />
        <Route path={URL.servicesDetail} element={<ServiceDetailScreens />} />
        <Route path="*" element={<PageNotFoundScreen />}></Route>
      </Route>
    </Routes>
  )
}

export default App