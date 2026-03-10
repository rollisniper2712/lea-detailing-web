import logo from "./assets/logo.png";
import banner from "./assets/banner.jpg";
export default function App() {
  const services = [
    {
      title: "Lavado y prelavado con espuma",
      description:
        "Limpieza exterior segura y profunda para remover suciedad, polvo y residuos sin maltratar la pintura.",
      icon: "🫧",
    },
    {
      title: "Limpieza y brillo de plásticos",
      description:
        "Renovamos plásticos interiores y exteriores para devolverles presencia, color y acabado profesional.",
      icon: "✨",
    },
    {
      title: "Asientos con inyección-succión",
      description:
        "Eliminación de manchas, polvo y olores con limpieza profunda para tela y superficies delicadas.",
      icon: "🪑",
    },
    {
      title: "Tapices y muebles a domicilio",
      description:
        "Lavado de sofás, sillas y muebles del hogar con atención cómoda en tu ubicación.",
      icon: "🏠",
    },
  ];

  const promotions = [
    {
      name: "Detallado Básico",
      price: "Desde $30",
      badge: "Lavado completo por tamaño",
      details: [
        "Prelavado con espuma activa",
        "Lavado exterior detallado",
        "Limpieza de rines y guardafangos",
        "Aspirado interior completo",
        "Limpieza de tablero, consola y puertas",
        "Acondicionamiento y brillo de plásticos",
        "Secado profesional y acabado final",
      ],
    },
    {
      name: "Detallado Premium",
      price: "Desde $55",
      badge: "Más solicitado",
      details: [
        "Lavado completo",
        "Interiores detallados",
        "Asientos con inyección-succión",
        "Delivery gratis por primera vez",
        "Protección cerámica de cortesía",
      ],
      featured: true,
    },
    {
      name: "Promo Hogar",
      price: "Cotiza",
      badge: "A domicilio",
      details: [
        "Limpieza de sofá o sillas",
        "Servicio a domicilio",
        "Atención rápida y profesional",
      ],
    },
  ];

  const whatsappLink =
    "https://wa.me/50768613210?text=Hola%20LEA%20Detailing,%20quiero%20cotizar%20un%20servicio.";

  return (
    <div className="min-h-screen bg-[#070707] text-white selection:bg-amber-300 selection:text-black">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute -left-10 top-[20%] h-52 w-52 rounded-full bg-yellow-300/10 blur-3xl" />
        <div className="absolute bottom-10 right-0 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "radial-gradient(#f5c24b 0.8px, transparent 0.8px)",
            backgroundSize: "22px 22px",
          }}
        />
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/65 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute -inset-1 rounded-full bg-amber-300/30 blur-md" />
              <img src={logo} alt="LEA Detailing" style={{height:"40px"}} />
            </div>
            <div>
              <div className="text-lg font-black tracking-[0.28em] text-amber-300">
                LEA
              </div>
              <div className="-mt-1 text-[10px] uppercase tracking-[0.45em] text-zinc-400">
                Detailing
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-sm text-zinc-300 md:flex">
            <a href="#servicios" className="transition hover:text-amber-300">
              Servicios
            </a>
            <a href="#promos" className="transition hover:text-amber-300">
              Promociones
            </a>
            <a href="#porque" className="transition hover:text-amber-300">
              Por qué nosotros
            </a>
            <a href="#contacto" className="transition hover:text-amber-300">
              Contacto
            </a>
          </nav>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-amber-300/40 bg-amber-300 px-4 py-2 text-sm font-bold text-black shadow-[0_10px_35px_rgba(245,194,75,0.22)] transition hover:scale-[1.02] hover:bg-yellow-200"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <main className="relative z-10">
        <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="flex flex-col justify-center">
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-amber-300/25 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-amber-200">
              Detallado automotriz & limpieza a domicilio
            </div>

            <h1 className="max-w-xl text-5xl font-black leading-[0.92] tracking-tight sm:text-6xl lg:text-7xl">
              Haz que tu
              <span className="block bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-500 bg-clip-text text-transparent">
                auto brille como nuevo
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-zinc-300 sm:text-lg">
              En <span className="font-semibold text-amber-300">LEA Detailing</span>{" "}
              llevamos el acabado premium a tu carro y también a tu hogar.
              Cuidamos cada detalle con un estilo limpio, elegante y
              profesional para que el resultado se note desde la primera
              mirada.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl bg-gradient-to-r from-amber-300 to-yellow-500 px-6 py-4 text-sm font-black uppercase tracking-[0.18em] text-black shadow-[0_14px_40px_rgba(245,194,75,0.25)] transition hover:-translate-y-[2px]"
              >
                Escríbenos al WhatsApp
              </a>
              <a
                href="#promos"
                className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:border-amber-300/40 hover:text-amber-300"
              >
                Ver promociones
              </a>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                ["+ Calidad", "Acabado premium"],
                ["A domicilio", "Tapices y muebles"],
                ["6861-3210 / 6511-2892", "Cotiza por WhatsApp"],
              ].map(([title, sub]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
                >
                  <div className="text-lg font-black text-amber-300">
                    {title}
                  </div>
                  <div className="mt-1 text-sm text-zinc-400">{sub}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-b from-amber-300/10 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-amber-300/20 bg-gradient-to-br from-[#181818] via-[#0d0d0d] to-black p-5 shadow-[0_20px_80px_rgba(0,0,0,0.6)]">
              <div className="rounded-[1.5rem] border border-white/10 bg-[radial-gradient(circle_at_top,#3b2a05,transparent_50%),linear-gradient(135deg,#0d0d0d,#131313,#080808)] p-6 sm:p-8">
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs uppercase tracking-[0.35em] text-zinc-400">
                      <img
  src={banner}
  alt="LEA Detailing"
  style={{
    width: "100%",
    borderRadius: "20px",
    marginBottom: "20px"
  }}
/>
                      Tarifas básicas
                    </div>
                    <div className="mt-2 text-3xl font-black text-amber-300 sm:text-4xl">
                      Precios por tamaño
                    </div>
                    <div className="mt-2 text-zinc-300">
                      Detallado básico y premium para cada categoría
                    </div>
                  </div>
                  <div className="rounded-full border border-amber-300/25 bg-black/40 px-4 py-2 text-xs font-bold text-amber-200">
                    LEA Premium
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    ["Pequeño", "$30", "$55"],
                    ["Mediano", "$35", "$60"],
                    ["Grande", "$40", "$70"],
                    ["Súper grande", "$45", "$80"],
                  ].map(([size, basic, premium]) => (
                    <div
                      key={size}
                      className="rounded-[1.4rem] border border-white/10 bg-black/40 p-5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]"
                    >
                      <div className="text-xs uppercase tracking-[0.25em] text-zinc-500">
                        {size}
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-3">
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                          <div className="text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                            Básico
                          </div>
                          <div className="mt-1 text-2xl font-black text-amber-300">
                            {basic}
                          </div>
                        </div>
                        <div className="rounded-2xl border border-amber-300/20 bg-amber-300/10 p-3">
                          <div className="text-[11px] uppercase tracking-[0.18em] text-zinc-300">
                            Premium
                          </div>
                          <div className="mt-1 text-2xl font-black text-amber-200">
                            {premium}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="servicios"
          className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16"
        >
          <div className="mb-10 max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.35em] text-amber-300">
              Servicios
            </div>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Todo lo que tu auto y tu hogar necesitan
            </h2>
            <p className="mt-4 text-zinc-400">
              Servicios pensados para clientes que buscan limpieza profunda,
              presentación premium y atención confiable.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="group rounded-[1.8rem] border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-1 hover:border-amber-300/40 hover:bg-white/[0.06]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-300/30 bg-amber-300/10 text-2xl shadow-[0_0_30px_rgba(245,194,75,0.08)]">
                  {service.icon}
                </div>
                <h3 className="mt-5 text-xl font-black text-white group-hover:text-amber-300">
                  {service.title}
                </h3>
                <p className="mt-3 leading-7 text-zinc-400">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="promos"
          className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16"
        >
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-[0.35em] text-amber-300">
                Promociones
              </div>
              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                Ofertas que convierten miradas en clientes
              </h2>
              <p className="mt-4 text-zinc-400">
                Promociones de apertura y paquetes diseñados para ayudarte a
                elegir la opción ideal.
              </p>
            </div>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="w-fit rounded-2xl border border-amber-300/35 bg-amber-300/10 px-5 py-3 text-sm font-black uppercase tracking-[0.18em] text-amber-200 transition hover:bg-amber-300 hover:text-black"
            >
              Cotizar ahora
            </a>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {promotions.map((promo) => (
              <div
                key={promo.name}
                className={`rounded-[2rem] border p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ${
                  promo.featured
                    ? "border-amber-300/40 bg-gradient-to-b from-amber-300/10 to-black"
                    : "border-white/10 bg-white/[0.04]"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-bold uppercase tracking-[0.2em] text-zinc-400">
                      {promo.badge}
                    </div>
                    <h3 className="mt-3 text-2xl font-black text-white">
                      {promo.name}
                    </h3>
                  </div>
                  {promo.featured && (
                    <div className="rounded-full bg-amber-300 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-black">
                      Top
                    </div>
                  )}
                </div>
                <div className="mt-6 text-5xl font-black text-amber-300">
                  {promo.price}
                </div>
                <ul className="mt-6 space-y-3 text-zinc-300">
                  {promo.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-3">
                      <span className="mt-1 text-amber-300">✦</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section
          id="porque"
          className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16"
        >
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
              <div className="text-xs font-bold uppercase tracking-[0.35em] text-amber-300">
                Por qué elegirnos
              </div>
              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                Una imagen seria vende más confianza
              </h2>
              <p className="mt-5 max-w-2xl leading-8 text-zinc-400">
                LEA Detailing combina presencia visual premium, atención cercana
                y resultados que se notan. Nuestro enfoque no es lavar por
                lavar: trabajamos para que cada cliente sienta que su inversión
                valió la pena.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  "Atención directa por WhatsApp",
                  "Presentación elegante y profesional",
                  "Opciones para auto y hogar",
                  "Promociones claras y atractivas",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-black/30 p-4 text-zinc-200"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-amber-300/20 bg-gradient-to-br from-[#1a1304] via-[#0f0f0f] to-black p-8">
              <div className="text-xs font-bold uppercase tracking-[0.35em] text-amber-300">
                Llamado a la acción
              </div>
              <h3 className="mt-3 text-3xl font-black">
                Escríbenos a nuestro WhatsApp
              </h3>
              <div className="mt-6 rounded-[1.6rem] border border-amber-300/20 bg-black/35 p-5">
                <div className="text-sm text-zinc-400">Números de contacto</div>
                <div className="mt-2 text-4xl font-black tracking-wide text-amber-300">
                  6861-3210 / 6511-2892
                </div>
              </div>
              <p className="mt-6 leading-8 text-zinc-300">
                Agenda tu servicio, consulta promociones o solicita tu
                cotización según el tipo de vehículo o mueblería.
              </p>
              <a
                id="contacto"
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex rounded-2xl bg-gradient-to-r from-amber-300 to-yellow-500 px-6 py-4 text-sm font-black uppercase tracking-[0.18em] text-black shadow-[0_14px_40px_rgba(245,194,75,0.25)] transition hover:-translate-y-[2px]"
              >
                Abrir WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black/60">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-zinc-400 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            © {new Date().getFullYear()}{" "}
            <span className="font-bold text-amber-300">LEA Detailing</span>.
            Presencia premium para auto y hogar.
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <span>WhatsApp: 6861-3210 / 6511-2892</span>
            <span>Panamá</span>
          </div>
        </div>
      </footer>
    </div>
  );
}