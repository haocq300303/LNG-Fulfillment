import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import 'antd/dist/reset.css';

import { Toaster } from 'sonner';
import { AuthProvider } from './context/AuthContext.jsx';
import './i18n';


createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <App />
    <Toaster position="top-right" richColors closeButton />
  </AuthProvider>
);
