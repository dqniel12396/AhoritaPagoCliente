// src/App.jsx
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
import DetalleGrupo from './components/DetalleGrupo';
import Notificaciones from './components/Notificaciones';
import CrearGrupo from './components/CrearGrupo';
import UnirseGrupo from './components/UnirseGrupo';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProtectedRoute from './contexts/ProtectedRoute';
import { AuthProvider } from './contexts/Authcontext';

import './App.css';

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Públicas */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Privadas (dashboard) */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          >
            <Route index element={<Resumen />} />
            <Route path="resumen" element={<Resumen />} />
            <Route path="perfil" element={<Perfil />} />
            <Route path="grupos" element={<Grupos />} />
            <Route path="grupos/:groupId" element={<DetalleGrupo />} />
            <Route path="deudas" element={<DeudaIndividual />} />
            <Route path="historial" element={<Historial />} />
            <Route path="subir-recibo" element={<SubirRecibo />} />
            <Route path="detalle/:id" element={<Detalle />} />
            <Route path="crear-grupo" element={<CrearGrupo />} />
            <Route path="unirse-grupo" element={<UnirseGrupo />} />
            <Route path="notificaciones" element={<Notificaciones />} />
          </Route>
        </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App;
