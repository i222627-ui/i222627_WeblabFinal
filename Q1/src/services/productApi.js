const BASE_URL = 'https://dummyjson.com/products';

export async function fetchInitialProducts(limit = 7) {
  const response = await fetch(`${BASE_URL}?limit=${limit}`);
  if (!response.ok) throw new Error('Failed to fetch products');
  const data = await response.json();
  return data.products;
}

export async function fetchAllProducts() {
  const response = await fetch(BASE_URL);
  if (!response.ok) throw new Error('Failed to fetch products');
  const data = await response.json();
  return data.products;
}

export async function searchProducts(query) {
  if (!query.trim()) return fetchAllProducts();
  const response = await fetch(`${BASE_URL}/search?q=${encodeURIComponent(query)}`);
  if (!response.ok) throw new Error('Failed to search products');
  const data = await response.json();
  return data.products;
}

export async function addProduct(product) {
  const response = await fetch(`${BASE_URL}/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  });
  if (!response.ok) throw new Error('Failed to add product');
  return response.json();
}

export async function updateProduct(id, product) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  });
  if (!response.ok) throw new Error('Failed to update product');
  return response.json();
}

export async function deleteProduct(id) {
  const response = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
  if (!response.ok) throw new Error('Failed to delete product');
  return response.json();
}
