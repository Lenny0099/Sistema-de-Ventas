import { useState } from 'react';
import clienteAxios from '../api/axios';
import { useNavigate } from 'react-router-dom';
// Iconos para darle nivel al diseño
import { LogIn, Mail, Lock, AlertCircle } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const respuesta = await clienteAxios.post('/auth/login', { email, password });
      localStorage.setItem('token', respuesta.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.mensaje || "Error al conectar con el servidor");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Encabezado del Login */}
        <div style={styles.header}>
          <div style={styles.iconCircle}>
            <LogIn size={30} color="#4f46e5" />
          </div>
          <h2 style={styles.title}>Bienvenido de nuevo</h2>
          <p style={styles.subtitle}>Ingresa tus credenciales para acceder</p>
        </div>

        {error && (
          <div style={styles.errorBadge}>
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={onSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Correo Electrónico</label>
            <div style={styles.inputWrapper}>
              <Mail style={styles.innerIcon} size={20} />
              <input 
                type="email" 
                placeholder="ejemplo@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={styles.input}
                required
              />
            </div>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Contraseña</label>
            <div style={styles.inputWrapper}>
              <Lock style={styles.innerIcon} size={20} />
              <input 
                type="password" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
                required
              />
            </div>
          </div>

          <button type="submit" style={styles.button}>
            Entrar al Sistema
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #d6e6f8 0%, #1406da 100%)',
    fontFamily: "'Inter', sans-serif"
  },
  card: {
    backgroundColor: 'white',
    padding: '2.5rem',
    borderRadius: '20px',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    width: '100%',
    maxWidth: '420px',
  },
  header: { textAlign: 'center', marginBottom: '2rem' },
  iconCircle: {
    width: '60px',
    height: '60px',
    backgroundColor: '#eef2ff',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 1rem auto'
  },
  title: { margin: 0, fontSize: '1.5rem', fontWeight: '700', color: '#111827' },
  subtitle: { margin: '0.5rem 0 0 0', color: '#6b7280', fontSize: '0.9rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '1.2rem' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '0.5rem' },
  label: { fontSize: '0.85rem', fontWeight: '600', color: '#374151' },
  inputWrapper: { position: 'relative', display: 'flex', alignItems: 'center' },
  innerIcon: { position: 'absolute', left: '12px', color: '#9ca3af' },
  input: {
    width: '100%',
    padding: '0.75rem 0.75rem 0.75rem 2.5rem',
    borderRadius: '10px',
    border: '1px solid #d1d5db',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.2s',
    boxSizing: 'border-box'
  },
  button: {
    backgroundColor: '#0347c4',
    color: 'white',
    padding: '0.8rem',
    borderRadius: '10px',
    border: 'none',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '0.5rem',
    transition: 'background 0.2s'
  },
  errorBadge: {
    backgroundColor: '#fef2f2',
    color: '#b91c1c',
    padding: '0.75rem',
    borderRadius: '8px',
    marginBottom: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '0.85rem'
  }
};

export default Login;