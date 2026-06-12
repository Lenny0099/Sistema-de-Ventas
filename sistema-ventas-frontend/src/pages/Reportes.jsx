import { useState, useEffect } from 'react';
import clienteAxios from '../api/axios';
import { Calendar, Download, FileText, TrendingUp, Filter } from 'lucide-react';

const Reportes = () => {
  // Por defecto: desde el primero del mes hasta hoy
  const hoy = new Date().toISOString().split('T')[0];
  const inicioMes = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0];

  const [fechaInicio, setFechaInicio] = useState(inicioMes);
  const [fechaFin, setFechaFin] = useState(hoy);
  const [ventas, setVentas] = useState([]);

  const cargarReporte = async () => {
    try {
      const res = await clienteAxios.get(`/reportes/ventas-rango?inicio=${fechaInicio}&fin=${fechaFin}`);
      setVentas(res.data);
    } catch (error) {
      console.error("Error al cargar reporte", error);
    }
  };

  useEffect(() => {
    cargarReporte();
  }, []);

  const totalPeriodo = ventas.reduce((s, v) => s + Number(v.total), 0);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.title}>Reportes de Ventas</h1>
          <p style={styles.subtitle}>Analiza el rendimiento de tu negocio por periodos.</p>
        </div>
        <button style={styles.exportBtn} onClick={() => window.print()}>
          <Download size={18} /> Exportar PDF
        </button>
      </header>

      {/* BARRA DE FILTROS (UX: Fácil de usar) */}
      <div style={styles.filterCard}>
        <div style={styles.inputGroup}>
          <Calendar size={18} color="#64748b" />
          <input type="date" value={fechaInicio} onChange={(e) => setFechaInicio(e.target.value)} style={styles.dateInput} />
        </div>
        <span style={{ color: '#94a3b8' }}>hasta</span>
        <div style={styles.inputGroup}>
          <Calendar size={18} color="#64748b" />
          <input type="date" value={fechaFin} onChange={(e) => setFechaFin(e.target.value)} style={styles.dateInput} />
        </div>
        <button style={styles.filterBtn} onClick={cargarReporte}>
          <Filter size={18} /> Filtrar Datos
        </button>
      </div>

      {/* RESUMEN RÁPIDO */}
      <div style={styles.summaryGrid}>
        <div style={styles.miniCard}>
          <TrendingUp size={24} color="#10b981" />
          <div>
            <p style={styles.miniLabel}>Total Vendido en el Periodo</p>
            <h2 style={styles.miniValue}>${totalPeriodo.toFixed(2)}</h2>
          </div>
        </div>
        <div style={styles.miniCard}>
          <FileText size={24} color="#4f46e5" />
          <div>
            <p style={styles.miniLabel}>Cantidad de Tickets</p>
            <h2 style={styles.miniValue}>{ventas.length}</h2>
          </div>
        </div>
      </div>

      {/* TABLA DE DETALLES */}
      <div style={styles.tableCard}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.thead}>
              <th style={styles.th}>ID Venta</th>
              <th style={styles.th}>Fecha y Hora</th>
              <th style={styles.th}>Artículos</th>
              <th style={styles.th}>Total Cobrado</th>
            </tr>
          </thead>
          <tbody>
            {ventas.map(v => (
              <tr key={v.id} style={styles.tr}>
                <td style={styles.tdId}>#{v.id}</td>
                <td style={styles.td}>{new Date(v.fecha).toLocaleString()}</td>
                <td style={styles.td}>{v.items} productos</td>
                <td style={styles.tdTotal}>${Number(v.total).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '1rem' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' },
  title: { margin: 0, fontSize: '1.8rem', fontWeight: '800' },
  subtitle: { color: '#64748b', margin: '5px 0 0 0' },
  exportBtn: { display: 'flex', alignItems: 'center', gap: '8px', padding: '0.6rem 1.2rem', borderRadius: '8px', border: '1px solid #e2e8f0', backgroundColor: 'white', fontWeight: '600', cursor: 'pointer' },
  filterCard: { backgroundColor: 'white', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' },
  inputGroup: { display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid #e2e8f0', padding: '8px 12px', borderRadius: '8px' },
  dateInput: { border: 'none', outline: 'none', fontSize: '0.95rem', color: '#1e293b' },
  filterBtn: { backgroundColor: '#4f46e5', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' },
  summaryGrid: { display: 'flex', gap: '1.5rem', marginBottom: '2rem' },
  miniCard: { flex: 1, backgroundColor: 'white', padding: '1.5rem', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '1.2rem' },
  miniLabel: { margin: 0, color: '#64748b', fontSize: '0.85rem', fontWeight: '600' },
  miniValue: { margin: 0, fontSize: '1.5rem', fontWeight: '800', color: '#1e293b' },
  tableCard: { backgroundColor: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse' },
  thead: { backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', textAlign: 'left' },
  th: { padding: '1rem', color: '#64748b', fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: '700' },
  tr: { borderBottom: '1px solid #f1f5f9' },
  td: { padding: '1rem', color: '#1e293b' },
  tdId: { padding: '1rem', color: '#94a3b8', fontWeight: '600' },
  tdTotal: { padding: '1rem', fontWeight: '800', color: '#10b981', textAlign: 'right' }
};

export default Reportes;