import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PrivateRoute } from './layouts/PrivateRoute';
import MainLayout from './layouts/MainLayout';
import TitlePages from './utils/TitlePages';
import { NotFound } from './pages/notfound';
import Order from './pages/order';
import { routes } from './routes/routes';
import DashBoard from './pages/dashboard/DashBoard';
import Product from './pages/product/Product';
import Login from './pages/login/Login';
import Register from './pages/register/Register';

function App() {
  return (
    <Router>
      <TitlePages />
      <Routes>
        <Route
          path={routes.dashboard}
          element={
            <PrivateRoute allowedRoles={['ADMIN']}>
              <MainLayout />
            </PrivateRoute>
          }
        >
          <Route path={routes.dashboard} element={<DashBoard/>} />
          <Route path={routes.order} element={<Order />} />
          
          <Route path={routes.product} element={<Product/>} />
        </Route>

        <Route path={routes.login} element={<Login/>} />
        <Route path={routes.register} element={<Register/>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
