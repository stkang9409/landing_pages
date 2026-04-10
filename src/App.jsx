import { Routes, Route } from 'react-router-dom'
import Gallery from './components/Gallery'
import SaasPage from './pages/saas/SaasPage'
import PortfolioPage from './pages/portfolio/PortfolioPage'
import StartupPage from './pages/startup/StartupPage'
import CreativePage from './pages/creative/CreativePage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Gallery />} />
      <Route path="/pages/saas" element={<SaasPage />} />
      <Route path="/pages/portfolio" element={<PortfolioPage />} />
      <Route path="/pages/startup" element={<StartupPage />} />
      <Route path="/pages/creative" element={<CreativePage />} />
    </Routes>
  )
}

export default App
