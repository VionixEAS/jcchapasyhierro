'use client';
import { useState } from 'react';

export default function Cotizador() {
  const [cantidad, setCantidad] = useState('');
  const [precio, setPrecio] = useState(25000);
  const [total, setTotal] = useState(0);

  const calcular = () => {
    setTotal(Number(cantidad) * precio);
  };

  const enviarWhatsapp = () => {
    const mensaje = \`Hola, quiero cotizar ${cantidad} unidades. Total: Gs. ${total}\`;
    const url = \`https://wa.me/595971888289?text=\${encodeURIComponent(mensaje)}\`;
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-4">
      <input
        type="number"
        placeholder="Cantidad"
        value={cantidad}
        onChange={(e) => setCantidad(e.target.value)}
        className="border px-2 py-1 w-full"
      />
      <button onClick={calcular} className="bg-red-600 text-white px-4 py-2 rounded">Calcular</button>
      <p>Total: Gs. {total}</p>
      <button onClick={enviarWhatsapp} className="bg-green-600 text-white px-4 py-2 rounded">Enviar por WhatsApp</button>
    </div>
  );
}
