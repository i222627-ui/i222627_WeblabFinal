import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import AddProductPage from '../pages/AddProductPage';
import AnalyticsPage from '../pages/AnalyticsPage';
import EcommercePage from '../pages/EcommercePage';
import LogisticsPage from '../pages/LogisticsPage';
import ProductsPage from '../pages/ProductsPage';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route index element={<AnalyticsPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="products/edit/:id" element={<ProductsPage />} />
          <Route path="add-product" element={<AddProductPage />} />
          <Route path="add-product/edit/:id" element={<AddProductPage />} />
          <Route path="ecommerce" element={<EcommercePage />} />
          <Route path="logistics" element={<LogisticsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
