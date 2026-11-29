import { Link, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CryptoDetailPage from './pages/CryptoDetailPage';
import NotFoundPage from './pages/NotFoundPage';
export default function App() {
  return <div className="page-shell"><a className="skip-link" href="#contenido">Saltar al contenido</a><header className="site-header"><Link className="brand" to="/" aria-label="Pulso Abierto, inicio">Pulso<span>Abierto</span></Link><p>Datos públicos, claros y abiertos</p></header><main id="contenido" className="main-content" tabIndex={-1}><Routes><Route path="/" element={<HomePage />} /><Route path="/criptomonedas/:id" element={<CryptoDetailPage />} /><Route path="*" element={<NotFoundPage />} /></Routes></main><footer className="site-footer"><span>Pulso Abierto · Actividad 3</span><span>Datos de <a href="https://www.coingecko.com/" target="_blank" rel="noreferrer">CoinGecko<span className="visually-hidden"> (abre en una pestaña nueva)</span></a></span></footer></div>;
}
