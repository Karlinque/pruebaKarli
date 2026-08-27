const pillars = [
  { number: "01", title: "Nutrición sin extremos", text: "Ideas claras para comer con más calma, contexto y flexibilidad." },
  { number: "02", title: "Autocuidado con evidencia", text: "Hábitos y cuidado personal vistos con curiosidad, no con promesas mágicas." },
  { number: "03", title: "Ahora entiendo", text: "Explicaciones sencillas para esas dudas de salud que aparecen todos los días." },
  { number: "04", title: "Vida saludable en la vida real", text: "Para cuidar de ti aun cuando el tiempo, el presupuesto y la energía no sobran." }
];

const articles = [
  { tag: "Nutrición sin extremos", title: "¿Comer saludable tiene que ser perfecto?", excerpt: "Una forma más amable y realista de pensar tus decisiones de comida.", color: "bg-sage" },
  { tag: "Ahora entiendo", title: "Qué significa realmente una alimentación equilibrada", excerpt: "No es una lista rígida: es aprender a mirar el conjunto.", color: "bg-sand" },
  { tag: "Vida real", title: "Pequeños hábitos que sí caben en una semana ocupada", excerpt: "Cuidarte no debería sentirse como otra tarea imposible.", color: "bg-[#EAD8D0]" }
];

function Arrow() {
  return <span aria-hidden="true" className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>;
}

