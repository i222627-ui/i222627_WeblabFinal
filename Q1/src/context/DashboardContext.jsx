import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { fetchAllProducts, fetchInitialProducts } from '../services/productApi';
import { generateAnalyticsData } from '../utils/analyticsData';

const DashboardContext = createContext(null);

const DEFAULT_LOGISTIC_FILTERS = {
  status: 'All',
  showDelayedOnly: false,
};

export function DashboardProvider({ children }) {
  const [timeRange, setTimeRange] = useState('30 days');
  const [productsList, setProductsList] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [logisticFilters, setLogisticFilters] = useState(DEFAULT_LOGISTIC_FILTERS);
  const [analyticsData, setAnalyticsData] = useState(() => generateAnalyticsData('30 days'));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);
        const [initial, all] = await Promise.all([
          fetchInitialProducts(7),
          fetchAllProducts(),
        ]);
        setProductsList(all.length ? all : initial);
        setError(null);
      } catch {
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  useEffect(() => {
    setAnalyticsData(generateAnalyticsData(timeRange));
  }, [timeRange]);

  const updateTimeRange = useCallback((range) => {
    setTimeRange(range);
  }, []);

  const selectProduct = useCallback((id) => {
    setSelectedProductId(id);
  }, []);

  const clearSelectedProduct = useCallback(() => {
    setSelectedProductId(null);
  }, []);

  const addProductToList = useCallback((product) => {
    setProductsList((prev) => [product, ...prev]);
  }, []);

  const updateProductInList = useCallback((updatedProduct) => {
    setProductsList((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? { ...p, ...updatedProduct } : p)),
    );
  }, []);

  const removeProductFromList = useCallback((id) => {
    setProductsList((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const updateLogisticFilters = useCallback((filters) => {
    setLogisticFilters((prev) => ({ ...prev, ...filters }));
  }, []);

  const filterDelayedShipments = useCallback(() => {
    setLogisticFilters({ status: 'Delayed', showDelayedOnly: true });
  }, []);

  const value = useMemo(
    () => ({
      timeRange,
      productsList,
      selectedProductId,
      logisticFilters,
      analyticsData,
      loading,
      error,
      setTimeRange: updateTimeRange,
      selectProduct,
      clearSelectedProduct,
      addProductToList,
      updateProductInList,
      removeProductFromList,
      updateLogisticFilters,
      filterDelayedShipments,
      setProductsList,
    }),
    [
      timeRange,
      productsList,
      selectedProductId,
      logisticFilters,
      analyticsData,
      loading,
      error,
      updateTimeRange,
      selectProduct,
      clearSelectedProduct,
      addProductToList,
      updateProductInList,
      removeProductFromList,
      updateLogisticFilters,
      filterDelayedShipments,
    ],
  );

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider');
  }
  return context;
}
