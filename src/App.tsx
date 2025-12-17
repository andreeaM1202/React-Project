import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { Home, ProductDetail } from './components'
import './index.css'

export default function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <h1><Link to="/">Coffee Products</Link></h1>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
