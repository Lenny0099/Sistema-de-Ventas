import { Link, useLocation, useNavigate } from 'react-router-dom';
// Importamos los iconos que necesitamos
import { LayoutDashboard, ShoppingCart, Package, BarChart3, LogOut, Store } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const cerrarSesion = () => {
    // Tu lógica de logout aquí
    // localStorage.removeItem('token');
    navigate('/login');
  };

  // Función auxiliar para saber qué pestaña está activa
  const isActive = (path) => location.pathname === path;

  const menuItems = [
    { name: 'Inicio', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Nueva Venta', path: '/ventas', icon: ShoppingCart },
    { name: 'Inventario', path: '/productos', icon: Package },
    { name: 'Reportes', path: '/reportes', icon: BarChart3 },
  ];

  return (
    <aside style={styles.sidebar}>
      <div style={styles.logoContainer}>
        <Store size={28} color="#4f46e5" />
        <span style={styles.logoText}>Galan System</span>
      </div>

      <nav style={styles.nav}>
        {menuItems.map((item) => {
          const IconComponent = item.icon; // Asignamos el icono a un componente react
          const active = isActive(item.path);
          
          return (
            <Link 
              key={item.path} 
              to={item.path} 
              style={{
                ...styles.link,
                backgroundColor: active ? '#eef2ff' : 'transparent',
                color: active ? '#4f46e5' : '#4b5563',
                fontWeight: active ? '600' : '400',
              }}
              // Efecto hover simple con JS
              onMouseEnter={(e) => !active && (e.currentTarget.style.backgroundColor = '#f3f4f6')}
              onMouseLeave={(e) => !active && (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              <IconComponent size={20} style={{ marginRight: '12px' }} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div style={styles.footer}>
        <button onClick={cerrarSesion} style={styles.logoutBtn}>
          <LogOut size={18} style={{ marginRight: '8px' }} />
          Cerrar Sesión
        </button>
      </div>
    </aside>
  );
};

// Estilos modernos para el Sidebar
const styles = {
  sidebar: {
    width: '260px',
    height: '100vh',
    backgroundColor: '#0e2c6d',
    position: 'fixed',
    top: 0,
    left: 0,
    display: 'flex',
    flexDirection: 'column',
    borderRight: '1px solid #01153f',
    boxSizing: 'border-box',
    zIndex: 100,
  },
  logoContainer: {
    padding: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    borderBottom: '1px solid #f3f4f6',
  },
  logoText: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#fcfcfc',
  },
  nav: {
    flex: 1,
    padding: '1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  link: {
    display: 'flex',
    alignItems: 'center',
    padding: '0.75rem 1rem',
    textDecoration: 'none',
    borderRadius: '8px',
    transition: 'background-color 0.2s, color 0.2s',
  },
  footer: {
    padding: '1rem',
    borderTop: '1px solid #f3f4f6',
  },
  logoutBtn: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0.75rem',
    backgroundColor: '#fee2e2',
    color: '#ef4444',
    border: 'none',
    borderRadius: '8px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
};

export default Sidebar;