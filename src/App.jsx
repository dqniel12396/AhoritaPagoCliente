import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import Perfil from './components/Perfil';
import Grupos from './components/Grupos';
import DeudaIndividual from './components/DeudaIndividual';
import Resumen from './components/Resumen';
import Historial from './components/Historial';
import SubirRecibo from './components/SubirRecibo';
import Detalle from './components/Detalle';
import Login from './pages/LoginPage';
import ProtectedRoute from './contexts/ProtectedRoute';
import { AuthProvider } from './contexts/Authcontext';
import './App.css';


const App = () => {
  const [grupos, setGrupos] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setGrupos([
        { id: 1, titulo: "Grupo Amigos", miembros: 5 },
        { id: 2, titulo: "Grupo Familia", miembros: 4 },
      ]);
    }, 1000);
  }, []);

  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          >
            <Route index element={<Resumen />} />
            <Route path="perfil" element={<Perfil />} />
            <Route path="grupos" element={<Grupos grupos={grupos} />} />
            <Route path="deudas" element={<DeudaIndividual />} />
            <Route path="resumen" element={<Resumen />} />
            <Route path="historial" element={<Historial />} />
            <Route path="subir-recibo" element={<SubirRecibo />} />
            <Route path="detalle/:id" element={<Detalle />} />
          </Route>
        </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App;