export default function Home() {
  return (
    <main>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 md:px-8">
        <a href="#inicio" className="font-display text-xl font-semibold tracking-tight text-ink">cuidarte, <em>sin extremos</em></a>
        <nav aria-label="Navegación principal" className="hidden gap-7 text-sm text-ink/75 md:flex">
          <a href="#sobre-mi" className="nav-link">Sobre mí</a><a href="#pilares" className="nav-link">Temas</a><a href="#articulos" className="nav-link">Artículos</a>
        </nav>
        <a href="#newsletter" className="rounded-full border border-ink px-4 py-2 text-sm font-medium transition hover:bg-ink hover:text-cream">Suscríbete</a>
      </header>

      <section id="inicio" className="mx-auto grid max-w-6xl gap-10 px-6 pb-20 pt-12 md:grid-cols-[1.2fr_.8fr] md:px-8 md:pb-28 md:pt-20">
        <div className="flex flex-col items-start justify-center">
          <p className="eyebrow">NUTRICIÓN · BIENESTAR · VIDA REAL</p>
          <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.05] tracking-tight text-ink md:text-7xl">Información que te ayuda a <em>cuidarte</em>, sin extremos.</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-ink/75">Un espacio para entender mejor tu cuerpo, cuestionar los mensajes que nos complican la vida y construir hábitos que se sientan posibles.</p>
          <a href="#articulos" className="group mt-8 rounded-full bg-clay px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#a8533c]">Explorar artículos<Arrow /></a>
        </div>
        <div className="relative min-h-[330px] overflow-hidden rounded-t-full bg-sage md:min-h-[470px]">
          <div className="absolute inset-x-8 bottom-0 h-[78%] rounded-t-full bg-[#B7C9B7]" />
          <div className="absolute left-[20%] top-[19%] h-24 w-24 rounded-full border-[14px] border-cream/80" />
          <div className="absolute bottom-[19%] right-[14%] h-28 w-28 rounded-full bg-clay/85" />
          <p className="absolute bottom-7 left-7 max-w-40 font-display text-2xl leading-tight text-ink">Aprender sobre tu cuerpo también es una forma de cuidarlo.</p>
        </div>
      </section>

      <section id="sobre-mi" className="bg-ink px-6 py-20 text-cream md:px-8 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[.65fr_1fr] md:gap-20">
          <p className="eyebrow text-sage">HOLA, SOY [TU NOMBRE]</p>
          <div><h2 className="font-display text-4xl leading-tight md:text-5xl">Estoy estudiando Nutrición y quiero hacer que la información de bienestar se sienta más <em>cercana</em>.</h2>
          <p className="mt-7 max-w-2xl leading-8 text-cream/75">Comparto lo que voy aprendiendo con una mirada sencilla, informada y sin juicios. No estoy aquí para decirte cómo vivir: quiero darte contexto para que puedas tomar decisiones más tuyas.</p>
          <a href="#newsletter" className="group mt-7 inline-block border-b border-sage pb-1 text-sm font-semibold text-sage">Conoce un poco más<Arrow /></a></div>
        </div>
      </section>

      <section id="pilares" className="mx-auto max-w-6xl px-6 py-20 md:px-8 md:py-28"><p className="eyebrow">DE QUÉ HABLAMOS AQUÍ</p><h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight text-ink md:text-5xl">Cuidarte puede tener muchas formas.</h2>
        <div className="mt-12 grid border-t border-ink/15 md:grid-cols-2">{pillars.map((pillar) => <article key={pillar.number} className="group border-b border-ink/15 py-7 md:odd:border-r md:odd:pr-10 md:even:pl-10"><span className="text-xs font-bold text-clay">{pillar.number}</span><h3 className="mt-5 font-display text-2xl text-ink">{pillar.title}</h3><p className="mt-3 max-w-sm leading-7 text-ink/65">{pillar.text}</p><a className="mt-5 inline-block text-sm font-semibold text-ink" href="#articulos">Ver más<Arrow /></a></article>)}</div>
      </section>

      <section id="articulos" className="bg-sand px-6 py-20 md:px-8 md:py-28"><div className="mx-auto max-w-6xl"><div className="flex items-end justify-between gap-6"><div><p className="eyebrow">PARA LEER DESPACIO</p><h2 className="mt-4 font-display text-4xl text-ink md:text-5xl">Artículos destacados</h2></div><a className="hidden border-b border-ink pb-1 text-sm font-semibold md:block" href="#">Ver todos</a></div><div className="mt-12 grid gap-7 md:grid-cols-3">{articles.map((article) => <article key={article.title} className="group"><div className={`${article.color} flex aspect-[4/3] items-end p-6`}><span className="font-display text-5xl text-ink/25">{article.tag === "Nutrición sin extremos" ? "01" : article.tag === "Ahora entiendo" ? "02" : "03"}</span></div><p className="mt-5 text-xs font-bold uppercase tracking-[.13em] text-clay">{article.tag}</p><h3 className="mt-2 font-display text-2xl leading-tight text-ink">{article.title}</h3><p className="mt-3 leading-7 text-ink/65">{article.excerpt}</p><a href="#" className="group mt-4 inline-block text-sm font-semibold text-ink">Leer artículo<Arrow /></a></article>)}</div></div></section>

      <section id="newsletter" className="px-6 py-20 md:px-8 md:py-28"><div className="mx-auto max-w-3xl text-center"><p className="eyebrow">UN POCO DE CALMA EN TU BANDEJA</p><h2 className="mt-4 font-display text-4xl leading-tight text-ink md:text-5xl">Cosas que vale la pena entender, una vez al mes.</h2><p className="mx-auto mt-5 max-w-xl leading-7 text-ink/65">Reflexiones, recursos y aprendizajes para cuidar de ti con menos ruido y más información.</p><form className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"><label className="sr-only" htmlFor="email">Tu correo electrónico</label><input id="email" type="email" placeholder="Tu correo electrónico" className="min-h-12 flex-1 rounded-full border border-ink/25 bg-cream px-5 outline-none focus:border-ink focus:ring-2 focus:ring-clay/40" /><button type="submit" className="min-h-12 rounded-full bg-ink px-6 text-sm font-semibold text-cream transition hover:bg-moss">Quiero recibirlo</button></form><p className="mt-3 text-xs text-ink/50">Sin spam. Puedes irte cuando quieras.</p></div></section>

      <footer className="bg-ink px-6 py-10 text-cream md:px-8"><div className="mx-auto flex max-w-6xl flex-col gap-7 md:flex-row md:items-end md:justify-between"><div><p className="font-display text-2xl">cuidarte, <em>sin extremos</em></p><p className="mt-2 text-sm text-cream/60">Nutrición y bienestar para la vida real.</p></div><div className="flex gap-5 text-sm text-cream/80"><a className="footer-link" href="#">Instagram</a><a className="footer-link" href="#">TikTok</a><a className="footer-link" href="#">Pinterest</a></div><p className="text-xs text-cream/50">© {new Date().getFullYear()} [Tu nombre]</p></div></footer>
    </main>
  );
}
