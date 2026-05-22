"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const products = [
  {
    name: "Conjunto Fitness Premium",
    price: "R$ 29,90",
    image: "/products/look1.jpg",
    badge: "MAIS VENDIDO",
    whatsapp:
      "https://wa.me/5521971364744?text=Olá! Quero comprar este conjunto fitness",
  },

  {
    name: "Legging Fitness Feminina",
    price: "R$ 29,90",
    image: "/products/look2.jpg",
    badge: "NOVIDADE",
    whatsapp:
      "https://wa.me/5521971364744?text=Olá! Quero comprar esta legging fitness",
  },

  {
    name: "Top Fitness Academia",
    price: "R$ 29,90",
    image: "/products/look3.jpg",
    badge: "EXCLUSIVO",
    whatsapp:
      "https://wa.me/5521971364744?text=Olá! Quero comprar este top fitness",
  },
];

/* BANNERS */
const heroImages = [
  "/banners/banner1.jpg",
  "/banners/banner2.jpg",
  "/banners/banner3.jpg",
];

export default function Home() {
  const [showTop, setShowTop] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState(18);
  const [currentHero, setCurrentHero] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);

    const interval = setInterval(() => {
      setOnlineUsers(Math.floor(Math.random() * 15) + 12);
    }, 4000);

    const heroInterval = setInterval(() => {
      setCurrentHero((prev) =>
        prev === heroImages.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(interval);
      clearInterval(heroInterval);
    };
  }, []);

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">

      {/* FUNDO */}
      <div className="fixed inset-0 -z-10">

        <div className="absolute inset-0 bg-black" />

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[1200px] bg-pink-500/20 blur-[240px] rounded-full" />

      </div>

      {/* TOPBAR */}
      <div className="bg-gradient-to-r from-pink-500 to-pink-700 text-center py-3 text-sm font-bold tracking-[4px]">
        🔥 FRETE GRÁTIS • NOVA COLEÇÃO • ESTOQUE LIMITADO
      </div>

      {/* URGÊNCIA */}
      <div className="bg-white/5 border-b border-white/10 py-3 text-center text-sm text-zinc-300">

        <span className="text-pink-500 font-bold">
          ● {onlineUsers} pessoas
        </span>{" "}
        estão visualizando produtos agora

      </div>

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-black/60 backdrop-blur-2xl border-b border-white/10">

        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">

          {/* LOGO */}
          <div className="flex items-center gap-4">

            <Image
              src="/logo.png"
              alt="Moda Fit"
              width={100}
              height={100}
            />

            <div>

              <h1 className="text-3xl font-black">
                <span className="text-pink-500">
                  MODA
                </span>{" "}
                FIT
              </h1>

              <p className="text-xs tracking-[5px] text-zinc-400">
                FITNESS FEMININA
              </p>

            </div>

          </div>

          {/* MENU */}
          <nav className="hidden md:flex items-center gap-10 font-semibold">

            <a href="#produtos" className="hover:text-pink-500 transition">
              Produtos
            </a>

            <a href="#instagram" className="hover:text-pink-500 transition">
              Instagram
            </a>

            <a href="#contato" className="hover:text-pink-500 transition">
              Contato
            </a>

          </nav>

          {/* BOTÃO */}
          <a
            href="https://wa.me/5521971364744"
            target="_blank"
            className="bg-pink-500 hover:bg-pink-600 hover:scale-105 transition duration-300 px-6 py-3 rounded-2xl font-bold shadow-[0_0_60px_rgba(236,72,153,0.45)]"
          >
            WhatsApp
          </a>

        </div>

      </header>

      {/* HERO */}
      <section className="relative h-[68vh] overflow-hidden">

        {/* IMAGENS */}
        <div className="absolute inset-0">

          {heroImages.map((image, index) => (

            <img
              key={index}
              src={image}
              alt=""
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                currentHero === index
                  ? "opacity-100"
                  : "opacity-0"
              }`}
            />

          ))}

          {/* OVERLAY */}
          <div className="absolute inset-0 bg-black/70" />

          {/* GRADIENTE */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />

        </div>

        {/* CONTEÚDO */}
        <div className="relative z-10 h-full flex items-center">

          <div className="max-w-7xl mx-auto px-6 w-full">

            <div className="max-w-3xl -mt-10">

              <div className="inline-flex items-center gap-3 bg-pink-500/10 border border-pink-500/20 px-6 py-3 rounded-full mb-6 backdrop-blur-xl">

                <div className="w-3 h-3 bg-pink-500 rounded-full animate-ping" />

                <p className="text-pink-400 font-semibold tracking-[3px]">
                  NOVA COLEÇÃO 2026
                </p>

              </div>

              <h1 className="text-5xl md:text-8xl font-black leading-[0.92] mb-5">

                Moda fitness que transmite

                <span className="block text-pink-500">
                  poder e presença
                </span>

              </h1>

              <p className="text-zinc-300 text-xl md:text-2xl leading-relaxed mb-8">
                Looks premium para mulheres que querem estilo,
                conforto e autoestima dentro e fora da academia.
              </p>

              <div className="flex flex-col md:flex-row gap-6">

                <a
                  href="#produtos"
                  className="bg-pink-500 hover:bg-pink-600 transition duration-300 px-10 py-5 rounded-2xl font-bold text-lg shadow-[0_0_70px_rgba(236,72,153,0.45)]"
                >
                  Ver Coleção
                </a>

                <a
                  href="https://wa.me/5521971364744"
                  target="_blank"
                  className="border border-white/20 hover:border-pink-500 hover:bg-pink-500/10 transition duration-300 px-10 py-5 rounded-2xl font-bold text-lg"
                >
                  Comprar no WhatsApp
                </a>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* SELOS */}
      <section className="px-6 py-20">

        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6">

          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6 text-center">
            🔒 Compra Segura
          </div>

          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6 text-center">
            🚚 Envio Rápido
          </div>

          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6 text-center">
            ⭐ Qualidade Premium
          </div>

          <div className="bg-white/5 border border-white/10 rounded-[30px] p-6 text-center">
            💬 Suporte no WhatsApp
          </div>

        </div>

      </section>

      {/* PRODUTOS */}
      <section
        id="produtos"
        className="max-w-7xl mx-auto px-6 py-24"
      >

        <div className="text-center mb-20">

          <p className="uppercase tracking-[6px] text-pink-500 mb-4">
            Coleção Premium
          </p>

          <h2 className="text-5xl md:text-7xl font-black mb-6">
            Produtos em Destaque
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-10">

          {products.map((product, index) => (

            <div
              key={index}
              className="group relative rounded-[36px] overflow-hidden bg-white/5 border border-white/10 hover:border-pink-500/40 transition duration-500 hover:-translate-y-5 hover:shadow-[0_0_90px_rgba(236,72,153,0.25)]"
            >

              <div className="absolute top-5 left-5 z-20 bg-pink-500 text-white text-xs font-bold px-4 py-2 rounded-full">
                {product.badge}
              </div>

              <div className="overflow-hidden">

                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-[560px] object-cover group-hover:scale-110 transition duration-700"
                />

              </div>

              <div className="p-8">

                <h3 className="text-3xl font-black mb-4">
                  {product.name}
                </h3>

                <div className="flex items-center justify-between mb-8">

                  <p className="text-pink-500 text-4xl font-black">
                    {product.price}
                  </p>

                  <div className="text-yellow-400 text-xl">
                    ★★★★★
                  </div>

                </div>

                <a
                  href={product.whatsapp}
                  target="_blank"
                  className="block text-center bg-pink-500 hover:bg-pink-600 hover:scale-[1.02] transition duration-300 py-5 rounded-2xl font-bold text-lg shadow-[0_0_40px_rgba(236,72,153,0.35)]"
                >
                  Comprar Agora
                </a>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* INSTAGRAM */}
      <section
        id="instagram"
        className="max-w-7xl mx-auto px-6 py-24"
      >

        <div className="text-center mb-20">

          <p className="uppercase tracking-[6px] text-pink-500 mb-4">
            Instagram
          </p>

          <h2 className="text-5xl md:text-7xl font-black">
            @modafitoficial
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <img
            src="/products/look1.jpg"
            alt=""
            className="rounded-[30px] h-[450px] w-full object-cover hover:scale-[1.03] transition duration-500"
          />

          <img
            src="/products/look2.jpg"
            alt=""
            className="rounded-[30px] h-[450px] w-full object-cover hover:scale-[1.03] transition duration-500"
          />

          <img
            src="/products/look3.jpg"
            alt=""
            className="rounded-[30px] h-[450px] w-full object-cover hover:scale-[1.03] transition duration-500"
          />

        </div>

      </section>

      {/* CTA */}
      <section
        id="contato"
        className="px-6 pb-28"
      >

        <div className="max-w-6xl mx-auto bg-gradient-to-r from-pink-500 to-pink-700 rounded-[50px] p-14 md:p-24 text-center shadow-[0_0_100px_rgba(236,72,153,0.35)]">

          <h2 className="text-5xl md:text-7xl font-black mb-6">
            Seu próximo look está aqui
          </h2>

          <p className="text-xl text-white/90 mb-10">
            Estoque limitado • Atendimento rápido • Envio para todo Brasil
          </p>

          <a
            href="https://wa.me/5521971364744"
            target="_blank"
            className="inline-block bg-black hover:bg-zinc-900 hover:scale-105 transition duration-300 px-10 py-5 rounded-2xl font-bold text-lg"
          >
            Comprar no WhatsApp
          </a>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 text-center text-zinc-500">
        © 2026 MODA FIT — Todos os direitos reservados.
      </footer>

      {/* WHATSAPP */}
      <a
        href="https://wa.me/5521971364744"
        target="_blank"
        className="fixed bottom-6 right-6 bg-pink-500 hover:bg-pink-600 transition duration-300 w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-[0_0_60px_rgba(236,72,153,0.6)] animate-bounce"
      >
        💬
      </a>

      {/* VOLTAR TOPO */}
      {showTop && (

        <button
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          className="fixed bottom-28 right-6 bg-white text-black w-14 h-14 rounded-full text-xl font-black hover:scale-110 transition duration-300"
        >
          ↑
        </button>

      )}

    </main>
  );
}