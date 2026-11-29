import { Link } from 'react-router-dom';
export default function NotFoundPage() {
  return <section className="panel"><p className="eyebrow">ERROR 404</p><h1>Página no encontrada</h1><p>La dirección ingresada no existe en Pulso Abierto.</p><Link to="/">Volver al inicio</Link></section>;
}
