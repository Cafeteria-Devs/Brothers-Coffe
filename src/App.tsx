import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import CartDrawer from './components/cart/CartDrawer'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Sobre from './pages/Sobre'
import Stores from './pages/Stores'
import Contacts from './pages/Contact'
import Products from './pages/Products'
import Comprar from './pages/Comprar'
import LoginPage from './pages/Login'
import CadastroPage from './pages/Cadastro'
import Dashboard from './pages/Dashboard'
import NotFoundPage from './pages/NotFound'
function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Header />
        <CartDrawer />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/restaurantes" element={<Stores />} />
          <Route path="/contatos" element={<Contacts />} />
          <Route path="/cardapio" element={<Products />} />
          <Route path="/comprar" element={<Comprar />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/cadastro" element={<CadastroPage />} />
          <Route path="/admin/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </CartProvider>
  )
}

export default App
