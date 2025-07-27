import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import Perfil from './components/Perfil';
import Grupos from './components/Grupos';
import DeudaIndividual from './components/DeudaIndividual';
import Resumen from './components/Resumen';
import Historial from './components/Historial';
import SubirRecibo from './components/SubirRecibo';
import Detalle from './components/Detalle';
import LoginPage from './pages/LoginPage'; // Asegúrate que la importación es correcta
import ProtectedRoute from './contexts/ProtectedRoute';
import { AuthProvider } from './contexts/Authcontext';
import './App.css';
import DetalleGrupo from './components/DetalleGrupo';
import { DataProvider } from './contexts/DataContext';
import Notificaciones from './components/Notificaciones';
import CrearGrupo from './components/CrearGrupo';
import UnirseGrupo from './components/UnirseGrupo';


const App = () => {
  // Ya no necesitamos manejar 'grupos' aquí, lo hará el componente si es necesario
  return (
    <Router>
      <AuthProvider>
        <DataProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route 
            path="/*" // Ruta "catch-all" para todo lo que esté protegido
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            } 
          >
            {/* Estas son las rutas anidadas DENTRO del Dashboard */}
            <Route path="resumen" element={<Resumen />} />
            <Route path="perfil" element={<Perfil />} />
            <Route path="grupos" element={<Grupos />} />
            <Route path="deudas" element={<DeudaIndividual />} />
            <Route path="historial" element={<Historial />} />
            <Route path="subir-recibo" element={<SubirRecibo />} />
            <Route path="detalle/:id" element={<Detalle />} />
            <Route path="crear-grupo" element={<CrearGrupo />} />
            <Route path="unirse-grupo" element={<UnirseGrupo />} />
            <Route path="grupos/:groupId" element={<DetalleGrupo />} />
            <Route path="notificaciones" element={<Notificaciones />} />
            {/* Ruta por defecto dentro del dashboard */}
            <Route index element={<Resumen />} />
          </Route>
        </Routes>
        </DataProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;