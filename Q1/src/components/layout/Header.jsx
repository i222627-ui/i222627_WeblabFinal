export default function Header() {
  return (
    <header className="header">
      <div className="header-search">
        <span>🔍</span>
        <input type="text" placeholder="Search..." aria-label="Global search" />
      </div>
      <div className="header-actions">
        <button type="button" className="header-icon-btn" aria-label="Notifications">
          🔔
        </button>
        <div className="header-user">
          <div className="header-avatar">R</div>
          <span>Redmond</span>
        </div>
      </div>
    </header>
  );
}
