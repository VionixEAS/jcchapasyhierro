import Cotizador from '../components/ui/Cotizador';

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black p-4">
      <h1 className="text-2xl font-bold mb-4">Bienvenido a JC Chapas</h1>
      <Cotizador />
    </main>
  );
}
