import { useState } from 'react';
import { X, Bed, Bath, Maximize, MapPin, Phone, Building2, CheckCircle2 } from 'lucide-react';
import { Property, SiteSettings } from '../types';

interface PropertyModalProps {
  property: Property | null;
  settings: SiteSettings;
  onClose: () => void;
}

export default function PropertyModal({ property, settings, onClose }: PropertyModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!property) return null;

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(val);
  };

  const handleWhatsAppInquiry = () => {
    const phone = settings.phones[0].replace(/\D/g, '');
    const message = encodeURIComponent(`Olá! Vi os detalhes do imóvel ${property.code} - ${property.title} (${formatCurrency(property.price)}) no site da Silva e Gomes e gostaria de agendar uma visita.`);
    window.open(`https://wa.me/55${phone}?text=${message}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-emerald-950/10 animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-100 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <span className="bg-[#0d3d34]/10 text-[#0d3d34] font-mono text-xs px-3 py-1 rounded-xl font-bold">
              {property.code}
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${property.status === 'Venda' ? 'bg-[#0d3d34] text-amber-300' : 'bg-blue-700 text-white'}`}>
              {property.status}
            </span>
            <span className="text-xs font-semibold text-slate-500 uppercase">{property.type}</span>
          </div>
          <button 
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          {/* Gallery */}
          <div className="space-y-3">
            <div className="relative h-72 sm:h-96 rounded-3xl overflow-hidden bg-slate-900 shadow-md">
              <img
                src={property.imageUrls[activeImageIndex] || property.imageUrls[0]}
                alt={property.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-black/60 text-white px-3 py-1.5 rounded-xl text-xs font-semibold backdrop-blur-sm">
                Foto {activeImageIndex + 1} de {property.imageUrls.length}
              </div>
            </div>

            {property.imageUrls.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {property.imageUrls.map((url, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-20 rounded-2xl overflow-hidden shrink-0 border-2 transition-all ${activeImageIndex === idx ? 'border-[#0d3d34] scale-105 shadow-md' : 'border-slate-200 opacity-70 hover:opacity-100'}`}
                  >
                    <img src={url} alt={`Miniatura ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
                  <MapPin className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>{property.location}</span>
                </div>
                <h1 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-bold text-slate-900">
                  {property.title}
                </h1>
              </div>

              {/* Specs */}
              {property.type !== 'Terreno' && (
                <div className="grid grid-cols-3 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="text-center p-2">
                    <Bed className="w-5 h-5 text-[#0d3d34] mx-auto mb-1" />
                    <p className="text-xs text-slate-500 font-medium">Quartos</p>
                    <p className="text-base font-bold text-slate-900">{property.bedrooms}</p>
                  </div>
                  <div className="text-center p-2 border-x border-slate-200">
                    <Bath className="w-5 h-5 text-[#0d3d34] mx-auto mb-1" />
                    <p className="text-xs text-slate-500 font-medium">Banheiros</p>
                    <p className="text-base font-bold text-slate-900">{property.bathrooms}</p>
                  </div>
                  <div className="text-center p-2">
                    <Maximize className="w-5 h-5 text-[#0d3d34] mx-auto mb-1" />
                    <p className="text-xs text-slate-500 font-medium">Área</p>
                    <p className="text-base font-bold text-slate-900">{property.area} m²</p>
                  </div>
                </div>
              )}

              {property.type === 'Terreno' && (
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center gap-4">
                  <Maximize className="w-6 h-6 text-[#0d3d34]" />
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Área Total do Terreno</p>
                    <p className="text-lg font-bold text-slate-900">{property.area} m²</p>
                  </div>
                </div>
              )}

              <div>
                <h3 className="text-base font-bold text-slate-900 mb-2">Sobre este imóvel</h3>
                <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                  {property.description}
                </p>
              </div>

              <div className="bg-emerald-50/80 border border-emerald-200/60 rounded-2xl p-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#0d3d34] uppercase">Garantia Silva e Gomes</h4>
                  <p className="text-xs text-emerald-800 mt-0.5">
                    Este imóvel possui documentação analisada por nossa equipe jurídica e contábil, garantindo uma transação 100% segura e desimpedida.
                  </p>
                </div>
              </div>
            </div>

            {/* Sidebar Pricing & WhatsApp CTA */}
            <div className="bg-[#fafaf9] p-6 rounded-3xl border border-emerald-950/10 flex flex-col justify-between space-y-6 h-fit">
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase">Valor de Avaliação</p>
                <p className="text-3xl font-extrabold text-[#0d3d34] mt-1">
                  {formatCurrency(property.price)}
                  {property.status === 'Aluguel' && <span className="text-sm font-normal text-slate-500">/mês</span>}
                </p>
                <p className="text-xs text-amber-700 font-semibold mt-1">Suporte completo para financiamento bancário</p>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-200">
                <button
                  onClick={handleWhatsAppInquiry}
                  className="w-full bg-[#0d3d34] hover:bg-[#134e48] text-white py-4 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-md"
                >
                  <Phone className="w-4 h-4 text-amber-400" /> Agendar Visita no WhatsApp
                </button>
                <a
                  href={`https://wa.me/55${settings.phones[1].replace(/\D/g, '')}?text=Olá,%20gostaria%20de%20tirar%20dúvidas%20sobre%20o%20imóvel%20${property.code}.`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 py-3 rounded-2xl font-semibold text-xs transition-all flex items-center justify-center gap-2"
                >
                  Falar no 2º WhatsApp ({settings.phones[1]})
                </a>
              </div>

              <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-200 flex items-center justify-center gap-1">
                <Building2 className="w-4 h-4 text-emerald-700" /> Silva e Gomes Negócios
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
