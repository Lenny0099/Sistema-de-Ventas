// src/store/authStore.js
import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  usuario: null, // Si es null, nadie ha iniciado sesión
  
  // Función para guardar los datos del usuario al loguearse
  login: (datosUsuario) => set({ usuario: datosUsuario }),
  
  // Función para borrar al usuario al cerrar sesión
  logout: () => set({ usuario: null }),
}));