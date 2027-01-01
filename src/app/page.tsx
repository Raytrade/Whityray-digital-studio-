import EnquiryForm from "./enquiry-form";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Code2, Layers3, ShoppingBag, Sparkles, WandSparkles, Workflow } from "lucide-react";

const services = [
  { icon: Code2, number: "01", title: "Web development", text: "Fast, responsive websites and custom web applications built around the way your business works.", tags: ["React", "Next.js", "JavaScript"] },
  { icon: Layers3, number: "02", title: "Website design", text: "Clear, distinctive interfaces that make your brand feel credible and help visitors take action.", tags: ["Framer", "Webflow", "UI/UX"] },
  { icon: ShoppingBag, number: "03", title: "E-commerce", text: "Online stores designed to make product discovery, checkout and day-to-day management easier.", tags: ["Shopify", "WordPress", "Payments"] },
  { icon: Workflow, number: "04", title: "Digital systems", text: "Practical integrations, backend features and AI-powered workflows that connect your tools.", tags: ["Supabase", "APIs", "AI"] }
];

const projects = [
  { name: "Commerce experience", type: "E-commerce concept", description: "A product-first storefront concept with a focused shopping journey.", className: "art-commerce", label: "STORE / 001" },
  { name: "Studio identity", type: "Brand & web concept", description: "A bold digital home for a modern creative business.", className: "art-studio", label: "IDENTITY / 002" },
  { name: "SaaS dashboard", type: "Web application concept", description: "A clean interface concept for managing data and daily operations.", className: "art-dashboard", label: "PRODUCT / 003" }
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <header className="container flex h-20 items-center justify-between border-b border-white/10">
        <a href="#home" aria-label="WhityRay Digital Studio home" className="flex items-center gap-2.5"><svg viewBox="0 0 48 48" aria-hidden="true" className="h-9 w-9"><path d="M5 10 14 37 24 17 34 37 43 10" fill="none" stroke="#c8f169" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/><path d="M9 39h30" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg><span className="text-lg font-bold tracking-tight">WHITYRAY<span className="text-lime">.</span><span className="mt-0.5 block text-[8px] font-medium tracking-[.28em] text-white/45">DIGITAL STUDIO</span></span></a>
        <nav className="hidden items-center gap-8 text-sm text-white/65 md:flex">
          <a className="transition hover:text-lime" href="#services">Services</a>
          <a className="transition hover:text-lime" href="#work">Selected work</a>
          <a className="transition hover:text-lime" href="#about">About</a>
        </nav>
        <a href="#contact" className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold transition hover:border-lime hover:text-lime">LET’S TALK <ArrowUpRight className="ml-1 inline h-3.5 w-3.5" /></a>
      </header>

      <section id="home" className="grid-lines relative">
        <div className="container grid min-h-[690px] items-center gap-12 py-24 lg:grid-cols-[1.15fr_.85fr]">
          <div className="relative z-10">
            <div className="eyebrow mb-8 flex items-center gap-3"><span className="h-px w-8 bg-lime" /> Independent digital studio</div>
            <h1 className="max-w-4xl text-[clamp(58px,9vw,112px)] font-semibold leading-[.88] tracking-[-.085em]">Ideas into <span className="text-lime">digital</span> experiences.</h1>
            <p className="mt-9 max-w-lg text-base leading-7 text-white/55">We design and build thoughtful websites, online stores and digital products that help ambitious businesses move forward.</p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a href="#work" className="rounded-full bg-lime px-7 py-4 text-sm font-bold text-ink transition hover:bg-white">Explore our work <ArrowUpRight className="ml-2 inline h-4 w-4" /></a>
              <a href="#services" className="text-sm text-white/65 transition hover:text-lime">What we do <ArrowDownRight className="ml-1 inline h-4 w-4" /></a>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[490px]">
            <div className="absolute inset-[8%] rounded-full border border-lime/20" />
            <div className="absolute inset-[18%] rounded-full border border-lime/25" />
            <div className="absolute inset-[29%] rounded-full bg-lime/[.08] blur-xl" />
            <div className="absolute left-1/2 top-1/2 flex h-44 w-44 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[2.5rem] border border-lime/40 bg-[#141a13] shadow-[0_0_100px_rgba(200,241,105,.13)] rotate-[-12deg]">
              <div className="rotate-[12deg] text-center"><Sparkles className="mx-auto mb-3 h-9 w-9 text-lime" /><span className="text-xs font-bold tracking-[.2em]">MAKE IT</span><div className="text-2xl font-bold tracking-tight text-lime">MATTER.</div></div>
            </div>
            <div className="absolute right-2 top-[18%] rounded-full border border-white/10 bg-ink/80 px-4 py-2 text-[10px] tracking-widest text-white/65">DESIGN / BUILD</div>
            <div className="absolute bottom-[13%] left-0 rounded-full border border-white/10 bg-ink/80 px-4 py-2 text-[10px] tracking-widest text-white/65">IDEAS → IMPACT</div>
            <div className="absolute right-[10%] bottom-[5%] h-3 w-3 rounded-full bg-lime shadow-[0_0_25px_#c8f169]" />
          </div>
        </div>
        <div className="container flex flex-wrap items-center justify-between gap-5 border-t border-white/10 py-6 text-[10px] tracking-[.16em] text-white/40"><span>STRATEGY · DESIGN · DEVELOPMENT</span><span>BUILT FOR WHAT’S NEXT <ArrowDownRight className="ml-1 inline h-3 w-3 text-lime" /></span></div>
      </section>

      <section id="services" className="container py-28">
        <div className="eyebrow mb-6">01 / What we do</div>
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end"><h2 className="section-title">Digital craft, <span className="text-white/35">built around your goals.</span></h2><p className="max-w-xs text-sm leading-6 text-white/50">From the first idea to the final interaction, every detail has a job to do.</p></div>
        <div className="grid gap-3 md:grid-cols-2">
          {services.map((service) => { const Icon = service.icon; return <article key={service.number} className="card group rounded-2xl p-8 transition duration-300 hover:border-lime/40">
            <div className="mb-12 flex items-center justify-between"><Icon className="h-7 w-7 text-lime" strokeWidth={1.5} /><span className="text-xs text-white/30">{service.number}</span></div>
            <h3 className="text-2xl font-semibold tracking-tight">{service.title}</h3><p className="mt-3 max-w-md text-sm leading-6 text-white/50">{service.text}</p>
            <div className="mt-7 flex flex-wrap gap-2">{service.tags.map(tag => <span key={tag} className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] text-white/50">{tag}</span>)}</div>
          </article>; })}
        </div>
      </section>

      <section id="packages" className="container py-24">
        <div className="eyebrow mb-6">02 / Ways to work together</div>
        <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 className="section-title">The right build <span className="text-white/35">for your next move.</span></h2>
          <p className="max-w-xs text-sm leading-6 text-white/50">Clear starting points. Every project is scoped around your goals before work begins.</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <article className="card rounded-2xl p-7">
            <span className="text-[10px] tracking-[.18em] text-lime">01 / START STRONG</span>
            <h3 className="mt-5 text-2xl font-semibold">Landing page</h3>
            <p className="mt-3 min-h-12 text-sm leading-6 text-white/50">A focused page for a product, service, campaign or personal brand.</p>
            <ul className="mt-7 space-y-3 text-sm text-white/65"><li>• Custom responsive layout</li><li>• Clear calls to action</li><li>• Contact integration</li><li>• Basic search optimisation</li></ul>
            <a className="mt-9 inline-flex items-center text-sm font-semibold text-lime hover:text-white" href="https://wa.me/2349164029756?text=Hello%20WhityRay%2C%20I%27m%20interested%20in%20a%20landing%20page.">Discuss this package <ArrowUpRight className="ml-2 h-4 w-4"/></a>
          </article>
          <article className="rounded-2xl border border-lime/40 bg-[#151c12] p-7">
            <span className="text-[10px] tracking-[.18em] text-lime">02 / BUILD CREDIBILITY</span>
            <h3 className="mt-5 text-2xl font-semibold">Business website</h3>
            <p className="mt-3 min-h-12 text-sm leading-6 text-white/55">A complete online presence that explains what you do and builds trust.</p>
            <ul className="mt-7 space-y-3 text-sm text-white/70"><li>• Multi-section or multi-page site</li><li>• Services and about pages</li><li>• Contact and enquiry pathways</li><li>• Responsive and SEO-ready setup</li></ul>
            <a className="mt-9 inline-flex items-center text-sm font-semibold text-lime hover:text-white" href="https://wa.me/2349164029756?text=Hello%20WhityRay%2C%20I%27m%20interested%20in%20a%20business%20website.">Discuss this package <ArrowUpRight className="ml-2 h-4 w-4"/></a>
          </article>
          <article className="card rounded-2xl p-7">
            <span className="text-[10px] tracking-[.18em] text-lime">03 / SELL ONLINE</span>
            <h3 className="mt-5 text-2xl font-semibold">Online store</h3>
            <p className="mt-3 min-h-12 text-sm leading-6 text-white/50">An e-commerce experience for presenting products and taking orders.</p>
            <ul className="mt-7 space-y-3 text-sm text-white/65"><li>• Product and category setup</li><li>• Cart and checkout configuration</li><li>• Store management basics</li><li>• Payment options scoped to region</li></ul>
            <a className="mt-9 inline-flex items-center text-sm font-semibold text-lime hover:text-white" href="https://wa.me/2349164029756?text=Hello%20WhityRay%2C%20I%27m%20interested%20in%20an%20online%20store.">Discuss this package <ArrowUpRight className="ml-2 h-4 w-4"/></a>
          </article>
        </div>
        <p className="mt-6 text-xs leading-5 text-white/35">Pricing is provided after a short discovery discussion and written scope. Domain, hosting, paid themes, plugins and third-party fees are quoted separately where applicable.</p>
      </section>

      <section id="work" className="border-y border-white/10 bg-[#0d1111] py-28">
        <div className="container">
          <div className="eyebrow mb-6">03 / Selected concepts</div>
          <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end"><h2 className="section-title">Work with <span className="text-lime">purpose.</span></h2><p className="max-w-xs text-sm leading-6 text-white/50">A preview of the kinds of digital experiences we create. These are concept explorations, not claimed client commissions.</p></div>
          <div className="grid gap-5 md:grid-cols-3">
            {projects.map((project, index) => <article key={project.name} className="group">
              <div className={`project-art rounded-xl border border-white/10 ${project.className} `}>
                <span className="absolute left-5 top-5 z-10 text-[10px] tracking-widest text-white/60">{project.label}</span>
                {index === 0 && <div className="absolute inset-x-8 bottom-8 z-10 rounded-xl border border-white/15 bg-[#161d19] p-5 shadow-2xl"><div className="mb-5 h-2 w-16 rounded bg-lime/70" /><div className="h-20 rounded-lg bg-gradient-to-br from-[#d3d8c7] to-[#68745e]" /><div className="mt-4 h-2 w-3/4 rounded bg-white/20" /><div className="mt-2 h-2 w-1/2 rounded bg-white/10" /></div>}
                {index === 1 && <div className="absolute inset-8 z-10 flex flex-col justify-center rounded-xl border border-white/10 bg-[#29241e] p-7"><WandSparkles className="mb-5 h-8 w-8 text-[#e3b982]" /><div className="text-3xl font-semibold tracking-[-.06em]">FORM<br/>FOLLOWS<br/><span className="text-[#e3b982]">FEELING.</span></div></div>}
                {index === 2 && <div className="absolute inset-7 z-10 rounded-xl border border-white/10 bg-[#131c24] p-5"><div className="mb-5 flex gap-2"><i className="h-2 w-2 rounded-full bg-lime"/><i className="h-2 w-2 rounded-full bg-white/20"/><i className="h-2 w-2 rounded-full bg-white/20"/></div><div className="grid grid-cols-3 gap-2"><div className="col-span-2 h-20 rounded bg-[#25394a]"/><div className="h-20 rounded bg-[#293d36]"/><div className="col-span-3 h-14 rounded bg-white/[.06]"/></div><div className="mt-4 h-2 w-2/3 rounded bg-white/20"/><div className="mt-2 h-2 w-1/2 rounded bg-white/10"/></div>}
              </div>
              <div className="mt-5 flex items-start justify-between gap-3"><div><h3 className="text-lg font-semibold">{project.name}</h3><p className="mt-1 text-xs text-white/40">{project.type}</p><p className="mt-3 text-sm leading-6 text-white/50">{project.description}</p></div><ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-lime transition group-hover:-translate-y-1 group-hover:translate-x-1"/></div>
            </article>)}
          </div>
        </div>
      </section>

      <section id="about" className="container grid gap-12 py-28 lg:grid-cols-2 lg:items-center">
        <div><div className="eyebrow mb-6">04 / The approach</div><h2 className="section-title">Good work is more than <span className="text-white/35">good-looking.</span></h2></div>
        <div className="space-y-7 text-sm leading-7 text-white/55"><p>WhityRay Digital Studio brings design thinking and practical development together. The aim is simple: make digital products that look considered, work reliably and support real business objectives.</p><p>We value clear communication, thoughtful structure, responsive performance and details that make the experience feel complete.</p><div className="border-l border-lime pl-5 text-base text-white">Understand the goal. Design the experience. Build it properly.</div></div>
      </section>

      <section id="enquiry" className="container py-24">
        <div className="eyebrow mb-6">05 / Project enquiry</div>
        <div className="mb-10 grid gap-6 md:grid-cols-[1fr_.7fr] md:items-end">
          <h2 className="section-title">Tell us what <span className="text-lime">you’re building.</span></h2>
          <p className="text-sm leading-6 text-white/50">Share a few details about your project. Your enquiry will be prepared in WhatsApp so you can review it and send it directly.</p>
        </div>
        <EnquiryForm />
      </section>

      <section id="contact" className="container pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-lime/20 bg-[#151c12] px-8 py-16 md:px-16 md:py-20">
          <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-lime/10" /><div className="absolute -right-8 -top-16 h-64 w-64 rounded-full border border-lime/10" />
          <div className="relative max-w-3xl"><div className="eyebrow mb-6">05 / Start a project</div><h2 className="text-[clamp(44px,7vw,82px)] font-semibold leading-[.95] tracking-[-.07em]">Have an idea?<br/><span className="text-lime">Let’s build it.</span></h2><p className="mt-7 max-w-md text-sm leading-6 text-white/55">Tell us what you’re working on and what you need. We’ll take it from there.</p><div className="mt-9 flex flex-wrap gap-3"><a href="https://wa.me/2349164029756?text=Hello%20WhityRay%20Digital%20Studio%2C%20I%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full bg-lime px-7 py-4 text-sm font-bold text-ink transition hover:bg-white">Chat on WhatsApp <ArrowUpRight className="ml-3 h-4 w-4"/></a><a href="mailto:whityray939@gmail.com?subject=Project%20enquiry" className="inline-flex items-center rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:border-lime hover:text-lime">Email the studio <ArrowUpRight className="ml-3 h-4 w-4"/></a></div></div>
        </div>
      </section>

      <footer className="container flex flex-col justify-between gap-5 border-t border-white/10 py-8 text-xs text-white/40 sm:flex-row sm:items-center"><a href="#home" aria-label="WhityRay Digital Studio home" className="flex items-center gap-2 font-bold tracking-tight text-white"><svg viewBox="0 0 48 48" aria-hidden="true" className="h-7 w-7"><path d="M5 10 14 37 24 17 34 37 43 10" fill="none" stroke="#c8f169" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/><path d="M9 39h30" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>WHITYRAY<span className="text-lime">.</span></a><span>Independent digital studio · Design with intent. Build with purpose.</span><a href="#home" className="transition hover:text-lime">Back to top <ArrowUpRight className="ml-1 inline h-3 w-3"/></a></footer>
    </main>
  );
}
