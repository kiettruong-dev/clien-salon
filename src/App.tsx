//node_modules
//components
//actions
//selector
//function
//constants
//styled

import { Route, Routes } from "react-router-dom"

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
      <Route path="/" element="layout">
        <Route path="" element="layout"/>
        <Route path="abc" element="layout"/>
      </Route>
      <Route path="*" element="not found"></Route>
    </Routes>
  )
}

export default App