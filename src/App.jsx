import './App.css'
import "flowbite";
import Header from './components/Header';
import { Route, Routes } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import UpdateProfile from './pages/UpdateProfile';
import Home from './pages/Home';

function App() {
 

  return (
    <>
    <Header/>
    <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/update" element={<UpdateProfile />} />
        <Route path="/home" element={<Home />} />
      </Routes> 
    
    </>
  )
}

export default App
