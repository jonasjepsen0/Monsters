import { Routes, Route } from 'react-router-dom'
import { Header } from './components/Header/Header'
import { Footer } from './components/Footer/Footer'
import { Forside } from './pages/Forside'
import { Produkt } from './pages/Produkt'
import { Login } from './pages/Login'
import { OpretBruger } from './pages/OpretBruger'
import { Favoritter } from './pages/Favoritter'
import { OpretProdukt } from './pages/OpretProdukt'
import { SkiftPassword } from './pages/SkiftPassword'

export const App = () => {
  return (
    <>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Forside />} />
          <Route path="/produkt/:id" element={<Produkt />} />
          <Route path="/login" element={<Login />} />
          <Route path="/opret-bruger" element={<OpretBruger />} />
          <Route path="/favoritter" element={<Favoritter />} />
          <Route path="/opret-produkt" element={<OpretProdukt />} />
          <Route path="/skift-password" element={<SkiftPassword />} />
        </Routes>
      </main>

      <Footer />
    </>
  )
}