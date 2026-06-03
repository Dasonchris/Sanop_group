import { useContext, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';
import './AdminLogin.css';


export default function AdminLogin() {
  const { signIn } = useContext(AuthContext);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/admin';

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await signIn(username.trim(), password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="admin-login-main">
      <div className="container admin-login-container">
        <div className="admin-login-card">
          <h1>Admin Login</h1>
          <p>Enter your admin credentials to access the dashboard.</p>
          <form onSubmit={handleSubmit}>
            <label className="admin-login-label">
              Username
              <input
                type="text"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                className="admin-login-input"
              />
            </label>
            <label className="admin-login-label">
              Password
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="admin-login-input"
              />
            </label>
            {error && <p className="admin-error-text">{error}</p>}
            <button type="submit" className="alefox-btn admin-login-full-width" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in…' : 'Sign In'}
            </button>
          </form>
          <p className="admin-login-note">
            Default admin login: <strong>admin@sanopgroup.com</strong> / <strong>Admin@1234</strong>
          </p>
        </div>
      </div>
    </main>
  );
}
