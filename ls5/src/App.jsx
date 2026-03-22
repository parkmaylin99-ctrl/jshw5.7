import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MainData from './components/MainData/MainData'
import UserFio from './components/UserFio/UserFio'
import InputData from './components/InputData/InputData'
import { NavLink, Route, Routes } from 'react-router-dom'
import ListPost from './page/ListPost/ListPost'
import AddAddressPage from './page/AddAddressPage/AddAddressPage'
import AddDescriptionApart from './page/AddDescriptionApart/AddDescriptionApart'
import ViewAparts from './page/ViewAparts/ViewAparts'

function App() {

  return (
    <>
    {/* <MainData/> */}
    {/* <UserFio/> */}
    {/* <InputData/> */}
    <Routes>
      <Route path='/' element={<ListPost/>}/>
      <Route path='/add_apart_address' element={<AddAddressPage/>}/>
      <Route path='/add_description_apart' element={<AddDescriptionApart/>}/>
      <Route path='/view_apart' element={<ViewAparts/>}/>
    </Routes>

    </>
  )
}

export default App
