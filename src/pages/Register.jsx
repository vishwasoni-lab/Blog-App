import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [confirm, setConfirm] = useState('')
    const [error, setError] = useState('')

    const { register } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!username.trim() || !password.trim()) {
            setError('All feilds are required')
            return
        }
        if (password !== confirm) {
            setError('Passwords do not match')
            return
        }
        if (password.length < 4) {
            setError('Password must be atleast 4 characters')
            return
        }

        try {
            register(username, password)
            navigate('/')
        } catch (err) {
            setError(err.message)
        }
    }

    const inputStyle = {
        width: '100%', padding: '10px', marginBottom: '12px',
        border: '1px solid #ccc', borderRadius: '6px', fontSize: '16px', boxSizing: 'border-box'
    }

    return (
        <div style={{ maxWidth: '400px', margin: '60px auto' }}>
            <h2>Create Account</h2>

            {error && (
                <p style={{ color: 'red', backgroundColor: '#fff0f0', padding: '10px', borderRadius: '4px' }}>
                    {error}
                </p>
            )}

            <form onSubmit={handleSubmit}>
                <label>Username</label>
                <input type="text" value={username} onChange={e => setUsername(e.target.value)} style={inputStyle} placeholder="Choose a username" />

                <label>Password</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} style={inputStyle} placeholder="Choose a password" />

                <label>Confirm Password</label>
                <input type="password" value={confirm} onChange={e => setConfirm(e.target.value)} style={inputStyle} placeholder="Repeat password" />

                <button
                    type="submit"
                    style={{
                        width: '100%', padding: '12px', backgroundColor: '#4caf50',
                        color: '#fff', border: 'none', borderRadius: '6px', fontSize: '16px', cursor: 'pointer'
                    }}
                >
                    Register
                </button>
            </form>

            <p style={{ textAlign: 'center', marginTop: '16px' }}>
                Already have an account? <Link to="/login">Login</Link>
            </p>
        </div>
    )
}