export default function Home() {
  return (
    <main className="bg-[#f4eadf] text-[#1f3b2f] min-h-screen">

      {/* HERO */}
      <section className="px-6 lg:px-20 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* TEXTO */}
          <div>
            <p className="uppercase tracking-[0.3em] text-sm font-bold text-[#6c8a2b]">
              Historia Viva de Cajamarca
            </p>

            <h1 className="text-5xl lg:text-7xl font-black leading-tight mt-6">
              Conoce la historia real de tus productos.
            </h1>

            <p className="mt-8 text-xl text-[#4d5d4f] leading-relaxed max-w-2xl">
              Tecnología blockchain aplicada a productos orgánicos cajamarquinos.
              Verifica autenticidad, trazabilidad y transparencia mediante códigos QR.
            </p>

            <div className="flex gap-4 mt-10 flex-wrap">
              <a
  href="/qr.png"
  target="_blank"
  className="bg-[#6c8a2b] hover:bg-[#5c7723] transition-all text-white px-8 py-4 rounded-2xl font-bold shadow-xl inline-block"
>
  Escanear QR
</a>

             <a
  href="https://www.youtube.com/watch?v=lnCdYeyIo5o"
  target="_blank"
  className="border-2 border-[#6c8a2b] px-8 py-4 rounded-2xl font-bold hover:bg-[#6c8a2b] hover:text-white transition-all inline-block"
>
  Ver Demo
</a>
            </div>
          </div>

          {/* IMAGEN */}
          <div>
            <img
              src="/cholo power.png"
              alt="Campesino cajamarquino"
              className="rounded-[2rem] shadow-2xl border-8 border-white"
            />
          </div>

        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="px-6 lg:px-20 py-20">

        <h2 className="text-5xl font-black text-center text-[#6c8a2b]">
          BENEFICIOS PARA TODOS
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          <div className="bg-white rounded-3xl p-8 shadow-lg text-center">
            <div className="text-5xl mb-6">🛡️</div>
            <h3 className="font-black text-xl">
              Transparencia total
            </h3>

            <p className="mt-4 text-[#4d5d4f]">
              Toda la información del producto registrada de forma segura.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-lg text-center">
            <div className="text-5xl mb-6">🌱</div>
            <h3 className="font-black text-xl">
              Producto auténtico
            </h3>

            <p className="mt-4 text-[#4d5d4f]">
              Garantiza productos orgánicos y libres de falsificación.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-lg text-center">
            <div className="text-5xl mb-6">🤝</div>
            <h3 className="font-black text-xl">
              Comercio justo
            </h3>

            <p className="mt-4 text-[#4d5d4f]">
              Conecta directamente productores y consumidores.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-lg text-center">
            <div className="text-5xl mb-6">📱</div>
            <h3 className="font-black text-xl">
              Información inmediata
            </h3>

            <p className="mt-4 text-[#4d5d4f]">
              Accede al origen y trazabilidad escaneando un QR.
            </p>
          </div>

        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="px-6 lg:px-20 py-20 bg-[#efe2d4]">

        <h2 className="text-5xl font-black text-center text-[#6c8a2b]">
          ¿CÓMO FUNCIONA EL SISTEMA?
        </h2>

        <div className="grid md:grid-cols-5 gap-8 mt-20 text-center">

          <div>
            <div className="text-6xl">👨‍🌾</div>
            <p className="font-bold mt-6">
              El productor registra su producto
            </p>
          </div>

          <div>
            <div className="text-6xl">⛓️</div>
            <p className="font-bold mt-6">
              Blockchain almacena la información
            </p>
          </div>

          <div>
            <div className="text-6xl">🔳</div>
            <p className="font-bold mt-6">
              Se genera un código QR único
            </p>
          </div>

          <div>
            <div className="text-6xl">📲</div>
            <p className="font-bold mt-6">
              El consumidor escanea el código
            </p>
          </div>

          <div>
            <div className="text-6xl">✅</div>
            <p className="font-bold mt-6">
              Visualiza toda la trazabilidad
            </p>
          </div>

        </div>
      </section>

      {/* PRODUCCION */}
      <section className="px-6 lg:px-20 py-24">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>
            <h2 className="text-5xl font-black leading-tight">
              Trazabilidad completa al alcance de tu mano
            </h2>

            <p className="mt-8 text-xl leading-relaxed text-[#4d5d4f]">
              Nuestro sistema basado en blockchain permite verificar cada etapa
              del producto: origen, producción, certificaciones y transporte.
            </p>

            <div className="mt-10 space-y-4 text-lg font-semibold">

              <p>✅ Información inalterable</p>
              <p>✅ Transparencia total</p>
              <p>✅ Comercio justo</p>
              <p>✅ Producción sostenible</p>

            </div>
          </div>

          <div className="bg-white p-6 rounded-[2rem] shadow-2xl">
            <img
              src="/cholo power.png"
              alt="Blockchain Cajamarca"
              className="rounded-[1.5rem]"
            />
          </div>

        </div>

      </section>

      {/* ESTADISTICAS */}
      <section className="px-6 lg:px-20 py-20 bg-[#6c8a2b] text-white">

        <div className="grid md:grid-cols-4 gap-10 text-center">

          <div>
            <h3 className="text-5xl font-black">+500</h3>
            <p className="mt-3 text-lg">Productores beneficiados</p>
          </div>

          <div>
            <h3 className="text-5xl font-black">95%</h3>
            <p className="mt-3 text-lg">Confianza del consumidor</p>
          </div>

          <div>
            <h3 className="text-5xl font-black">100%</h3>
            <p className="mt-3 text-lg">Trazabilidad verificable</p>
          </div>

          <div>
            <h3 className="text-5xl font-black">+40%</h3>
            <p className="mt-3 text-lg">Mayor valor percibido</p>
          </div>

        </div>

      </section>

      {/* FORMULARIO */}
      <section className="px-6 lg:px-20 py-24">

        <div className="max-w-3xl mx-auto bg-white p-10 rounded-[2rem] shadow-2xl">

          <h2 className="text-4xl font-black text-center">
            Queremos conocer tu opinión
          </h2>

          <form
  action="https://docs.google.com/forms/d/e/1FAIpQLSf376aFv2UJzEwVFonLYbrA225q5j_7e9BE4Fghd0zLFFChpQ/formResponse"
  method="POST"
  target="_blank"
  className="mt-10 space-y-6"
>
  <input
    type="text"
    name="entry.716656936"
    placeholder="Tu nombre"
    className="w-full border border-gray-300 rounded-2xl px-6 py-4 outline-none"
    required
  />

  <input
    type="text"
    name="entry.1782923557"
    placeholder="Tu opinión"
    className="w-full border border-gray-300 rounded-2xl px-6 py-4 outline-none"
    required
  />

  <textarea
  name="entry.725376616"
  rows={5}
  placeholder="Tu recomendación..."
  className="w-full border border-gray-300 rounded-2xl px-6 py-4 outline-none"
></textarea>

  <button
    type="submit"
    className="w-full bg-[#6c8a2b] hover:bg-[#5c7723] text-white py-4 rounded-2xl font-bold transition-all"
  >
    Enviar opinión
  </button>
</form>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="bg-[#1f3b2f] text-white px-6 lg:px-20 py-16">

        <div className="grid md:grid-cols-3 gap-10">

          <div>
            <h3 className="text-3xl font-black">
              Historia Viva de Cajamarca
            </h3>

            <p className="mt-6 opacity-80 leading-relaxed">
              Promovemos transparencia y sostenibilidad mediante tecnología blockchain.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-xl">
              Enlaces
            </h4>

            <div className="mt-6 space-y-3 opacity-80">
              <p>Inicio</p>
              <p>Beneficios</p>
              <p>Tecnología</p>
              <p>Nosotros</p>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-xl">
              Contacto
            </h4>

            <div className="mt-6 space-y-3 opacity-80">
              <p>historiavivacajamarca@gmail.com</p>
              <p>+51 944 274 052</p>
              <p>Cajamarca, Perú</p>
            </div>
          </div>

        </div>

      </footer>

    </main>
  );
}