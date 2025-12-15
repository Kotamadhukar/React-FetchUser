import React from 'react'
import "./App.css"
// import {BrowserRouter, Routes, Route} from 'react-router-dom'
// import Home from './components/Home'
import Dashboard from './components/Dashboard'
// import About from './components/About'

const App = () => {
  return (
    <div>
     {/* <BrowserRouter>
        <Routes>
          <Route path='/' element={<Dashboard></Dashboard>}></Route>
          <Route path='/home' element={<Home></Home>}></Route>
          <Route path='/dashboard' element={<Dashboard></Dashboard>}></Route>
          <Route path='/about' element={<About></About>}></Route>
        </Routes>
     </BrowserRouter> */}
     <Dashboard />
    </div>
  )
}

export default App

