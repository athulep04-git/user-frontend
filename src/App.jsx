import './App.css'
import "flowbite";
import Header from './components/Header';
import { Route, Routes } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import UpdateProfile from './pages/UpdateProfile';
import Home from './pages/Home';
import UserDetails from './pages/UserDetails';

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
        <Route path="/user/:id" element={<UserDetails/>} />
      </Routes> 
    
    </>
  )
}

export default App
