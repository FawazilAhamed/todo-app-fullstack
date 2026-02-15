import { useState } from 'react'
import { useRouter } from 'next/router'
import axios from 'axios'

const BACKEND_URL = 'http://localhost:5001'

export default function Home() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const router = useRouter()

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const res = await axios.post<{ token: string }>(
                `${BACKEND_URL}/login`,
                { username, password }
            )

            localStorage.setItem('token', res.data.token)
            router.push('/todos')
        } catch (err: any) {
            setError(err.response?.data?.error || 'Login failed')
        }
    }

    return (
        <div style={{ maxWidth: 400, margin: '100px auto', padding: 20, background: '#fff', borderRadius: 8 }}>
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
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
                    Login
                </button>
            </form>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <p style={{ marginTop: 10 }}>
                Don't have an account? <a href="/register">Register here</a>
            </p>

        </div>
    )
}
