"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Search, ChevronDown, Plus } from "lucide-react";

// --- DADOS DO HERO (SEUS DADOS ORIGINAIS) ---
const HERO_VIDEOS = [
  {
    id: 1,
    src: "/cama-hero-01.mp4",
    title: "Transforme seu quarto com",
    subtitle: "bordados exclusivos",
    tag: "Exclusividade & Conforto",
  },
  {
    id: 2,
    src: "/hero-01.mp4",
    title: "Celebre a arte de",
    subtitle: "receber à mesa",
    tag: "Design & Tradição",
  },
  {
    id: 3,
    src: "/hero-02.mp4",
    title: "A perfeição em cada",
    subtitle: "ponto artesanal",
    tag: "Alta Costura",
  },
];

const CATEGORIES_FILTERS = ["Todos", "Cama", "Mesa", "Banho", "Personalizados"];

// --- DADOS DOS 12 PRODUTOS ---
const PRODUCTS = [
  {
    id: 1,
    name: "Cobre-Leito Imperial Gold",
    price: "1.290",
    fabric: "Algodão Egípcio 600 Fios",
    category: "Cama",
    img: "/cat1.png",
  },
  {
    id: 2,
    name: "Toalha de Mesa Gardenia",
    price: "480",
    fabric: "Linho Puro Bordado",
    category: "Mesa",
    img: "/cart2.png",
  },
  {
    id: 3,
    name: "Jogo Americano Pérola",
    price: "220",
    fabric: "Rami com Seda",
    category: "Mesa",
    img: "/cat3.png",
  },
  {
    id: 4,
    name: "Toalha de Banho Classic",
    price: "180",
    fabric: "Algodão Pima",
    category: "Banho",
    img: "/cat1.png",
  },
  {
    id: 5,
    name: "Fronha Bordada Floral",
    price: "150",
    fabric: "Percal 400 Fios",
    category: "Cama",
    img: "/cat3.png",
  },
  {
    id: 6,
    name: "Caminho de Mesa Renda",
    price: "320",
    fabric: "Linho Rústico",
    category: "Mesa",
    img: "/cart2.png",
  },
  {
    id: 7,
    name: "Roupão de Banho Spa",
    price: "450",
    fabric: "Microfibra de Bambu",
    category: "Banho",
    img: "/cat1.png",
  },
  {
    id: 8,
    name: "Kit Guardanapos (x6)",
    price: "210",
    fabric: "Linho Egípcio",
    category: "Mesa",
    img: "/cat3.png",
  },
  {
    id: 9,
    name: "Edredom Nuvem Soft",
    price: "980",
    fabric: "Pluma de Ganso Sintética",
    category: "Cama",
    img: "/cat1.png",
  },
  {
    id: 10,
    name: "Toalha Lavabo Lux",
    price: "85",
    fabric: "Algodão com Brilho",
    category: "Banho",
    img: "/cart2.png",
  },
  {
    id: 11,
    name: "Almofada Ponto Cheio",
    price: "190",
    fabric: "Veludo de Algodão",
    category: "Cama",
    img: "/cat3.png",
  },
  {
    id: 12,
    name: "Enxoval Berço Baby",
    price: "750",
    fabric: "Cambraia de Algodão",
    category: "Personalizados",
    img: "/cat1.png",
  },
];

