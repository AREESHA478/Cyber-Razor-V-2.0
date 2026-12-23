import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { SocDataProvider } from './context/SocDataContext';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <SocDataProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </SocDataProvider>
      </NotificationProvider>
    </AuthProvider>
  );
}
