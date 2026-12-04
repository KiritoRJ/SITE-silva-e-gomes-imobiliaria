import { MessageCircle } from 'lucide-react';

interface WhatsAppFloatingProps {
  phone: string;
}

export default function WhatsAppFloating({ phone }: WhatsAppFloatingProps) {
  const handleClick = () => {
    const clean = phone.replace(/\D/g, '');
    window.open(`https://wa.me/55${clean}?text=Olá,%20vim%20através%20do%20site%20da%20Silva%20e%20Gomes%20e%20gostaria%20de%20atendimento.`, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      aria-label="Contato WhatsApp"
      className="fixed bottom-6 right-6 z-40 bg-[#0d3d34] hover:bg-[#134e48] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center group border-2 border-amber-400/80"
    >
      <MessageCircle className="w-7 h-7 fill-current text-amber-300" />
      <span className="absolute right-full mr-3 bg-[#0d3d34] text-white text-xs font-bold py-2 px-3.5 rounded-xl shadow-xl border border-amber-400/30 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Fale conosco no WhatsApp!
      </span>
    </button>
  );
}
