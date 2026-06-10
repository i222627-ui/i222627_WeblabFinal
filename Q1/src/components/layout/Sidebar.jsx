import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', icon: '📊', label: 'Analytics' },
  { to: '/products', icon: '📦', label: 'Products' },
  { to: '/add-product', icon: '➕', label: 'Add Product' },
  { to: '/ecommerce', icon: '🛒', label: 'E-commerce' },
  { to: '/logistics', icon: '🚚', label: 'Logistics' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">EA</div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
            title={item.label}
          >
            <span role="img" aria-label={item.label}>
              {item.icon}
            </span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
