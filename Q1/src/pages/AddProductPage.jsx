import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDashboard } from '../context/DashboardContext';
import { addProduct, updateProduct } from '../services/productApi';

const CATEGORIES = [
  'smartphones',
  'laptops',
  'fragrances',
  'skincare',
  'groceries',
  'home-decoration',
  'furniture',
  'tops',
  'womens-dresses',
  'womens-shoes',
  'mens-shirts',
  'mens-shoes',
  'mens-watches',
  'womens-watches',
  'womens-bags',
  'womens-jewellery',
  'sunglasses',
  'automotive',
  'motorcycle',
  'lighting',
];

const INITIAL_FORM = {
  title: '',
  category: '',
  price: '',
  stock: '',
  description: '',
  brand: '',
};

export default function AddProductPage() {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();
  const { productsList, addProductToList, updateProductInList } = useDashboard();

  const existingProduct = isEditMode
    ? productsList.find((p) => p.id === Number(id))
    : null;

  const [form, setForm] = useState(() =>
    existingProduct
      ? {
          title: existingProduct.title ?? '',
          category: existingProduct.category ?? '',
          price: existingProduct.price ?? '',
          stock: existingProduct.stock ?? '',
          description: existingProduct.description ?? '',
          brand: existingProduct.brand ?? '',
        }
      : INITIAL_FORM,
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (existingProduct) {
      setForm({
        title: existingProduct.title ?? '',
        category: existingProduct.category ?? '',
        price: existingProduct.price ?? '',
        stock: existingProduct.stock ?? '',
        description: existingProduct.description ?? '',
        brand: existingProduct.brand ?? '',
      });
    }
  }, [existingProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e, isDraft = false) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      title: form.title,
      category: form.category,
      price: Number(form.price),
      stock: Number(form.stock),
      description: form.description,
      brand: form.brand,
    };

    try {
      if (isEditMode && existingProduct) {
        const updated = await updateProduct(existingProduct.id, payload);
        updateProductInList(updated);
      } else {
        const created = await addProduct(payload);
        addProductToList(created);
      }
      navigate('/products');
    } catch {
      setError(`Failed to ${isEditMode ? 'update' : 'add'} product`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div className="breadcrumb">Home &gt; Products &gt; {isEditMode ? 'Edit' : 'Add'}</div>
        <h1 className="page-title">{isEditMode ? 'Edit Product' : 'Add Product'}</h1>
        <p className="page-subtitle">
          {isEditMode ? 'Update product details' : 'Create a new product for your store.'}
        </p>
      </div>

      <form onSubmit={(e) => handleSubmit(e, false)}>
        <div className="card" style={{ marginBottom: 20 }}>
          <h3 className="card-title">Products Description</h3>
          <p className="card-subtitle">Basic product information</p>

          <div className="form-group">
            <label htmlFor="title">Product Name</label>
            <input
              id="title"
              name="title"
              placeholder="Enter product name"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="brand">Brand</label>
              <input
                id="brand"
                name="brand"
                placeholder="Enter brand"
                value={form.brand}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              rows={4}
              placeholder="Describe your product..."
              value={form.description}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="card" style={{ marginBottom: 20 }}>
          <h3 className="card-title">Pricing &amp; Availability</h3>
          <p className="card-subtitle">Set price and stock levels</p>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="price">Price ($)</label>
              <input
                id="price"
                name="price"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={form.price}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="stock">Stock Quantity</label>
              <input
                id="stock"
                name="stock"
                type="number"
                min="0"
                placeholder="0"
                value={form.stock}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </div>

        <div className="card" style={{ marginBottom: 20 }}>
          <h3 className="card-title">Products Images</h3>
          <p className="card-subtitle">Upload product images</p>
          <div className="upload-zone">
            <div className="upload-icon">⬆️</div>
            <p>
              <strong>Click to upload</strong> or drag and drop
            </p>
            <p style={{ fontSize: 13, marginTop: 8 }}>SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
          </div>
        </div>

        {error && <p style={{ color: 'var(--danger)', marginBottom: 16 }}>{error}</p>}

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-outline"
            onClick={(e) => handleSubmit(e, true)}
            disabled={saving}
          >
            Draft
          </button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Publishing...' : 'Publish'}
          </button>
        </div>
      </form>
    </div>
  );
}
