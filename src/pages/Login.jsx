import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Loader from '../components/Loader'

export default function Login() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const { login, isAuthenticated } = useAuth()
    const navigate = useNavigate()

    if (isAuthenticated) {
        navigate('/')
        return null
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!username.trim() || !password.trim()) {
            setError('Please fill in all feilds')
            return
        }

        setLoading(true)
        setError('')

        try {
            login(username, password)
            navigate('/')
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <Loader />
        )
    }

    const inputStyle = {
        width: '100%', padding: '10px', marginBottom: '12px',
        border: '1px solid #ccc', borderRadius: '6px', fontSize: '16px', boxSizing: 'border-box'
    }

    return (
        <div style={{ maxWidth: '400px', margin: '60px auto' }}>
            <h2>Login</h2>

            {
                error && (
                    <p style={{ color: 'red', backgroundColor: '#fff0f0', padding: '10px', borderRadius: '4px' }}>
                        {error}
                    </p>
                )
            }

            <form onSubmit={handleSubmit}>
                <label>Username</label>
                <input type="text" value={username} onChange={e => setUsername(e.target.value)} style={inputStyle} placeholder='Enter username' autoFocus />

                <label>Password</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} style={inputStyle} placeholder='Enter password' />

                <button type='submit' disabled={loading} style={{
                    width: '100%', padding: '12px', backgroundColor: '#1a1a2e',
                    color: '#fff', border: 'none', borderRadius: '6px',
                    fontSize: '16px', cursor: loading ? 'not-allowed' : 'pointer'
                }}>
                    {loading ? 'Logging in...' : 'Login'}
                </button>
            </form>


            <p style={{ textAlign: 'center', marginTop: '16px' }}>
                No account? <Link to="/register">Register here</Link>
            </p>
        </div>
    )
}