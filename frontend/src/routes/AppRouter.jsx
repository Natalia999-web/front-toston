import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Dashboard from "../features/dashboard/Dashboard";
import GestionUsuarios from "../features/configuracion/Usuarios/GestionUsuarios";
import CategoriaProductos from "../features/produccion/CategoriaProductos/Categoriaproductos";
import Productos from "../features/produccion/Productos/Productos";
import Roles from "../features/configuracion/roles/Roles";
import GestionClientes from "../features/ventas/Clientes/GestionClientes";
import CategoriaInsumos from "../features/compras/categoriainsumos/CategoriaInsumos";
import GestionInsumos from "../features/compras/insumos/GestionInsumos";

// Nuevos componentes de Gestión de Acceso
import Login from "../pages/Login";
import Register from "../pages/Register";
import AccessManagement from "../features/configuracion/ControlAcceso/AccessManagement";
import ProtectedRoute from "../components/ProtectedRoute";
import { initUsers } from "../services/userService";

// Inicializar usuarios en LocalStorage
initUsers();

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas públicas */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Rutas protegidas para Administrador */}
        <Route element={<ProtectedRoute allowedRoles={["administrador"]} />}>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Navigate to="/admin" replace />} />
            <Route path="admin" element={<Dashboard />} />
            <Route path="usuarios" element={<GestionUsuarios />} />   
            <Route path="categorias_productos" element={<CategoriaProductos />} />
            <Route path="products" element={<Productos/>} /> 
            <Route path="roles" element={<Roles />} /> 
            <Route path="clientes" element={<GestionClientes/>} />
            <Route path="categorias_insumos" element={<CategoriaInsumos />} />
            <Route path="gestion-insumos" element={<GestionInsumos/>} />
            
            {/* Nuevo módulo Gestión de Acceso */}
            <Route path="control-acceso" element={<AccessManagement />} />
          </Route>
        </Route>

        {/* Rutas protegidas para Cliente */}
        <Route element={<ProtectedRoute allowedRoles={["cliente"]} />}>
          <Route path="/cliente" element={<MainLayout />}>
            <Route index element={<Navigate to="pedidos" replace />} />
            <Route path="pedidos" element={<h1>Mis Pedidos (En construcción)</h1>} />
            <Route path="perfil" element={<h1>Mi Perfil (En construcción)</h1>} />
          </Route>
        </Route>

        {/* Ruta 404 */}
        <Route path="*" element={<h1>404 - Página no encontrada</h1>} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
