import Image from "next/image";

export default function Home() {
  return (
    <>
      <main id="inicio" className="relative h-screen">
        <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-10 py-5 bg-black/40 backdrop-blur-md text-white">
          <h2 className="text-2xl font-bold">
            Chácara Sagrada Família
          </h2>

          <ul className="hidden md:flex gap-8 font-medium">
            <li className="hover:text-green-400 cursor-pointer">Início</li>
            <li><a href="#sobre" className="hover:text-green-400 cursor-pointer">Sobre</a></li>
            <li><a href="#estrutura" className="hover:text-green-400 cursor-pointer">Estrutura</a></li>
            <li className="hover:text-green-400 cursor-pointer">Galeria</li>
            <li><a href="#contato" className="hover:text-green-400 cursor-pointer">Contato</a></li>
          </ul>
        </nav>

        <Image
          src="/hero2.jpeg"
          alt="Chácara Sagrada Família"
          fill
          className="object-cover"
          priority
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
  <div className="max-w-6xl mx-auto">

    <h2 className="text-4xl font-bold text-center text-green-800 mb-14">
      Nossa Estrutura
    </h2>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

      <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
        <div className="text-5xl mb-4">🏊</div>
        <h3 className="text-2xl font-bold mb-3">Piscina</h3>
        <p className="text-gray-600">
          Piscina ampla para adultos e crianças aproveitarem momentos incríveis.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
        <div className="text-5xl mb-4">🍖</div>
        <h3 className="text-2xl font-bold mb-3">Churrasqueira</h3>
        <p className="text-gray-600">
          Espaço completo para reunir família e amigos.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
        <div className="text-5xl mb-4">🎉</div>
        <h3 className="text-2xl font-bold mb-3">Eventos</h3>
        <p className="text-gray-600">
          Ideal para aniversários, casamentos e confraternizações.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
        <div className="text-5xl mb-4">🌳</div>
        <h3 className="text-2xl font-bold mb-3">Natureza</h3>
        <p className="text-gray-600">
          Muito verde, tranquilidade e um ambiente acolhedor.
        </p>
      </div>

    </div>

  </div>
</section>
<section id="contato" className="bg-green-900 text-white py-16 px-8">
  <div className="max-w-4xl mx-auto text-center">
    <h2 className="text-4xl font-bold mb-6">Entre em Contato</h2>

    <p className="text-lg mb-8">
      Faça sua reserva ou tire suas dúvidas pelo WhatsApp.
    </p>

    <a
      href="https://wa.me/5511972120474"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block bg-green-500 hover:bg-green-600 px-8 py-4 rounded-full text-xl font-bold transition"
    >
      📱 Falar no WhatsApp
    </a>
  </div>
</section>
    </>
  );
}