// src/pages/Dashboard.jsx
import { useState, useEffect } from 'react';
import clienteAxios from '../api/axios';
import { DollarSign, Package, AlertTriangle, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    ventasHoy: 0,
    totalProductos: 0,
    stockBajo: 0
  });

  useEffect(() => {
    const cargarStats = async () => {
      try {
        const res = await clienteAxios.get('/reportes/dashboard-stats');
        setStats(res.data);
      } catch (error) {
        console.error("Error al cargar estadísticas", error);
      }
    };
    cargarStats();
  }, []);

  // Configuramos las tarjetas con los datos REALES del estado
  const dashboardCards = [
    { title: 'Ventas Hoy', value: `$${Number(stats.ventasHoy).toFixed(2)}`, icon: DollarSign, color: '#10b981' },
    { title: 'Productos en Stock', value: stats.totalProductos, icon: Package, color: '#4f46e5' },
    { title: 'Alertas de Stock', value: stats.stockBajo, icon: AlertTriangle, color: '#ef4444' },
    { title: 'Estado Sistema', value: 'Activo', icon: TrendingUp, color: '#f59e0b' },
  ];

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Panel de Control</h1>
        <p style={styles.subtitle}>Datos reales extraídos de tu inventario.</p>
      </header>

      <div style={styles.statsGrid}>
        {dashboardCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div key={index} style={styles.statCard}>
              <div style={{ ...styles.iconCircle, backgroundColor: `${card.color}15` }}>
                <Icon size={24} color={card.color} />
              </div>
              <p style={styles.cardLabel}>{card.title}</p>
              <h2 style={styles.cardValue}>{card.value}</h2>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '1rem' },
  header: { marginBottom: '2.5rem' },
  title: { margin: 0, fontSize: '2rem', fontWeight: '700', color: '#111827' },
  subtitle: { margin: '0.5rem 0 0 0', color: 'var(--text-muted)', fontSize: '1rem' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', marginBottom: '2rem' },
  statCard: { backgroundColor: 'var(--bg-card)', padding: '1.5rem', borderRadius: '16px', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)', border: '1px solid var(--border)' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' },
  iconCircle: { width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  changeBadge: { fontSize: '0.75rem', fontWeight: '600', padding: '4px 8px', borderRadius: '6px' },
  cardLabel: { margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '500' },
  cardValue: { margin: '0.5rem 0 0 0', fontSize: '2.2rem', fontWeight: '800', color: 'var(--text-main)' },
  chartPlaceholder: { backgroundColor: 'var(--bg-card)', padding: '2rem', borderRadius: '16px', border: '1px solid var(--border)', textAlign: 'center', minHeight: '300px' },
  textMuted: { color: 'var(--text-muted)' }
};

export default Dashboard;