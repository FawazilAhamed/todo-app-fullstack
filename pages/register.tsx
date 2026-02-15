import { useState } from 'react'
import { useRouter } from 'next/router'
import axios from 'axios'

const BACKEND_URL = 'http://localhost:5001'

export default function Register() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')
    const router = useRouter()

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            await axios.post(`${BACKEND_URL}/register`, {
                username,
                password
            })

            setMessage('Registration successful! Redirecting to login...')

            setTimeout(() => {
                router.push('/')
            }, 1500)

        } catch (err: any) {
            setMessage(err.response?.data?.error || 'Registration failed')
        }
    }

    return (
        <div style={{ maxWidth: 400, margin: '100px auto', padding: 20, background: '#fff', borderRadius: 8 }}>
            <h2>Register</h2>

            <form onSubmit={handleRegister}>
                <input
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    style={{ width: '100%', marginBottom: 10 }}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ width: '100%', marginBottom: 10 }}
                />

                <button type="submit" style={{ width: '100%' }}>
                    Register
                </button>
            </form>

            {message && <p style={{ marginTop: 10 }}>{message}</p>}
        </div>
    )
}
