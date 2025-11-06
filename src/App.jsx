import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PrivateRoute } from './layouts/PrivateRoute';
import MainLayout from './layouts/MainLayout';
import TitlePages from './utils/TitlePages';
import { NotFound } from './pages/notfound';
import Order from './pages/order';
import { routes } from './routes/routes';

function App() {
  return (
    <Router>
      <TitlePages />
      <Routes>
        <Route
          path={routes.order}
          element={
            // <PrivateRoute allowedRoles={['Admin']}>
            <MainLayout />
            // </PrivateRoute>
          }
        >
          <Route path={routes.order} element={<Order />} />
        </Route>

        {/* <Route path={routes.login} element={<Login />} />
        <Route path={routes.register} element={<Register />} /> */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
