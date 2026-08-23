import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Layout from './pages/Layout'
import Dashboard from './pages/Dashboard'
import WriteArticle from './pages/WriteContent'
import ReviewResume from './pages/ReviewResume'
import GenerateImages from './pages/GenerateImages'
import { useAuth } from '@clerk/clerk-react'
import { useEffect } from 'react'
import {Toaster} from 'react-hot-toast'

const App = () => {

  return (
    <div>
      <Toaster/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/ai' element={<Layout/>}>
          <Route index element={<Dashboard/>} />
          <Route path='write-content' element={<WriteArticle/>} />
          <Route path='review-resume' element={<ReviewResume/>} />
          <Route path='generate-images' element={<GenerateImages/>} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
