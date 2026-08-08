import { useAuth } from '../features/auth/context/AuthContext';
import { ItemForm } from '../features/items/components/ItemForm';
import { ItemList } from '../features/items/components/ItemList';
import { ItemProvider } from '../features/items/context/ItemContext';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { useNavigate } from 'react-router-dom';

export const DashboardPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <ItemProvider>
      <div className="dashboard-container">
        <header className="dashboard-header">
          <h2>İdarəetmə Paneli</h2>
          <div className="user-info">
            <span>İstifadəçi: <strong>{user?.name}</strong></span>
            <button onClick={handleLogout} className="btn-logout">
              Çıxış
            </button>
          </div>
        </header>

        <main className="dashboard-content">
          <ErrorBoundary>
            <ItemForm />
          </ErrorBoundary>
          <ErrorBoundary>
            <ItemList />
          </ErrorBoundary>
        </main>
      </div>
    </ItemProvider>
  );
};