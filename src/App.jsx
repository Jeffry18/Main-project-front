import { Route, Routes } from 'react-router-dom'
import './App.css'
import Appointments from './pages/Appointments'
import Home from './pages/Home'
import Workout from './pages/Workout'
import Auth from './pages/Auth'
import Footer from './components/Footer'
import Header from './components/Header'


function App() {


  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/appointments' element={<Appointments />} />
        <Route path='/workout' element={<Workout />} />
        <Route path='/appointments' element={<Appointments />} />
        <Route path='/workout' element={<Workout />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth insideRegister={true} />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
