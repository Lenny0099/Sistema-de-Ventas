// src/pages/Productos.jsx
import { Package, Plus, Search, Edit2, Trash2, AlertCircle } from 'lucide-react';

const Productos = () => {
  // Datos simulados (luego los traeremos del backend con useEffect)
  const productos = [
    { id: 1, codigo: 'TECL001', nombre: 'Teclado Mecánico RGB', categoria: 'Periféricos', precio: 85.00, stock: 15 },
    { id: 2, codigo: 'MOUS002', nombre: 'Mouse Gamer Inalámbrico', categoria: 'Periféricos', precio: 42.50, stock: 3 },
    { id: 3, codigo: 'MONI003', nombre: 'Monitor 27" 144Hz', categoria: 'Monitores', precio: 299.99, stock: 20 },
    { id: 4, codigo: 'CAB004', nombre: 'Cable HDMI 2.1 3m', categoria: 'Accesorios', precio: 15.00, stock: 0 },
  ];

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.titleArea}>
          <Package size={32} color="var(--primary)" />
          <h1 style={styles.title}>Inventario de Productos</h1>
        </div>
        <button style={styles.addBtn}>
          <Plus size={20} />
          Nuevo Producto
        </button>
      </header>

      {/* BARRA DE HERRAMIENTAS: Búsqueda y Filtros */}
      <div style={styles.toolbar}>
        <div style={styles.searchWrapper}>
          <Search style={styles.searchIcon} size={20} />
          <input type="text" placeholder="Buscar por nombre o código..." style={styles.searchInput} />
        </div>
        <select style={styles.filterSelect}>
          <option>Todas las categorías</option>
          <option>Periféricos</option>
          <option>Monitores</option>
        </select>
      </div>

      {/* TABLA MODERNA */}
      <div style={styles.tableCard}>
        <table style={styles.table}>
          <thead style={styles.thead}>
            <tr>
              <th style={styles.th}>Código</th>
              <th style={styles.th}>Nombre</th>
              <th style={styles.th}>Categoría</th>
              <th style={styles.th}>Precio</th>
              <th style={styles.th}>Stock</th>
              <th style={styles.thAction}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((prod) => (
              <tr key={prod.id} style={styles.tr}>
                <td style={styles.tdCode}>{prod.codigo}</td>
                <td style={styles.tdNombre}>{prod.nombre}</td>
                <td style={styles.td}>{prod.categoria}</td>
                <td style={styles.tdPrecio}>${prod.precio.toFixed(2)}</td>
                <td style={styles.td}>
                  <div style={{
                    ...styles.stockBadge,
                    backgroundColor: prod.stock <= 0 ? '#fee2e2' : (prod.stock <= 5 ? '#fffbeb' : '#ecfdf5'),
                    color: prod.stock <= 0 ? 'var(--danger)' : (prod.stock <= 5 ? 'var(--warning)' : 'var(--success)')
                  }}>
                    {prod.stock <= 0 && <AlertCircle size={14} style={{ marginRight: '4px' }} />}
                    {prod.stock <= 0 ? 'Agotado' : `${prod.stock} uds.`}
                  </div>
                </td>
                <td style={styles.tdAction}>
                  <button style={styles.actionBtn} title="Editar"><Edit2 size={16} /></button>
                  <button style={styles.deleteBtn} title="Eliminar"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Estilos profesionales para Inventario (Tabla)
const styles = {
  container: { padding: '1rem' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' },
  titleArea: { display: 'flex', alignItems: 'center', gap: '12px' },
  title: { margin: 0, fontSize: '2rem', fontWeight: '700', color: '#111827' },
  addBtn: { backgroundColor: 'var(--primary)', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '10px', fontSize: '1rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', transition: 'background 0.2s' },
  toolbar: { display: 'flex', gap: '1rem', marginBottom: '1.5rem' },
  searchWrapper: { position: 'relative', flex: 1, display: 'flex', alignItems: 'center' },
  searchIcon: { position: 'absolute', left: '1rem', color: 'var(--text-muted)' },
  searchInput: { width: '100%', padding: '0.75rem 1rem 0.75rem 3rem', borderRadius: '10px', border: '1px solid var(--border)', fontSize: '1rem', outline: 'none', transition: 'border-color 0.2s' },
  filterSelect: { padding: '0.75rem 1rem', borderRadius: '10px', border: '1px solid var(--border)', fontSize: '1rem', color: 'var(--text-main)', backgroundColor: 'white', cursor: 'pointer' },
  tableCard: { backgroundColor: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--border)', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left' },
  thead: { backgroundColor: '#f9fafb', borderBottom: '2px solid var(--border)' },
  th: { padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: '600', fontSize: '0.85rem', textTransform: 'uppercase' },
  thAction: { padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: '600', fontSize: '0.85rem', textTransform: 'uppercase', textAlign: 'right' },
  tr: { borderBottom: '1px solid var(--border)', transition: 'background-color 0.1s' },
  td: { padding: '1rem 1.5rem', color: 'var(--text-main)', fontSize: '0.95rem' },
  tdCode: { padding: '1rem 1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '500', fontFamily: 'monospace' },
  tdNombre: { padding: '1rem 1.5rem', color: 'var(--text-main)', fontSize: '0.95rem', fontWeight: '600' },
  tdPrecio: { padding: '1rem 1.5rem', color: 'var(--success)', fontSize: '1rem', fontWeight: '700' },
  tdAction: { padding: '1rem 1.5rem', textAlign: 'right', display: 'flex', gap: '8px', justifyContent: 'flex-end' },
  actionBtn: { border: 'none', padding: '6px', borderRadius: '6px', backgroundColor: '#eef2ff', color: 'var(--primary)', cursor: 'pointer' },
  deleteBtn: { border: 'none', padding: '6px', borderRadius: '6px', backgroundColor: '#fee2e2', color: 'var(--danger)', cursor: 'pointer' },
  stockBadge: { display: 'inline-flex', alignItems: 'center', padding: '4px 8px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: '600' },
};

export default Productos;