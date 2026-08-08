import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const { login, error: authError, loading } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!email.trim()) {
      newErrors.email = 'E-poçt tələb olunur';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Düzgün e-poçt daxil edin';
    }

    if (!password) {
      newErrors.password = 'Şifrə tələb olunur';
    } else if (password.length < 6) {
      newErrors.password = 'Şifrə minimum 6 simvol olmalıdır';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const success = await login(email, password);
    if (success) {
      navigate('/dashboard', { replace: true });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>Daxil Ol</h2>
      {authError && <div className="alert-error">{authError}</div>}

      <div className="form-group">
        <label>E-poçt (Test: user@example.com)</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="user@example.com"
        />
        {errors.email && <span className="error-text">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label>Şifrə (Test: password123)</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
        />
        {errors.password && <span className="error-text">{errors.password}</span>}
      </div>

      <button type="submit" disabled={loading} className="btn-primary">
        {loading ? 'Yoxlanılır...' : 'Giriş et'}
      </button>
    </form>
  );
};