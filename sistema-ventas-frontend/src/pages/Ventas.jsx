import { useState, useEffect } from 'react';
import clienteAxios from '../api/axios';
// Importamos los iconos de Lucide
import { 
  Search, 
  ShoppingCart, 
  Trash2, 
  CreditCard, 
  Barcode, 
  PackageSearch,
  AlertCircle 
} from 'lucide-react';

const Ventas = () => {
  const [busqueda, setBusqueda] = useState('');
  const [carrito, setCarrito] = useState([]);
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  const obtenerProductos = async () => {
    try {
      const respuesta = await clienteAxios.get('/productos');
      setProductos(respuesta.data);
      setCargando(false);
    } catch (error) {
      console.error("Error al cargar productos:", error);
      setCargando(false);
    }
  };

  useEffect(() => {
    obtenerProductos();
  }, []);

  const productosFiltrados = productos.filter(producto => 
    producto.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    producto.codigo.includes(busqueda)
  );

  const agregarAlCarrito = (producto) => {
    const existe = carrito.find(item => item.id === producto.id);
    if (existe) {
      setCarrito(carrito.map(item => 
        item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
      ));
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  };

  const eliminarDelCarrito = (id) => {
    setCarrito(carrito.filter(item => item.id !== id));
  };

  const total = carrito.reduce((suma, item) => suma + (Number(item.precio) * item.cantidad), 0);

  const procesarVenta = async () => {
    if (carrito.length === 0) return;

    try {
      const ventaData = {
        productos: carrito,
        total: total,
        usuario_id: null 
      };

      const respuesta = await clienteAxios.post('/ventas', ventaData);
      alert(`✅ ${respuesta.data.mensaje}`);
      setCarrito([]);
      obtenerProductos(); 

    } catch (error) {
      console.error("Error:", error);
      alert(error.response?.data?.mensaje || "Error al procesar la venta");
    }
  };

  return (
    <div style={styles.container}>
      {/* SECCIÓN IZQUIERDA: CATÁLOGO */}
      <div style={styles.catalogoSection}>
        <div style={styles.headerTitle}>
          <PackageSearch size={28} color="#4f46e5" />
          <h2 style={styles.title}>Nueva Venta</h2>
        </div>
        
        <div style={styles.searchWrapper}>
          <Search style={styles.searchIcon} size={20} />
          <input 
            type="text" 
            placeholder="Buscar por código o nombre del producto..." 
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            style={styles.searchInput}
            autoFocus
          />
        </div>

        <div style={styles.productosGrid}>
          {cargando ? (
            <div style={styles.infoState}>Cargando catálogo...</div>
          ) : (
            productosFiltrados.map(producto => (
              <div 
                key={producto.id} 
                style={{
                  ...styles.productoCard, 
                  opacity: producto.stock <= 0 ? 0.6 : 1,
                  pointerEvents: producto.stock <= 0 ? 'none' : 'auto',
                  border: producto.stock <= 3 ? '1px solid #fecaca' : '1px solid #e5e7eb'
                }} 
                onClick={() => agregarAlCarrito(producto)}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <p style={styles.prodNombre}>{producto.nombre}</p>
                    {producto.stock <= 3 && <AlertCircle size={16} color="#ef4444" />}
                </div>
                
                <p style={styles.prodCodigo}><Barcode size={14} /> {producto.codigo}</p>
                
                <div style={styles.prodFooter}>
                  <span style={styles.prodPrecio}>
                    ${Number(producto.precio).toFixed(2)}
                  </span>
                  <span style={{ 
                    ...styles.prodStock,
                    color: producto.stock <= 3 ? '#ef4444' : '#6b7280',
                    backgroundColor: producto.stock <= 3 ? '#fef2f2' : '#f3f4f6'
                  }}>
                    {producto.stock <= 0 ? 'Agotado' : `${producto.stock} disp.`}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* SECCIÓN DERECHA: CARRITO */}
      <div style={styles.carritoSection}>
        <div style={styles.headerTitle}>
          <ShoppingCart size={22} color="#4f46e5" />
          <h3 style={styles.title}>Resumen de Venta</h3>
        </div>
        
        <div style={styles.listaCarrito}>
          {carrito.length === 0 ? (
            <div style={styles.emptyCarrito}>
                <ShoppingCart size={48} color="#d1d5db" />
                <p>El carrito está vacío</p>
            </div>
          ) : (
            carrito.map(item => (
              <div key={item.id} style={styles.itemCarrito}>
                <div style={{ flex: 1 }}>
                  <p style={styles.itemNombre}>{item.nombre}</p>
                  <p style={styles.itemMeta}>${Number(item.precio).toFixed(2)} x {item.cantidad}</p>
                </div>
                <div style={styles.itemSubtotal}>
                  ${(Number(item.precio) * item.cantidad).toFixed(2)}
                </div>
                <button 
                    onClick={() => eliminarDelCarrito(item.id)} 
                    style={styles.deleteBtn}
                    title="Eliminar"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>

        <div style={styles.totalContenedor}>
          <div style={styles.totalRow}>
            <span>Total a pagar:</span>
            <span style={styles.totalMonto}>${total.toFixed(2)}</span>
          </div>
          <button 
            onClick={procesarVenta} 
            style={{
                ...styles.cobrarBtn, 
                backgroundColor: carrito.length === 0 ? '#94a3b8' : '#4f46e5',
                cursor: carrito.length === 0 ? 'not-allowed' : 'pointer'
            }}
            disabled={carrito.length === 0}
          >
            <CreditCard size={20} />
            Confirmar y Cobrar
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { display: 'flex', height: '100vh', gap: '1.5rem', padding: '1.5rem', backgroundColor: '#f8fafc', boxSizing: 'border-box' },
  headerTitle: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' },
  title: { margin: 0, color: '#1e293b', fontSize: '1.4rem', fontWeight: '700' },
  catalogoSection: { flex: 2, display: 'flex', flexDirection: 'column' },
  
  searchWrapper: { position: 'relative', marginBottom: '1.5rem' },
  searchIcon: { position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' },
  searchInput: { width: '100%', padding: '0.8rem 1rem 0.8rem 3rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '1rem', outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box' },
  
  productosGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.2rem', overflowY: 'auto', paddingRight: '5px' },
  productoCard: { backgroundColor: 'white', padding: '1.2rem', borderRadius: '12px', cursor: 'pointer', transition: 'all 0.2s ease' },
  prodNombre: { margin: 0, fontWeight: '600', color: '#334155', fontSize: '1.05rem' },
  prodCodigo: { margin: '0.4rem 0 1rem 0', color: '#94a3b8', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px' },
  prodFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  prodPrecio: { color: '#4f46e5', fontWeight: '700', fontSize: '1.1rem' },
  prodStock: { fontSize: '0.75rem', padding: '4px 8px', borderRadius: '6px', fontWeight: '600' },
  
  carritoSection: { flex: 0.8, backgroundColor: 'white', borderRadius: '16px', padding: '1.5rem', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' },
  listaCarrito: { flex: 1, overflowY: 'auto', marginBottom: '1rem' },
  emptyCarrito: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#94a3b8', gap: '1rem' },
  itemCarrito: { display: 'flex', alignItems: 'center', padding: '1rem 0', borderBottom: '1px solid #f1f5f9' },
  itemNombre: { margin: 0, fontWeight: '600', fontSize: '0.95rem', color: '#334155' },
  itemMeta: { margin: 0, color: '#64748b', fontSize: '0.85rem' },
  itemSubtotal: { fontWeight: '700', color: '#1e293b', marginRight: '1rem' },
  deleteBtn: { backgroundColor: '#fee2e2', color: '#ef4444', border: 'none', borderRadius: '8px', padding: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s' },
  
  totalContenedor: { borderTop: '2px solid #f1f5f9', paddingTop: '1.5rem' },
  totalRow: { display: 'flex', justifyContent: 'space-between', marginBottom: '1.2rem' },
  totalMonto: { fontSize: '1.8rem', fontWeight: '800', color: '#1e293b' },
  cobrarBtn: { width: '100%', padding: '1.2rem', color: 'white', border: 'none', borderRadius: '12px', fontSize: '1.1rem', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', transition: 'all 0.2s' },
  infoState: { textAlign: 'center', padding: '2rem', color: '#64748b' }
};

export default Ventas;