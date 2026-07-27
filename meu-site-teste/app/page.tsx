"use client";

import { useState } from "react";
import Image from "next/image";
import { Waves, Flame, PartyPopper, Trees } from "lucide-react";

export default function Home() {
const [imagemSelecionada, setImagemSelecionada] = useState<string | null>(null);
  return (
    <>
    {imagemSelecionada && (
  <div
    className="fixed inset-0 bg-black/80 flex items-center justify-center z-[9999]"
    onClick={() => setImagemSelecionada(null)}
  >
    <button
      className="absolute top-6 right-6 text-white text-5xl font-bold"
      onClick={() => setImagemSelecionada(null)}
    >
      ✕
    </button>

    <Image
      src={imagemSelecionada}
      alt="Imagem ampliada"
      width={1200}
      height={800}
      className="max-w-[95%] max-h-[90%] object-contain rounded-xl"
      onClick={(e) => e.stopPropagation()}
    />
  </div>
)}
      <main id="inicio" className="relative h-screen">
        <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-10 py-5 bg-black/40 backdrop-blur-md text-white">
          <h2 className="text-2xl font-bold">
            Chácara Sagrada Família
          </h2>

          <ul className="hidden md:flex gap-8 font-medium">
            <li>
              <a href="#inicio" className="hover:text-green-400">
                Início
              </a>
            </li>

            <li>
              <a href="#sobre" className="hover:text-green-400">
                Sobre
              </a>
            </li>

            <li>
              <a href="#estrutura" className="hover:text-green-400">
                Estrutura
              </a>
            </li>

            <li>
              <a href="#galeria" className="hover:text-green-400">
                Galeria
              </a>
            </li>

            <li>
              <a href="#contato" className="hover:text-green-400">
                Contato
              </a>
            </li>
          </ul>
        </nav>

        <Image
          src="/hero2.jpeg"
          alt="Chácara Sagrada Família"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white text-center px-6">
          <h1 className="text-5xl md:text-7xl font-bold">
            Chácara Sagrada Família
          </h1>

          <p className="mt-6 text-xl max-w-2xl">
            Um lugar para descansar, celebrar e viver momentos inesquecíveis em
            meio à natureza.
          </p>

          <a
            href="#sobre"
            className="mt-10 bg-green-600 hover:bg-green-700 px-8 py-4 rounded-full text-lg font-semibold transition inline-block"
          >
            Conheça a Chácara
          </a>
        </div>
      </main>

      <section id="sobre" className="bg-white py-20 px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-green-800">
            Bem-vindo à Chácara Sagrada Família
          </h2>

          <p className="mt-8 text-lg text-gray-700 leading-8">
            Um espaço preparado para reunir famílias e amigos em momentos
            especiais. Aqui você encontra conforto, lazer e contato com a
            natureza em um ambiente acolhedor para festas, confraternizações e
            dias inesquecíveis.
          </p>
        </div>
      </section>

      <section id="estrutura" className="bg-green-50 py-20 px-8">
  <div className="max-w-7xl mx-auto">
    <h2 className="text-4xl font-bold text-center text-green-800 mb-14">
      Nossa Estrutura
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
        <Image
          src="/piscina.jpeg"
          alt="Piscina"
          width={500}
          height={300}
          className="w-full h-56 object-cover"
        />

        <div className="p-6 text-center">
          <h3 className="text-2xl font-bold mb-3">
            Piscina
          </h3>

          <p className="text-gray-600 leading-7">
            Piscina ampla para adultos e crianças aproveitarem momentos inesquecíveis.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
        <Image
          src="/churrasqueira.jpeg"
          alt="Churrasqueira"
          width={500}
          height={300}
          className="w-full h-56 object-cover"
        />

        <div className="p-6 text-center">
          <h3 className="text-2xl font-bold mb-3">
            Churrasqueira
          </h3>

          <p className="text-gray-600 leading-7">
            Espaço completo para reunir família e amigos.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
        <Image
          src="/salao2.jpeg"
          alt="Eventos"
          width={500}
          height={300}
          className="w-full h-56 object-cover"
          unoptimized
        />

        <div className="p-6 text-center">
          <h3 className="text-2xl font-bold mb-3">
            Eventos
          </h3>

          <p className="text-gray-600 leading-7">
            Ideal para aniversários, casamentos e confraternizações.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
        <Image
          src="/vegetacao.jpeg"
          alt="Natureza"
          width={500}
          height={300}
          className="w-full h-56 object-cover"
        />

        <div className="p-6 text-center">
          <h3 className="text-2xl font-bold mb-3">
            Natureza
          </h3>

          <p className="text-gray-600 leading-7">
            Muito verde, tranquilidade e um ambiente acolhedor.
          </p>
        </div>
      </div>

    </div>
  </div>
</section>
            

      <section id="galeria" className="bg-white py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-green-800 mb-12">
            Nossa Galeria
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
<Image
  src="/piscina.jpeg"
  alt="Piscina"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/piscina.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/piscina1.jpeg"
  alt="Piscina"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/piscina1.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/piscina2.jpeg"
  alt="Piscina"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/piscina2.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/piscina3.jpeg"
  alt="Piscina"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/piscina3.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/piscina4.jpeg"
  alt="Piscina"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition
  "onClick={() => setImagemSelecionada("/piscina4.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/piscinanoite.jpeg"
  alt="Piscina à noite"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/piscinanoite.jpeg")}
style={{ cursor: "pointer" }}
/>
<Image
  src="/casa.jpeg"
  alt="Casa"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/casa.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/casa2.jpeg"
  alt="Casa"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/casa2.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/casa3.jpeg"
  alt="Casa"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/casa3.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/casa4.jpeg"
  alt="Casa"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/casa4.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/casa5.jpeg"
  alt="Casa"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/casa5.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/casa6.jpeg"
  alt="Casa"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/casa6.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/casa7.jpeg"
  alt="Casa"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/casa7.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/casa8.jpeg"
  alt="Casa"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/casa8.jpeg")}
style={{ cursor: "pointer" }}
/>
<Image
  src="/salao.jpeg"
  alt="Salão"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/salao.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/salao2.jpeg"
  alt="Salão"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/salao2.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/salao3.jpeg"
  alt="Salão"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/salao3.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/salao4.jpeg"
  alt="Salão"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/salao4.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/salao5.jpeg"
  alt="Salão"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/salao5.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/salao6.jpeg"
  alt="Salão"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/salao6.jpeg")}
style={{ cursor: "pointer" }}
/>
<Image
  src="/churrasqueira.jpeg"
  alt="Churrasqueira"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/churrasqueira.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/casamento.jpeg"
  alt="Casamento"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/casamento.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/casamento2.jpeg"
  alt="Casamento"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/casamento2.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/decoracao.jpeg"
  alt="Decoração"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/decoracao.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/sinuca.jpeg"
  alt="Sinuca"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/sinuca.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/sinuca1.jpeg"
  alt="Sinuca"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/sinuca1.jpeg")}
style={{ cursor: "pointer" }}

/>

<Image
  src="/sinuca2.jpeg"
  alt="Sinuca"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/sinuca2.jpeg")}
style={{ cursor: "pointer" }}

/>

<Image
  src="/sinuca3.jpeg"
  alt="Sinuca"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/sinuca3.jpeg")}
style={{ cursor: "pointer" }}

/>
<Image
  src="/playground.jpeg"
  alt="Playground"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/playground.jpeg")}
style={{ cursor: "pointer" }}

/>

<Image
  src="/playground1.jpeg"
  alt="Playground"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/playground1.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/playground2.jpeg"
  alt="Playground"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/playground2.jpeg")}
style={{ cursor: "pointer" }}

/>

<Image
  src="/vegetacao1.jpeg"
  alt="Vegetação"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/vegetacao1.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/vegetacao2.jpeg"
  alt="Vegetação"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/vegetacao2.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/vegetacao3.jpeg"
  alt="Vegetação"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/vegetacao3.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/vegetacao4.jpeg"
  alt="Vegetação"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/vegetacao4.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/vegetacao5.jpeg"
  alt="Vegetação"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/vegetacao5.jpeg")}
style={{ cursor: "pointer" }}
/>


<Image
  src="/jardim.jpeg"
  alt="Jardim"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/jardim.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/home.jpeg"
  alt="Vista da Chácara"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/home.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/lateral.jpeg"
  alt="Lateral"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/lateral.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/areapiscina.jpeg"
  alt="Área da Piscina"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/areapiscina.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/areadapiscina.jpeg"
  alt="Área da Piscina"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/areadapiscina.jpeg")}
style={{ cursor: "pointer" }}
/>
<Image
  src="/piscina13.jpeg"
  alt="Piscina"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/piscina13.jpeg")}
style={{ cursor: "pointer" }}
/>

<Image
  src="/piscina14.jpeg"
  alt="Piscina"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/piscina14.jpeg")}
style={{ cursor: "pointer" }}

/>

<Image
  src="/piscina15.jpeg"
  alt="Piscina"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/piscina15.jpeg")}
style={{ cursor: "pointer" }}

/>

<Image
  src="/piscina16.jpeg"
  alt="Piscina"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/piscina16.jpeg")}
style={{ cursor: "pointer" }}

/>

<Image
  src="/piscina17.jpeg"
  alt="Piscina"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/piscina17.jpeg")}
style={{ cursor: "pointer" }}

/>

<Image
  src="/piscina10.jpeg"
  alt="Piscina"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/piscina10.jpeg")}
style={{ cursor: "pointer" }}

/>

<Image
  src="/piscina11.jpeg"
  alt="Piscina"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/piscina11.jpeg")}
style={{ cursor: "pointer" }}

/>

<Image
  src="/piscina12.jpeg"
  alt="Piscina"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/piscina12.jpeg")}
style={{ cursor: "pointer" }}

/>
            <Image
  src="/playground1.jpeg"
  alt="Playground"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/playground1.jpeg")}
style={{ cursor: "pointer" }}

/>

<Image
  src="/playground2.jpeg"
  alt="Playground"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/playground2.jpeg")}
style={{ cursor: "pointer" }}

/>

<Image
  src="/playground7.jpeg"
  alt="Playground"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/playground7.jpeg")}
style={{ cursor: "pointer" }}

/>

<Image
  src="/playground3.jpeg"
  alt="Playground"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/playground3.jpeg")}
style={{ cursor: "pointer" }}

/>

<Image
  src="/playground.jpeg"
  alt="Quartos"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/playground.jpeg")}
style={{ cursor: "pointer" }}

/>

<Image
  src="/hero2.jpeg"
  alt="Vista da Chácara"
  width={500}
  height={350}
  className="rounded-xl shadow-lg w-full h-64 object-cover hover:scale-105 transition"
  onClick={() => setImagemSelecionada("/hero2.jpeg")}
style={{ cursor: "pointer" }}

/>
          </div>
        </div>
      </section>

      <section
        id="contato"
        className="bg-green-900 text-white py-16 px-8"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Entre em Contato
          </h2>

          <p className="text-lg mb-8">
            Faça sua reserva ou tire suas dúvidas pelo WhatsApp.
          </p>

          <a
            href="https://wa.me/5511943849882"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-green-500 hover:bg-green-600 px-8 py-4 rounded-full text-xl font-bold transition"
          >
            📱 Falar no WhatsApp
          </a>
        </div>
        <div className="mt-10 rounded-2xl overflow-hidden shadow-lg">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d468128.99719091255!2d-46.9609352116544!3d-23.55918316109341!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cfb32da8e87cad%3A0x8630e5e50f2d8111!2sCh%C3%A1cara%20Sagrada%20Fam%C3%ADlia!5e0!3m2!1spt-BR!2sbr!4v1785180101551!5m2!1spt-BR!2sbr"
    width="100%"
    height="400"
    style={{ border: 0 }}
    loading="lazy"
    allowFullScreen
    referrerPolicy="strict-origin-when-cross-origin"
  ></iframe>
</div>
      </section>
    </>
  );
}