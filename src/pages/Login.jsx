import { useState } from 'react';

function Login({ onLogin, apiUrl }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    async function handleLogin(event) {
        event.preventDefault();
        setError('');
        setBusy(true);

        try {
            const response = await fetch(`${apiUrl}/api/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Login failed');
            }

            onLogin(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className="card course-card p-4 mx-auto" style={{ maxWidth: '400px' }}>
            <h2>Login</h2>

            {error && <p className="text-danger" role="alert">{error}</p>}

            <form onSubmit={handleLogin}>
                <label className="form-label" htmlFor="login-username">Username</label>
                <input
                    id="login-username"
                    className="form-control mb-3"
                    autoComplete="username"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    required
                />

                <label className="form-label" htmlFor="login-password">Password</label>
                <input
                    id="login-password"
                    type="password"
                    className="form-control mb-3"
                    autoComplete="current-password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                />

                <button className="btn btn-navy w-100" disabled={busy}>
                    {busy ? 'Signing in…' : 'Sign In'}
                </button>
            </form>
        </div>
    );
}

export default Login;
