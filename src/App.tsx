/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, ChevronUp, Flame, Star, UtensilsCrossed, ShoppingCart, Minus, Plus, MessageCircle, X, Instagram } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion, AnimatePresence } from 'motion/react';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Data ---
const menuData = {
  "categorias": [
    {
      "nombre": "PLATOS CRIOLLOS",
      "items": [
        {"id": "c1", "nombre": "Bistec A Lo Pobre", "descripcion": "Huevo Frito, Hotdog, Maduro, Papas Fritas", "precio": 28.00},
        {"id": "c2", "nombre": "Lomo Saltado A Lo Pobre", "descripcion": "Huevo Frito, Maduro Y Hotdog", "precio": 28.00},
        {"id": "c3", "nombre": "Chuleta A La Parrilla Con Patacón", "descripcion": "Chuleta de cerdo marinada y dorada a la parrilla", "precio": 22.00},
        {"id": "c4", "nombre": "Chicharrón De Chancho Con Patacón", "descripcion": "Chancho crocante con acompañamiento", "precio": 25.00},
        {"id": "c5", "nombre": "Lomo Saltado", "descripcion": "Carne de res salteada con cebolla y tomate", "precio": 20.00},
        {"id": "c6", "nombre": "Pollo Saltado", "descripcion": "Pollo salteado con vegetales", "precio": 20.00},
        {"id": "c7", "nombre": "Milanesa De Pollo Con Papa Frita", "descripcion": "Filete de pollo empanizado y papas", "precio": 25.00},
        {"id": "c8", "nombre": "Chicharrón De Pollo Papa Frita + Arroz", "descripcion": "Trozos de pollo fritos crocantes", "precio": 22.00},
        {"id": "c9", "nombre": "Chaufa Regional", "descripcion": "Cecina, Chorizo + Maduro Frito", "precio": 25.00},
        {"id": "c10", "nombre": "Cecina + Chorizo Con Patacón", "descripcion": "Plato típico de la selva", "precio": 20.00},
        {"id": "c11", "nombre": "Pollo A La Plancha", "descripcion": "Pechuga de pollo a la plancha", "precio": 20.00},
        {"id": "c12", "nombre": "Pollo A La Parrilla", "descripcion": "Pierna o encuentro a la parrilla", "precio": 20.00},
        {"id": "c13", "nombre": "Chaufa Con Pollo", "descripcion": "Arroz chaufa tradicional con pollo", "precio": 20.00},
        {"id": "c14", "nombre": "Chaufa De Cerdo O Carne", "descripcion": "Arroz chaufa con carne de cerdo", "precio": 22.00},
        {"id": "c15", "nombre": "Brochetas De Pollo", "descripcion": "Ensalada + Papa Frita", "precio": 20.00},
        {"id": "c16", "nombre": "Tallarín Saltado De Pollo O Carne", "descripcion": "Pasta salteada al estilo peruano", "precio": 20.00}
      ]
    },
    {
      "nombre": "ESPECIALIDAD DE LA CASA",
      "items": [
        {"id": "e1", "nombre": "Arroz Con Pato", "descripcion": "Pato tierno con arroz a la chiclayana", "precio": 25.00},
        {"id": "e2", "nombre": "Chuleta En Salsa BBQ", "descripcion": "Salsa BBQ casera y chuleta tierna", "precio": 25.00},
        {"id": "e3", "nombre": "Tallarín Verde Con Milanesa", "descripcion": "Pasta al pesto peruano con milanesa", "precio": 27.00},
        {"id": "e4", "nombre": "Tallarín A Lo Alfredo Con Pollo A La Plancha", "descripcion": "Crema de leche y jamón", "precio": 27.00},
        {"id": "e5", "nombre": "Tallarín A La Huancaína Con Langostinos", "descripcion": "Salsa huancaína cremosa", "precio": 28.00},
        {"id": "e6", "nombre": "Tallarín A La Huancaína Con Lomo Saltado", "descripcion": "Combinación perfecta de costa y sierra", "precio": 28.00}
      ]
    },
    {
      "nombre": "COMBOS Y RONDAS",
      "items": [
        {"id": "cr1", "nombre": "Combo: Arroz Con Pato + Ceviche", "descripcion": "Dúo clásico norteño", "precio": 35.00},
        {"id": "cr2", "nombre": "Combo: Arroz Con Pato + Leche De Tigre", "descripcion": "Para un almuerzo completo", "precio": 35.00},
        {"id": "cr3", "nombre": "Combo: Arroz Con Pato + Huancaína + Ceviche", "descripcion": "Trío de sabores", "precio": 38.00},
        {"id": "cr4", "nombre": "Ronda Marina 01", "descripcion": "Arroz Con Mariscos, Chaufa Con Mariscos, Chicharrón De Pescado, Ceviche De Pescado, Causa De Pescado", "precio": 50.00},
        {"id": "cr5", "nombre": "Ronda Marina 02", "descripcion": "Arroz Con Mariscos, Chaufa Con Mariscos, Chicharrón Mixto, Ceviche De Pescado, Leche De Tigre", "precio": 60.00}
      ]
    },
    {
      "nombre": "PLATOS MARINOS",
      "items": [
        {"id": "m1", "nombre": "Arroz con Mariscos Norteño", "descripcion": "Con el toque de la casa", "precio": 26.00},
        {"id": "m2", "nombre": "Arroz Con Conchas Negras", "descripcion": "Sabor intenso y marino", "precio": 28.00},
        {"id": "m3", "nombre": "Arroz Con Mariscos Cremoso / Graneado", "descripcion": "Elige tu textura favorita", "precio": 26.00},
        {"id": "m4", "nombre": "Arroz Con Langostinos", "descripcion": "Langostinos frescos seleccionados", "precio": 28.00},
        {"id": "m5", "nombre": "Chaufa Con Mariscos", "descripcion": "Salteado en wok a fuego alto", "precio": 25.00},
        {"id": "m6", "nombre": "Chaufa Especial", "descripcion": "Pollo, Carne, Langostinos", "precio": 28.00},
        {"id": "m7", "nombre": "Chicharrón De Pescado / Yuca O Plátano + Arroz", "descripcion": "Crocante por fuera, jugoso por dentro", "precio": 25.00},
        {"id": "m8", "nombre": "Jalea De Pescado", "descripcion": "Variedad de pescados fritos", "precio": 23.00},
        {"id": "m9", "nombre": "Jalea Mixta", "descripcion": "Pescados y mariscos crocantes", "precio": 30.00},
        {"id": "m10", "nombre": "Jalea Norteña", "descripcion": "Cabrilla Entera Y Mariscos", "precio": 35.00},
        {"id": "m11", "nombre": "Cabrilla Frita Con Plátano O Yuca", "descripcion": "Pescado entero de la zona", "precio": 20.00},
        {"id": "m12", "nombre": "Sudado De Cabrilla + Arroz", "descripcion": "Caldo concentrado y sabroso", "precio": 25.00},
        {"id": "m13", "nombre": "Chupe De Langostino", "descripcion": "Sopa cremosa con langostinos", "precio": 28.00},
        {"id": "m14", "nombre": "Parihuela Mixta", "descripcion": "Levanta muertos potente", "precio": 30.00},
        {"id": "m15", "nombre": "Parihuela Entre Sabores", "descripcion": "Cangrejo + Mariscos Acevichada", "precio": 32.00},
        {"id": "m16", "nombre": "Parihuela De Cabrilla", "descripcion": "Concentrado de pescado", "precio": 35.00}
      ]
    },
    {
      "nombre": "DUOS Y TRIOS MARINOS",
      "items": [
        {"id": "dt1", "nombre": "Dúo: Arroz Con Mariscos + Ceviche", "descripcion": "La pareja ideal", "precio": 30.00},
        {"id": "dt2", "nombre": "Dúo: Chaufa Con Mariscos + Ceviche", "descripcion": "Sabor oriental y marino", "precio": 30.00},
        {"id": "dt3", "nombre": "Dúo: Chicharrón Mixto + Ceviche", "descripcion": "Texturas contrastantes", "precio": 30.00},
        {"id": "dt4", "nombre": "Dúo: Chicharrón De Pescado + Ceviche", "descripcion": "Clásico de puerto", "precio": 30.00},
        {"id": "dt5", "nombre": "Trío: Arroz Con Mariscos o Chaufa + Chicharrón De Pescado + Ceviche", "descripcion": "El festín marino", "precio": 38.00},
        {"id": "dt6", "nombre": "Trío: Causa De Pescado + Ceviche + Chicharrón De Pescado", "descripcion": "Tres sabores en uno", "precio": 30.00}
      ]
    },
    {
      "nombre": "PIQUEOS Y CEVICHES",
      "items": [
        {"id": "pc1", "nombre": "Choritos A La Chalaca", "descripcion": "Zarzita chalaca fresca", "precio": 20.00},
        {"id": "pc2", "nombre": "Conchitas A La Chalaca", "descripcion": "Frescura del mar", "precio": 20.00},
        {"id": "pc3", "nombre": "Causa De Pescado", "descripcion": "Papa amarilla masada a mano", "precio": 15.00},
        {"id": "pc4", "nombre": "Causa Acevichada", "descripcion": "Cubierta con ceviche cremoso", "precio": 22.00},
        {"id": "pc5", "nombre": "Leche De Tigre", "descripcion": "Energizante y picante", "precio": 15.00},
        {"id": "pc6", "nombre": "Leche De Pantera", "descripcion": "Con el jugo de conchas negras", "precio": 18.00},
        {"id": "pc7", "nombre": "Ceviche Carretillero", "descripcion": "Con su chicharrón de pota", "precio": 20.00},
        {"id": "pc8", "nombre": "Ceviche De Pescado", "descripcion": "Nuestro orgullo peruano", "precio": 25.00},
        {"id": "pc9", "nombre": "Ceviche Regional", "descripcion": "Pescado De La Zona", "precio": 28.00},
        {"id": "pc10", "nombre": "Ceviche De Cangrejo", "descripcion": "Sabor dulce y Marino", "precio": 30.00},
        {"id": "pc11", "nombre": "Ceviche Mixto", "descripcion": "Cangrejo, Pulpo Y Mariscos", "precio": 30.00},
        {"id": "pc12", "nombre": "Ceviche De Conchas Negras", "descripcion": "Directo del manglar", "precio": 30.00},
        {"id": "pc13", "nombre": "Ceviche Con Chicharrón De Chancho", "descripcion": "Combinación explosiva", "precio": 28.00}
      ]
    }
  ]
};

