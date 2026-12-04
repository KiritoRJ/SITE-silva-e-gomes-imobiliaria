import { useState } from 'react';
import { Bed, Bath, Maximize, MapPin, Search, Phone, Eye, Building2, Sparkles } from 'lucide-react';
import { Property, SiteSettings } from '../types';

interface PropertyListProps {
  properties: Property[];
  settings: SiteSettings;
  onSelectProperty: (property: Property) => void;
  initialTypeFilter?: string;
  initialStatusFilter?: string;
}

export default function PropertyList({
  properties,
  settings,
  onSelectProperty,
  initialTypeFilter = 'all',
  initialStatusFilter = 'all'
}: PropertyListProps) {
  const [selectedType, setSelectedType] = useState<string>(initialTypeFilter);
  const [selectedStatus, setSelectedStatus] = useState<string>(initialStatusFilter);
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredProperties = properties.filter(prop => {
    const matchesType = selectedType === 'all' || prop.type === selectedType;
    const matchesStatus = selectedStatus === 'all' || prop.status === selectedStatus;
    const matchesSearch = searchTerm === '' || 
      prop.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prop.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prop.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prop.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesStatus && matchesSearch;
  });

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(val);
  };

  const handleWhatsAppInquiry = (prop: Property, e: React.MouseEvent) => {
    e.stopPropagation();
    const phone = settings.phones[0].replace(/\D/g, '');
    const message = encodeURIComponent(`Olá! Tenho interesse no imóvel ${prop.code} - ${prop.title} (${formatCurrency(prop.price)}). Poderia me passar mais informações?`);
    window.open(`https://wa.me/55${phone}?text=${message}`, '_blank');
  };

  return (
    <section id="imoveis" className="py-20 bg-[#fafaf9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-[#0d3d34]/10 border border-[#0d3d34]/20 text-[#0d3d34] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" /> Catálogo de Imóveis Selecionados
          </div>
          <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0d3d34] tracking-tight">
            Imóveis Exclusivos em Belém e Região
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Casas em condomínio, coberturas, apartamentos e salas comerciais avaliados com rigor técnico e segurança jurídica.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-emerald-950/10 mb-10 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar por código (ex: SG-101), bairro, título..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0d3d34]/40"
              />
            </div>

            {/* Status Filter (Venda / Aluguel) */}
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl w-full sm:w-auto overflow-x-auto">
              <button
                onClick={() => setSelectedStatus('all')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${selectedStatus === 'all' ? 'bg-white text-[#0d3d34] shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
              >
                Todos
              </button>
              <button
                onClick={() => setSelectedStatus('Venda')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${selectedStatus === 'Venda' ? 'bg-[#0d3d34] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
              >
                Para Venda
              </button>
              <button
                onClick={() => setSelectedStatus('Aluguel')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${selectedStatus === 'Aluguel' ? 'bg-[#0d3d34] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
              >
                Para Aluguel
              </button>
            </div>
          </div>

          {/* Type Filters */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-500 uppercase mr-2">Tipo:</span>
            {['all', 'Casa', 'Apartamento', 'Comercial', 'Terreno'].map(type => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${selectedType === type ? 'bg-[#0d3d34] text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
              >
                {type === 'all' ? 'Todos os Tipos' : type}
              </button>
            ))}
          </div>
        </div>

        {/* Property Grid */}
        {filteredProperties.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200">
            <Building2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800">Nenhum imóvel encontrado</h3>
            <p className="text-sm text-slate-500 mt-1">Tente ajustar os filtros ou pesquisar por outro termo.</p>
            <button
              onClick={() => { setSelectedType('all'); setSelectedStatus('all'); setSearchTerm(''); }}
              className="mt-4 bg-[#0d3d34] text-white px-5 py-2.5 rounded-xl text-xs font-semibold hover:bg-[#134e48] transition-all"
            >
              Limpar Filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map(property => (
              <div
                key={property.id}
                onClick={() => onSelectProperty(property)}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-emerald-950/10 flex flex-col group cursor-pointer"
              >
                {/* Image & Badges */}
                <div className="relative h-68 overflow-hidden bg-slate-900">
                  <img
                    src={property.imageUrls[0]}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase shadow-sm ${property.status === 'Venda' ? 'bg-[#0d3d34] text-amber-300 border border-amber-400/30' : 'bg-blue-700 text-white'}`}>
                      {property.status}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-black/60 text-white backdrop-blur-sm">
                      {property.type}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4 bg-white/90 text-[#0d3d34] font-mono font-bold text-xs px-2.5 py-1 rounded-xl shadow-xs backdrop-blur-sm">
                    {property.code}
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <div>
                      <p className="text-[11px] text-amber-300 font-semibold uppercase tracking-wider">Valor de Avaliação</p>
                      <p className="text-2xl font-extrabold text-white">
                        {formatCurrency(property.price)}
                        {property.status === 'Aluguel' && <span className="text-xs font-normal text-slate-200">/mês</span>}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
                      <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span className="truncate">{property.location}</span>
                    </div>
                    <h3 className="font-['Playfair_Display'] text-lg font-bold text-slate-900 group-hover:text-[#0d3d34] transition-colors line-clamp-1">
                      {property.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                      {property.description}
                    </p>
                  </div>

                  {/* Features / Specs */}
                  {property.type !== 'Terreno' && (
                    <div className="grid grid-cols-3 gap-2 py-3 border-t border-b border-slate-100 text-xs text-slate-700 font-semibold">
                      <div className="flex items-center gap-1.5">
                        <Bed className="w-4 h-4 text-[#0d3d34]" />
                        <span>{property.bedrooms} Quartos</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Bath className="w-4 h-4 text-[#0d3d34]" />
                        <span>{property.bathrooms} Banh.</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Maximize className="w-4 h-4 text-[#0d3d34]" />
                        <span>{property.area} m²</span>
                      </div>
                    </div>
                  )}

                  {property.type === 'Terreno' && (
                    <div className="py-3 border-t border-b border-slate-100 text-xs text-slate-700 font-semibold flex items-center gap-1.5">
                      <Maximize className="w-4 h-4 text-[#0d3d34]" />
                      <span>Área total: {property.area} m²</span>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 pt-1">
                    <button
                      onClick={(e) => { e.stopPropagation(); onSelectProperty(property); }}
                      className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                    >
                      <Eye className="w-4 h-4 text-[#0d3d34]" /> Ver Detalhes
                    </button>
                    <button
                      onClick={(e) => handleWhatsAppInquiry(property, e)}
                      className="flex-1 bg-[#0d3d34] hover:bg-[#134e48] text-white py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-xs"
                    >
                      <Phone className="w-4 h-4 text-amber-400" /> WhatsApp
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
