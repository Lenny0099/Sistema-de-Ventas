import axios from 'axios';

const clienteAxios = axios.create({
  // Asegúrate de que este puerto apunte al de tu backend (Node.js)
  baseURL: 'http://localhost:3000/api' 
});

export default clienteAxios;