// --- Components ---

const TornPaperDivider = () => (
  <div className="w-full overflow-hidden leading-none -mt-1 relative z-10">
    <svg
      className="w-[200%] md:w-full h-8 md:h-12 text-slate-50 fill-current"
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
    >
      <path d="M0,0 V46.29 c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" />
      <path d="M0,0 V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5" />
      <path d="M0,0 V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" />
    </svg>
  </div>
);

const TikTokIcon = ({ size = 20 }: { size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor"
    className="inline-block"
  >
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.59-1.01-.01 2.62-.02 5.24-.04 7.86-.03 2.44-.89 4.9-2.73 6.55-1.92 1.78-4.74 2.45-7.22 1.83-2.58-.59-4.83-2.54-5.64-5.07-.88-2.61-.26-5.75 1.6-7.79 1.69-1.89 4.39-2.72 6.88-2.18.01 1.4.01 2.79.01 4.19-.94-.28-1.99-.21-2.86.3-.98.54-1.63 1.58-1.68 2.71-.11 1.48.77 2.92 2.1 3.53 1.09.53 2.45.42 3.44-.29.83-.56 1.25-1.52 1.25-2.5.03-3.03.03-6.06.03-9.09.01-1.35.01-2.69.01-4.04z"/>
  </svg>
);

const DishCard = ({ item, isSpecialty, fullMode, onAddToCart }: { item: any; isSpecialty?: boolean; fullMode: boolean; onAddToCart?: (item: any) => void }) => {
  const hasDescription = item.descripcion && item.descripcion.trim().length > 0;

  return (
    <motion.div 
      whileHover={{ y: -2 }}
      className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 mb-5 relative overflow-hidden transition-shadow hover:shadow-md"
    >
      {isSpecialty && (
        <div className="absolute top-0 right-0 bg-orange-500 text-white text-[11px] font-black uppercase tracking-widest py-1.5 px-4 rounded-bl-2xl flex items-center gap-1.5 shadow-sm">
          <Flame size={12} fill="currentColor" /> Especialidad
        </div>
      )}
      
      <div className="flex justify-between items-start gap-6">
        <div className="flex-1">
          <h3 className={cn(
            "font-bold text-slate-900 leading-snug",
            isSpecialty ? "text-lg pr-24" : "text-lg"
          )}>
            {item.nombre}
          </h3>
          
          {hasDescription && fullMode && (
            <p className="mt-2 text-slate-500 text-sm leading-relaxed">
              {item.descripcion}
            </p>
          )}
        </div>
        
        <div className="flex flex-col items-end gap-3 shrink-0">
          <div className="font-black text-cyan-600 text-xl tracking-tight">
            <span className="text-xs font-bold mr-1 italic">S/</span>
            {item.precio.toFixed(2)}
          </div>
          {fullMode && onAddToCart && (
            <button 
              onClick={() => onAddToCart(item)}
              className="bg-slate-900 text-white p-3 rounded-2xl shadow-lg hover:bg-cyan-500 transition-all hover:scale-110 active:scale-95"
              title="Añadir al carrito"
            >
              <ShoppingCart size={20} />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [demoMode, setDemoMode] = useState<'selection' | 'basic' | 'full'>('selection');
  const [activeCategory, setActiveCategory] = useState(menuData.categorias[0].nombre);
  const [cart, setCart] = useState<{item: any, quantity: number}[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  const WHATSAPP_NUMBER = "948099076";

  const addToCart = (item: any) => {
    setCart(prev => {
      const existing = prev.find(i => i.item.id === item.id);
      if (existing) {
        return prev.map(i => i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => {
      const existing = prev.find(i => i.item.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map(i => i.item.id === itemId ? { ...i, quantity: i.quantity - 1 } : i);
      }
      return prev.filter(i => i.item.id !== itemId);
    });
  };

  const totalItems = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  const totalPrice = cart.reduce((acc, curr) => acc + (curr.item.precio * curr.quantity), 0);

  const sendWhatsAppOrder = () => {
    const orderText = cart.map(i => `${i.quantity}x ${i.item.nombre} (S/ ${i.item.precio.toFixed(2)})`).join('%0A');
    const msg = `¡Hola! Me gustaría hacer un pedido:%0A%0A${orderText}%0A%0ATotal: S/ ${totalPrice.toFixed(2)}`;
    window.open(`https://wa.me/51${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
  };

  // Handle scroll spy to update active category
  useEffect(() => {
    if (demoMode === 'selection') return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150; // Offset for sticky header

      let currentActive = activeCategory;
      for (const category of menuData.categorias) {
        const element = sectionRefs.current[category.nombre];
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            currentActive = category.nombre;
          }
        }
      }

      if (currentActive !== activeCategory) {
        setActiveCategory(currentActive);
        // Scroll the nav button into view
        const navButton = document.getElementById(`nav-${currentActive}`);
        if (navButton && navRef.current) {
          navButton.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeCategory, demoMode]);

  const scrollToCategory = (categoryName: string) => {
    const element = sectionRefs.current[categoryName];
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 120; // Offset for header
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  if (demoMode === 'selection') {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 relative overflow-hidden text-slate-900">
        {/* Background blobs */}
        <div className="absolute top-0 -left-20 w-96 h-96 bg-cyan-500/20 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-0 -right-20 w-96 h-96 bg-orange-500/20 blur-[100px] rounded-full"></div>
        
        <div className="max-w-md w-full text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="w-48 h-48 mx-auto mb-8 bg-white p-4 rounded-[40px] shadow-2xl flex items-center justify-center overflow-hidden border-4 border-white/20">
              <img 
                src="/entre%20sabores%20logo.png" 
                alt="Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <h1 className="text-4xl font-display font-black text-white mb-4 tracking-tight">
              SISTEMA DE <span className="text-cyan-400">MENÚ DIGITAL</span>
            </h1>
            <p className="text-slate-400">Selecciona la versión que deseas visualizar</p>
          </motion.div>

          <div className="grid gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setDemoMode('basic')}
              className="bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 p-6 rounded-3xl text-left flex items-center justify-between group transition-all"
            >
              <div>
                <h3 className="text-white font-bold text-xl mb-1">Versión Sencilla</h3>
                <p className="text-slate-400 text-sm">Logo y lista de platos</p>
              </div>
              <div className="bg-white/10 p-3 rounded-2xl group-hover:bg-white/20 transition-colors text-white">
                <span className="font-black">S/ 100</span>
              </div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setDemoMode('full')}
              className="bg-cyan-500 hover:bg-cyan-400 p-6 rounded-3xl text-left flex items-center justify-between group transition-all shadow-xl shadow-cyan-500/20"
            >
              <div>
                <h3 className="text-white font-bold text-xl mb-1">Versión Completa</h3>
                <p className="text-cyan-100 text-sm">WhatsApp, Descripciones y Carrito</p>
              </div>
              <div className="bg-white/20 p-3 rounded-2xl group-hover:bg-white/30 transition-colors text-white">
                <span className="font-black">S/ 209</span>
              </div>
            </motion.button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-32">
      {/* Header */}
      <header className="bg-slate-900 text-white pt-16 pb-16 px-6 text-center relative overflow-hidden">
        <button 
          onClick={() => setDemoMode('selection')}
          className="absolute top-4 left-4 z-20 text-white/50 hover:text-white transition-colors flex items-center gap-1 text-sm font-medium bg-slate-800/50 py-2 px-3 rounded-lg backdrop-blur-sm shadow-sm"
        >
          <ChevronDown className="rotate-90" size={16} /> Volver
        </button>
        
        <div className="max-w-md mx-auto relative z-10 flex flex-col items-center">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-32 h-32 bg-white p-4 rounded-[40px] shadow-2xl mb-8 flex items-center justify-center overflow-hidden border-4 border-slate-800"
          >
            <img 
              src="/entre%20sabores%20logo.png" 
              alt="Logo" 
              className="w-full h-full object-contain"
            />
          </motion.div>
          <h1 className="font-display font-black text-4xl tracking-tight mb-3">
            NUESTRO <span className="text-cyan-400">MENÚ</span>
          </h1>
          <p className="text-slate-400 text-sm font-bold uppercase tracking-[0.2em] mb-8">
            Sabor que enamora
          </p>

          {/* Social Icons - Only for Full Mode */}
          {demoMode === 'full' && (
            <div className="flex items-center gap-5">
              <a href="#" className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-all hover:scale-110 active:scale-95 text-white shadow-lg border border-white/5">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="#" className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-all hover:scale-110 active:scale-95 text-white shadow-lg border border-white/5">
                <Instagram size={22} />
              </a>
              <a href="#" className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-all hover:scale-110 active:scale-95 text-white shadow-lg border border-white/5">
                <TikTokIcon size={22} />
              </a>
            </div>
          )}
        </div>
      </header>

      {/* Torn Paper Effect */}
      <TornPaperDivider />

      {/* Sticky Navigation */}
      <div className="sticky top-0 z-40 bg-slate-50/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div 
          ref={navRef}
          className="flex overflow-x-auto hide-scrollbar py-4 px-4 gap-3 max-w-3xl mx-auto"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {menuData.categorias.map((cat) => (
            <button
              key={cat.nombre}
              id={`nav-${cat.nombre}`}
              onClick={() => scrollToCategory(cat.nombre)}
              className={cn(
                "whitespace-nowrap px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300",
                activeCategory === cat.nombre
                  ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20 scale-105"
                  : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-100"
              )}
            >
              {cat.nombre}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Content */}
      <main className="max-w-3xl mx-auto px-6 pt-10">
        {menuData.categorias.map((categoria) => (
          <section
            key={categoria.nombre}
            ref={(el) => (sectionRefs.current[categoria.nombre] = el)}
            className="mb-20 scroll-mt-32"
          >
            <div className="flex flex-col items-center mb-10">
              <h2 className="font-display font-black text-3xl text-slate-900 tracking-tight text-center mb-2">
                {categoria.nombre}
              </h2>
              <div className="w-12 h-1 bg-cyan-500 rounded-full"></div>
            </div>

            {/* Category Image Placeholder */}
            <div className="w-full h-56 bg-white rounded-[40px] mb-12 flex items-center justify-center border-4 border-slate-100 group overflow-hidden relative shadow-sm">
              <div className="absolute inset-0 bg-slate-50 group-hover:bg-slate-100/50 transition-colors"></div>
              <div className="relative z-10 flex flex-col items-center gap-3 text-slate-300">
                <Star size={40} className="opacity-20 translate-y-2 group-hover:translate-y-0 transition-transform duration-500" />
                <span className="font-black text-[10px] uppercase tracking-[0.3em] text-center px-8 text-slate-400">
                  Acá va imagen semi profesional
                </span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-6">
              {categoria.items.map((item, index) => (
                <DishCard 
                  key={index} 
                  item={item} 
                  isSpecialty={categoria.nombre === "ESPECIALIDAD DE LA CASA"}
                  fullMode={demoMode === 'full'}
                  onAddToCart={demoMode === 'full' ? addToCart : undefined}
                />
              ))}
            </div>
          </section>
        ))}
      </main>
      
      {/* Footer */}
      <footer className="text-center py-8 text-slate-500 text-sm mb-10">
        <p>Precios expresados en Soles (S/)</p>
        <p className="mt-1">Imágenes referenciales</p>
      </footer>

      {/* Float Cart Button - Only for Full Mode */}
      {demoMode === 'full' && totalItems > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-xs px-4">
          <motion.button
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-slate-900 text-white p-4 rounded-2xl shadow-2xl flex items-center justify-between group overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-cyan-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            <div className="flex items-center gap-3 relative z-10">
              <div className="bg-white/20 p-2 rounded-xl">
                <ShoppingCart size={20} />
              </div>
              <span className="font-bold">{totalItems} platos</span>
            </div>
            <span className="font-black text-lg relative z-10">S/ {totalPrice.toFixed(2)}</span>
          </motion.button>
        </div>
      )}

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-sm bg-white z-[70] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <h2 className="text-xl font-display font-black text-slate-900">MI PEDIDO</h2>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:bg-slate-200 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-20">
                    <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <ShoppingCart className="text-slate-300" size={32} />
                    </div>
                    <p className="text-slate-500 font-medium">Tu carrito está vacío</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.item.id} className="flex items-center gap-4 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                      <div className="flex-1">
                        <h4 className="font-bold text-slate-900 text-sm">{item.item.nombre}</h4>
                        <p className="text-cyan-600 font-black text-sm">S/ {item.item.precio.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center gap-2 bg-white rounded-xl border border-slate-200 p-1">
                        <button 
                          onClick={() => removeFromCart(item.item.id)}
                          className="p-1 hover:bg-slate-100 rounded-lg text-slate-500"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="w-6 text-center font-bold text-sm">{item.quantity}</span>
                        <button 
                          onClick={() => addToCart(item.item)}
                          className="p-1 hover:bg-slate-100 rounded-lg text-cyan-600"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t border-slate-100 bg-slate-50">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-slate-600 font-medium">Total a pagar</span>
                    <span className="text-2xl font-black text-slate-900">S/ {totalPrice.toFixed(2)}</span>
                  </div>
                  <button 
                    onClick={sendWhatsAppOrder}
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-green-500/20 flex items-center justify-center gap-2 transition-all active:scale-95"
                  >
                    <MessageCircle size={20} />
                    Enviar pedido por WhatsApp
                  </button>
                  <p className="text-center text-[10px] text-slate-400 mt-4 uppercase tracking-widest font-bold">
                    WhatsApp: {WHATSAPP_NUMBER}
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