// --- SEU COMPONENTE HERO SECTION (INTEGRADO) ---
function VideoHero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_VIDEOS.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[100svh] w-full overflow-hidden bg-black text-white font-sans">
      <nav className="absolute top-0 left-0 w-full z-50">
        <div className="bg-black/20 backdrop-blur-md py-2.5 text-center text-[10px] tracking-[0.3em] uppercase border-b border-white/10">
          Peças artesanais feitas sob medida pela Dona Helena
        </div>
        <div className="px-8 py-6 flex justify-between items-center max-w-[1800px] mx-auto">
          <div className="hidden lg:flex gap-10 text-[11px] font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-amber-500 transition-colors">
              Coleções
            </a>
            <a href="#" className="hover:text-amber-500 transition-colors">
              Ambientes
            </a>
            <a href="#" className="hover:text-amber-500 transition-colors">
              História
            </a>
          </div>
          <div className="flex gap-6 items-center">
            <Search
              size={20}
              strokeWidth={1.5}
              className="cursor-pointer hover:text-amber-500 transition"
            />
            <div className="relative cursor-pointer group">
              <ShoppingBag
                size={20}
                strokeWidth={1.5}
                className="group-hover:text-amber-500 transition"
              />
              <span className="absolute -top-1 -right-2 bg-amber-600 text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-lg">
                0
              </span>
            </div>
          </div>
        </div>
      </nav>

      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={HERO_VIDEOS[currentIndex].id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <video
              src={HERO_VIDEOS[currentIndex].src}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover brightness-[0.6] contrast-[1.1]"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80 z-10" />
      </div>

      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${currentIndex}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <span className="text-amber-500 text-xs uppercase tracking-[0.5em] font-bold block">
                {HERO_VIDEOS[currentIndex].tag}
              </span>
              <h2 className="text-5xl md:text-7xl font-serif leading-[1.1] max-w-4xl">
                {HERO_VIDEOS[currentIndex].title} <br />
                <span className="italic font-light text-white/90">
                  {HERO_VIDEOS[currentIndex].subtitle}
                </span>
              </h2>
            </div>
            <button className="bg-[#D4AF37] hover:bg-[#B8860B] text-black px-12 py-5 rounded-full text-[13px] font-black uppercase tracking-[0.2em] transition-all duration-300 shadow-2xl hover:scale-105 active:scale-95">
              Personalize agora
            </button>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-40 flex gap-4">
        {HERO_VIDEOS.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-[2px] transition-all duration-500 ${i === currentIndex ? "w-12 bg-amber-500" : "w-6 bg-white/30"}`}
          />
        ))}
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-40 opacity-50 flex flex-col items-center gap-2"
      >
        <span className="text-[9px] uppercase tracking-widest">Explore</span>
        <ChevronDown size={20} strokeWidth={1} />
      </motion.div>
    </section>
  );
}

// --- COMPONENTE CATEGORY HIGHLIGHT ---
function CategoryHighlight() {
  const categories = [
    { title: "Cobre-Leitos", img: "/cat1.png" },
    { title: "Toalhas de Mesa", img: "/cart2.png" },
    { title: "Jogos Americanos", img: "/cat3.png" },
  ];

  return (
    <section className="py-24 px-8 bg-white">
      <div className="max-w-[1800px] mx-auto">
        <h3 className="text-[10px] uppercase tracking-[0.4em] text-amber-600 font-bold mb-12">
          Coleções
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative h-[600px] overflow-hidden rounded-[2rem] mb-6">
                <img
                  src={cat.img}
                  className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                <div className="absolute bottom-10 left-10 text-white">
                  <h4 className="text-3xl font-serif">{cat.title}</h4>
                  <p className="text-amber-500 text-[10px] uppercase tracking-widest mt-2 font-bold">
                    Ver Coleção
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- PRODUCT GRID (12 PRODUTOS) ---
function ProductGrid() {
  const [filter, setFilter] = useState("Todos");
  const filteredProducts =
    filter === "Todos"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === filter);

  return (
    <section className="py-24 px-4 md:px-8 bg-zinc-50">
      <div className="max-w-[1800px] mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-serif mb-12 text-zinc-900">
          Nossas Peças
        </h2>

        <div className="flex flex-wrap justify-center gap-6 md:gap-10 border-b border-zinc-200 w-full max-w-3xl mx-auto mb-20 pb-4">
          {CATEGORIES_FILTERS.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-[11px] uppercase tracking-[0.2em] font-bold relative pb-2 ${filter === cat ? "text-zinc-900" : "text-zinc-400"}`}
            >
              {cat}{" "}
              {filter === cat && (
                <motion.div
                  layoutId="line"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-amber-600"
                />
              )}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-12 md:gap-x-12 md:gap-y-20 text-left"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-zinc-100 mb-4">
                  <img
                    src={p.img}
                    className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <button className="absolute bottom-4 right-4 bg-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all">
                    <Plus size={18} />
                  </button>
                </div>
                <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">
                  {p.fabric}
                </span>
                <h4 className="text-sm md:text-base font-serif text-zinc-900 leading-tight">
                  {p.name}
                </h4>
                <p className="text-sm md:text-base font-semibold text-amber-900 pt-1">
                  R$ {p.price}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

// --- BANNER FINAL ---
function CustomBanner() {
  return (
    <section className="px-8 pb-32 bg-white text-center">
      <div className="max-w-[1800px] mx-auto bg-zinc-950 rounded-[4rem] p-16 md:p-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/linen.png')]" />
        <h2 className="text-5xl md:text-8xl font-serif text-white leading-tight relative z-10">
          Crie seu enxoval <br />{" "}
          <span className="italic font-light opacity-80">com perfeição.</span>
        </h2>
        <button className="mt-10 bg-[#D4AF37] text-black px-16 py-6 rounded-full text-xs font-black uppercase tracking-[0.3em] relative z-10 hover:scale-105 transition">
          Solicitar Orçamento
        </button>
      </div>
    </section>
  );
}

export default function EcommercePage() {
  return (
    <main className="bg-white">
      <VideoHero />
      <div className="relative z-30 shadow-2xl">
        <CategoryHighlight />
        <ProductGrid />
        <CustomBanner />
      </div>
    </main>
  );
}
