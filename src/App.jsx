import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import Coleccion from './pages/Coleccion'
import ProductoDetalle from './pages/ProductoDetalle'

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/coleccion" element={<Coleccion />} />
        <Route path="/coleccion/:id" element={<ProductoDetalle />} />
      </Routes>
      <Footer />
    </div>
  )
}
