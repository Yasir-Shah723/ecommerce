import { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import { PageLoader } from './components/ui/Skeleton'
import { useThemeStore } from './store/useThemeStore'
import { useUIStore } from './store/useUIStore'
import About from './pages/About'
import Cart from './pages/Cart'
import Contact from './pages/Contact'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ProductDetail from './pages/ProductDetail'
import Shop from './pages/Shop'
import Wishlist from './pages/Wishlist'

export default function App() {
  const initTheme = useThemeStore((s) => s.init)
  const loading = useUIStore((s) => s.loading)
  const setLoading = useUIStore((s) => s.setLoading)

  useEffect(() => {
    initTheme()
    const t = setTimeout(() => setLoading(false), 1800)
    return () => clearTimeout(t)
  }, [initTheme, setLoading])

  if (loading) return <PageLoader />

  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="product/:id" element={<ProductDetail />} />
        <Route path="cart" element={<Cart />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
