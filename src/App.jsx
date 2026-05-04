import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import PrivateRoute from './components/PrivateRoute'
import Home from './pages/Home'
import BlogDetail from './pages/BlogDetail'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'

export default function App(){
    return (
        <div>
            <Navbar />
            <main style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
                <Routes>
                    <Route path='/' element={<Home />} />
                    <Route path='/blog/:id' element={<BlogDetail />} />
                    <Route path='/login' element={<Login />} />
                    <Route path='/register' element={<Register />} />

                    <Route path='/profile' 
                        element={
                            <PrivateRoute>
                                <Profile />
                            </PrivateRoute>
                        } 
                    />

                    <Route path='*' element={<h2>404 - Page not found</h2>} />
                </Routes>
            </main>
        </div>
    )
}