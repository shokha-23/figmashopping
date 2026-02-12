import React from 'react'
import { Route, Routes } from 'react-router-dom'
import SignUpComp from './LogIn/SignUp'
import HomeCompf from './home/homeComp'

const Routescomp = () => {
  return (
    <div>
        
        <Routes>
            <Route path='/' element={<HomeCompf/>}/>
            <Route path='/SignUp' element={<SignUpComp/>}/>
        </Routes>
    </div>
  )
}

export default Routescomp
