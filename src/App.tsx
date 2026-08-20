import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LocaleProvider } from './i18n/LocaleProvider'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './routes/Home'
import Shop from './routes/Shop'
import Collections from './routes/Collections'
import Studio from './routes/Studio'
import Product from './routes/Product'
import Custom from './routes/Custom'
import NotFound from './routes/NotFound'
import AdminGate from './routes/admin/AdminGate'
import Dashboard from './routes/admin/Dashboard'

function Site() {
  return (
    <>
      <Nav />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/custom" element={<Custom />} />
          <Route path="/product/:slug" element={<Product />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <LocaleProvider>
      <BrowserRouter>
        <a className="skip" href="#main">Skip to content</a>
        <Routes>
          <Route path="/admin" element={<AdminGate><Dashboard /></AdminGate>} />
          <Route path="*" element={<Site />} />
        </Routes>
      </BrowserRouter>
    </LocaleProvider>
  )
}
