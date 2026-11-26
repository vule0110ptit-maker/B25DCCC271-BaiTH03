import { useState } from 'react';
import type { FormEvent } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface LoginLocationState {
  from?: { pathname: string };
}

export default function LoginPage() {
  const { user, login } = useAuth();
  const location = useLocation();
  const from = (location.state as LoginLocationState | null)?.from?.pathname ?? '/';
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (user) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const success = login(username, password);
    if (!success) {
      setError('Tên đăng nhập không được để trống và mật khẩu phải đúng.');
    }
  };

  return (
    <section className="auth">
      <h1>Đăng nhập</h1>
      <form className="auth__form" onSubmit={handleSubmit}>
        <label className="field">
          <span>Tên đăng nhập</span>
          <input
            type="text"
            className="input"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            autoComplete="username"
          />
        </label>
        <label className="field">
          <span>Mật khẩu</span>
          <input
            type="password"
            className="input"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
          />
        </label>
        {error !== '' && <p className="form-error">{error}</p>}
        <button type="submit" className="btn btn-primary">
          Đăng nhập
        </button>
      </form>
    </section>
  );
}