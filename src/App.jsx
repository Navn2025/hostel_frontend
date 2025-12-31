import React from 'react'
import Hostel from './pages/hostels/Hostel'
import Nav from './components/Navbar'
import MainRoutes from './routes/MainRoutes'
import {Home} from './pages/home/Home'
import Footer from './components/Footer'

const App=() =>
{
  return (
    <div className='min-h-screen w-full h-fit'>
      <Nav />
      <MainRoutes />
      <Footer />
    </div>
  )
}

export default App