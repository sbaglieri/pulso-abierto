import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../src/App';
import { getPrices } from '../src/services/cryptoService';
import { useFavoritesStore } from '../src/stores/favoritesStore';

const data = { bitcoin: { usd: 100 }, ethereum: { usd: 50 }, solana: { usd: 10 } };
const ok = () => ({ ok: true, json: async () => data }) as Response;
beforeEach(() => { localStorage.clear(); useFavoritesStore.setState({ favorites: [] }); });
afterEach(() => vi.unstubAllGlobals());

describe('Consulta y favoritos', () => {
  it('muestra carga, resultados y comparte favoritos entre listado y detalle', async () => {
    let resolve!: (value: Response) => void;
    vi.stubGlobal('fetch', vi.fn().mockImplementationOnce(() => new Promise<Response>(r => { resolve = r; })).mockResolvedValue(ok()));
    const user = userEvent.setup();
    render(<MemoryRouter><App /></MemoryRouter>);
    await user.click(screen.getByRole('button', { name: 'Consultar precios' }));
    expect(screen.getByRole('button', { name: /Consultando/ })).toBeDisabled();
    resolve(ok());
    const button = await screen.findByRole('button', { name: 'Marcar Bitcoin como favorita' });
    await user.click(button);
    expect(screen.getByRole('button', { name: 'Quitar Bitcoin de favoritas' })).toHaveAttribute('aria-pressed', 'true');
    expect(JSON.parse(localStorage.getItem('pulso-abierto-favoritas')!).state.favorites).toEqual(['bitcoin']);
    await user.click(screen.getByRole('link', { name: 'Ver detalle de Bitcoin' }));
    expect(screen.getByRole('button', { name: 'Quitar Bitcoin de favoritas' })).toHaveAttribute('aria-pressed', 'true');
    await user.click(screen.getByRole('button', { name: 'Quitar Bitcoin de favoritas' }));
    expect(screen.getByRole('button', { name: 'Marcar Bitcoin como favorita' })).toHaveAttribute('aria-pressed', 'false');
    expect(JSON.parse(localStorage.getItem('pulso-abierto-favoritas')!).state.favorites).toEqual([]);
  });
  it('recupera la selección y su eliminación desde almacenamiento', async () => {
    useFavoritesStore.getState().toggleFavorite('bitcoin');
    const saved = localStorage.getItem('pulso-abierto-favoritas')!;
    useFavoritesStore.setState({ favorites: [] });
    localStorage.setItem('pulso-abierto-favoritas', saved);
    await useFavoritesStore.persist.rehydrate();
    expect(useFavoritesStore.getState().favorites).toEqual(['bitcoin']);
    useFavoritesStore.getState().toggleFavorite('bitcoin');
    const removed = localStorage.getItem('pulso-abierto-favoritas')!;
    useFavoritesStore.setState({ favorites: ['bitcoin'] });
    localStorage.setItem('pulso-abierto-favoritas', removed);
    await useFavoritesStore.persist.rehydrate();
    expect(useFavoritesStore.getState().favorites).toEqual([]);
    expect(Object.keys(JSON.parse(removed).state)).toEqual(['favorites']);
  });
  it('muestra el error y permite reintentar', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValueOnce({ ok: false, status: 500 }).mockResolvedValueOnce(ok()));
    const user = userEvent.setup(); render(<MemoryRouter><App /></MemoryRouter>);
    await user.click(screen.getByRole('button', { name: 'Consultar precios' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo consultar CoinGecko');
    await user.click(screen.getByRole('button', { name: 'Volver a intentar' }));
    expect(await screen.findByRole('button', { name: 'Marcar Bitcoin como favorita' })).toBeInTheDocument();
  });
});
describe('Servicio', () => {
  it('transforma los datos recibidos', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(ok()));
    const result = await getPrices('usd');
    expect(result).toHaveLength(3); expect(result[0]).toMatchObject({ id: 'bitcoin', name: 'Bitcoin', price: 100 });
  });
  it('rechaza respuestas HTTP no exitosas', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));
    await expect(getPrices('usd')).rejects.toThrow('No se pudo consultar CoinGecko');
  });
});
