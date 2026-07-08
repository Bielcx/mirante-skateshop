import { useState, useRef } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { AnimatedThemeToggler } from '@/components/ui/animated-theme-toggler'
import ModelViewer from '@/components/ModelViewer'
import { MapPin, Clock, Phone, ArrowRight, Mail, ShoppingCart, User } from 'lucide-react'
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavbarButton,
} from '@/components/ui/resizable-navbar'
import './App.css'

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  )
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

// ─── constants ───────────────────────────────────────────────────────────────

const TEAL = '#2dd4bf'

const products = [
  { name: 'Shape Baker 8.0', brand: 'Baker Skateboards', price: 'R$ 350', img: '/products/shape-baker.jpg' },
  { name: 'Truck Independent 149', brand: 'Independent Trucks', price: 'R$ 280', img: '/products/truck-independent.png' },
  { name: 'Roda Spitfire 52mm', brand: 'Spitfire Wheels', price: 'R$ 180', img: '/products/roda-spitfire.jpg' },
  { name: 'Tênis Reynolds', brand: 'Emerica', price: 'R$ 420', img: '/products/tenis-reynolds.jpg' },
  { name: 'Camiseta Mirante', brand: 'Mirante Skateshop', price: 'R$ 89', img: '/products/camiseta.png' },
  { name: 'Grip Jessup', brand: 'Jessup', price: 'R$ 25', img: '/products/grip-jessup.png' },
]

const brands = [
  { name: 'Independent', logo: '/logos/independent.png' },
  { name: 'Spitfire', logo: '/logos/spitfire.png' },
  { name: 'Baker', logo: '/logos/baker.png' },
  { name: 'Emerica', logo: '/logos/emerica.png' },
]

const stats = [
  { num: '10+', label: 'Anos de rua' },
  { num: '500+', label: 'Produtos em estoque' },
  { num: '12k', label: 'Clientes satisfeitos' },
  { num: 'SP', label: 'Capital do skate BR' },
]

const hours = [
  { day: 'Segunda – Sexta', time: '10:00 – 20:00' },
  { day: 'Sábado', time: '10:00 – 18:00' },
  { day: 'Domingo', time: '12:00 – 17:00' },
]

// ─── animation variants ───────────────────────────────────────────────────────

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number]

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: EASE, delay: (i as number) * 0.1 },
  }),
}

const slideLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: EASE } },
}

const slideRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: EASE, delay: 0.15 } },
}

// ─── shared components ────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-bold tracking-[0.3em] uppercase mb-4" style={{ color: TEAL }}>
      — {children}
    </p>
  )
}

const defaultInViewVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

function InViewWrapper({
  children,
  className,
  variants = defaultInViewVariants,
}: {
  children: React.ReactNode
  className?: string
  variants?: Variants
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={variants} className={className}>
      {children}
    </motion.div>
  )
}

// ─── main component ───────────────────────────────────────────────────────────

const navLinks = [
  { name: 'Produtos', link: '#produtos' },
  { name: 'Sobre', link: '#sobre' },
  { name: 'Localização', link: '#localizacao' },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* Grain overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px',
        }}
      />

      {/* ── NAV ──────────────────────────────────────────────────────────── */}
      <Navbar>
        <NavBody className="max-w-6xl px-6 h-16">
          <a href="#" className="relative z-20 font-black text-xl tracking-[0.15em] uppercase shrink-0" style={{ color: TEAL }}>
            MIRANTE
          </a>
          <NavItems
            items={navLinks}
            className="text-white/50 hover:text-white"
          />
          <div className="relative z-20 flex items-center gap-4 shrink-0">
            <AnimatedThemeToggler className="text-white/40 hover:text-white transition-colors cursor-pointer [&_svg]:size-[18px]" />
            <a href="#" className="text-white/40 hover:text-white transition-colors">
              <ShoppingCart size={18} />
            </a>
            <a href="#" className="text-white/40 hover:text-white transition-colors">
              <User size={18} />
            </a>
          </div>
        </NavBody>

        <MobileNav>
          <MobileNavHeader className="px-4 h-16">
            <a href="#" className="font-black text-xl tracking-[0.15em] uppercase" style={{ color: TEAL }}>
              MIRANTE
            </a>
            <div className="flex items-center gap-3">
              <AnimatedThemeToggler className="text-white/60 hover:text-white transition-colors [&_svg]:size-5" />
              <MobileNavToggle isOpen={menuOpen} onClick={() => setMenuOpen(!menuOpen)} />
            </div>
          </MobileNavHeader>
          <MobileNavMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)}>
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.link}
                onClick={() => setMenuOpen(false)}
                className="w-full py-2 text-sm font-black uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors"
              >
                {item.name}
              </a>
            ))}
            <div className="w-full pt-4 border-t border-white/10 flex flex-col gap-3">
              <a href="#" className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors">
                <ShoppingCart size={16} /> Carrinho
              </a>
              <NavbarButton
                href="#"
                className="rounded-none w-full text-center bg-[#2dd4bf] text-black font-black text-xs uppercase tracking-wider py-2 shadow-none hover:-translate-y-0"
              >
                Login / Minha Conta
              </NavbarButton>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center">
        {/* ambient glow */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: '10%',
            left: '-10%',
            width: '600px',
            height: '600px',
            background: `radial-gradient(circle, ${TEAL}08 0%, transparent 70%)`,
          }}
        />
        <div
          className="absolute pointer-events-none"
          style={{
            bottom: '0',
            right: '-5%',
            width: '500px',
            height: '500px',
            background: `radial-gradient(circle, ${TEAL}05 0%, transparent 70%)`,
          }}
        />

        {/* subtle grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(${TEAL}06 1px, transparent 1px), linear-gradient(90deg, ${TEAL}06 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
          }}
        />

        <div className="max-w-6xl mx-auto px-6 pt-28 pb-20 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

            {/* ── text column ── */}
            <div className="flex-[0.55] min-w-0">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.14 } } }}
              >
                <motion.p
                  variants={fadeUp}
                  custom={0}
                  className="text-xs font-bold tracking-[0.4em] uppercase mb-8"
                  style={{ color: TEAL }}
                >
                  — São Paulo, Brasil
                </motion.p>

                <motion.h1
                  variants={fadeUp}
                  custom={1}
                  className="font-black uppercase leading-[0.85] tracking-tighter text-white"
                  style={{ fontSize: 'clamp(2.8rem, 7vw, 4rem)' }}
                >
                  Mirante
                </motion.h1>

                <motion.h1
                  variants={fadeUp}
                  custom={2}
                  className="font-black uppercase leading-[0.85] tracking-tighter"
                  style={{ fontSize: 'clamp(3.5rem, 10vw, 7.5rem)', color: TEAL }}
                >
                  Skate<span className="text-white/20">shop</span>
                </motion.h1>

                <motion.div variants={fadeUp} custom={3} className="mt-10 max-w-md">
                  <p className="text-white/40 text-lg leading-relaxed">
                    Cultura de rua, produto de qualidade.
                    <br />
                    São Paulo, desde sempre.
                  </p>
                </motion.div>

                <motion.div variants={fadeUp} custom={4} className="mt-10 flex flex-wrap gap-4">
                  <Button
                    asChild
                    className="rounded-none h-12 px-8 text-sm font-black uppercase tracking-widest text-black"
                    style={{ backgroundColor: TEAL }}
                  >
                    <a href="#produtos">
                      Ver Produtos <ArrowRight className="ml-2 size-4" />
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="rounded-none h-12 px-8 text-sm font-black uppercase tracking-widest bg-transparent text-white/60 hover:text-white border-white/10 hover:border-white/30 hover:bg-transparent"
                  >
                    <a href="#sobre">Nossa História</a>
                  </Button>
                </motion.div>
              </motion.div>
            </div>

            {/* ── 3D model column ── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.55, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="lg:flex-[0.45] w-full flex justify-center lg:justify-end shrink-0"
            >
              <div style={{ width: '100%', height: 600, overflow: 'visible', marginLeft: '5rem', paddingRight: '1rem' }}>
                <ModelViewer
                  url="/skateboard_01.glb"
                  width="100%"
                  height={600}
                  environmentPreset="city"
                  autoRotate={true}
                  autoRotateSpeed={0.3}
                  defaultZoom={3.5}
                  minZoomDistance={2}
                  maxZoomDistance={8}
                  modelXOffset={-0.1}
                />
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 1 }}
            className="absolute bottom-10 left-6 flex items-center gap-3 text-white/20 text-[10px] uppercase tracking-[0.3em]"
          >
            <div className="w-10 h-px bg-white/20" />
            Scroll
          </motion.div>
        </div>
      </section>

      {/* ── MARQUEE ──────────────────────────────────────────────────────── */}
      <div className="overflow-hidden py-2">
        <div className="marquee-track py-5 gap-0 items-center">
          {[...brands, ...brands, ...brands, ...brands, ...brands, ...brands, ...brands, ...brands].map((brand, i) => (
            <div key={i} className="shrink-0 px-12 flex items-center">
              <img
                src={brand.logo}
                alt={brand.name}
                className="brand-logo"
                style={{ height: 32, width: 'auto' }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ── PRODUCTS ─────────────────────────────────────────────────────── */}
      <section id="produtos" className="border-b" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
        {/* Section title — outside the scroll stack so it stays fixed above */}
        <div className="pt-28 pb-0 max-w-6xl mx-auto px-6">
          <InViewWrapper>
            <SectionLabel>Catálogo</SectionLabel>
            <h2
              className="font-black uppercase tracking-tighter leading-none"
              style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)' }}
            >
              Nossos
              <br />
              Produtos
            </h2>
          </InViewWrapper>
        </div>

        <div className="pb-28 pt-12 max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.04]">
            {products.map((p) => (
              <div
                key={p.name}
                className="group flex flex-col bg-[#141414] border border-transparent hover:border-[#2dd4bf]/50 transition-colors duration-300"
              >
                <div className="w-full aspect-[4/3] bg-white flex items-center justify-center border-b border-white/[0.04] group-hover:border-[#2dd4bf]/20 transition-colors duration-300 overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* info */}
                <div className="flex flex-col flex-1 p-6 gap-3">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: 'rgba(255,255,255,0.3)' }}>
                    {p.brand}
                  </p>
                  <h3 className="text-white font-black uppercase tracking-tight text-lg leading-tight">
                    {p.name}
                  </h3>
                  <p className="font-black text-xl mt-auto pt-4" style={{ color: TEAL }}>
                    {p.price}
                  </p>
                  <button
                    className="mt-2 w-full py-3 text-xs font-black uppercase tracking-widest border transition-colors duration-300 text-white/50 border-white/10 hover:bg-[#2dd4bf] hover:text-black hover:border-[#2dd4bf]"
                  >
                    Adicionar ao Carrinho
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────────────────── */}
      <section id="sobre" className="py-28 border-b" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">
            <InViewWrapper variants={slideLeft}>
              <SectionLabel>Nossa história</SectionLabel>
              <h2
                className="font-black uppercase tracking-tighter leading-[0.9] mb-8"
                style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
              >
                Nascida na{' '}
                <span style={{ color: TEAL }}>rua.</span>
                <br />
                Feita pra durar.
              </h2>
              <div className="space-y-5 text-white/40 leading-relaxed text-[0.95rem]">
                <p>
                  A Mirante Skateshop nasceu da necessidade. Numa cidade que não para, criamos um espaço onde a galera
                  do skate pode encontrar produto de qualidade sem precisar sair da quebrada.
                </p>
                <p>
                  São Paulo tem milhares de skaters e merece uma loja que entende a cultura — não só vende produto.
                  A gente vive o que vende: nossa equipe é formada por skatistas de rua que conhecem cada pista da cidade.
                </p>
                <p>
                  De iniciante a profissional, aqui você é bem-vindo. Setup completo, galera que entende, preço justo.
                </p>
              </div>

              <div className="mt-10 pt-8 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                <blockquote
                  className="text-xl font-black uppercase tracking-tight italic leading-snug"
                  style={{ color: TEAL }}
                >
                  "A cidade é nossa pista.
                  <br />
                  São Paulo nunca para."
                </blockquote>
              </div>
            </InViewWrapper>

            <InViewWrapper variants={slideRight}>
              <div className="grid grid-cols-2 gap-px" style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}>
                {stats.map((stat) => (
                  <div key={stat.label} className="bg-[#0a0a0a] p-8 flex flex-col gap-3">
                    <span
                      className="font-black leading-none"
                      style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: TEAL }}
                    >
                      {stat.num}
                    </span>
                    <span className="text-white/30 text-xs uppercase tracking-[0.2em] font-bold">{stat.label}</span>
                  </div>
                ))}
              </div>

              <div
                className="mt-px p-8 flex flex-col gap-3"
                style={{ backgroundColor: '#0d0d0d', border: `1px solid ${TEAL}10` }}
              >
                <span className="text-white/20 text-xs uppercase tracking-widest font-bold">Parceiros</span>
                <div className="flex flex-wrap gap-3 mt-2">
                  {['Independent', 'Vans', 'Spitfire', 'Bones', 'Nike SB', 'Thunder', 'Emerica', 'Lakai'].map((brand) => (
                    <span
                      key={brand}
                      className="text-xs font-bold uppercase tracking-wider text-white/30 border px-2 py-1"
                      style={{ borderColor: 'rgba(255,255,255,0.06)' }}
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            </InViewWrapper>
          </div>
        </div>
      </section>

      {/* ── LOCATION ─────────────────────────────────────────────────────── */}
      <section id="localizacao" className="py-28">
        <div className="max-w-6xl mx-auto px-6">
          <InViewWrapper className="mb-16">
            <SectionLabel>Nos encontre</SectionLabel>
            <h2
              className="font-black uppercase tracking-tighter leading-none"
              style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)' }}
            >
              Onde
              <br />
              Estamos
            </h2>
          </InViewWrapper>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-px" style={{ backgroundColor: 'rgba(255,255,255,0.04)' }}>
            {/* Address */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#0a0a0a] p-10 flex flex-col gap-8"
            >
              <div className="flex items-start gap-5">
                <div
                  className="shrink-0 w-10 h-10 flex items-center justify-center"
                  style={{ backgroundColor: `${TEAL}10` }}
                >
                  <MapPin size={18} style={{ color: TEAL }} />
                </div>
                <div>
                  <p className="font-bold text-base mb-2 uppercase tracking-wider text-sm">Endereço</p>
                  <p className="text-white/40 leading-relaxed text-sm">
                    Rua Augusta, 1234 — Consolação
                    <br />
                    São Paulo — SP, 01304-001
                    <br />
                    Brasil
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div
                  className="shrink-0 w-10 h-10 flex items-center justify-center"
                  style={{ backgroundColor: `${TEAL}10` }}
                >
                  <Phone size={18} style={{ color: TEAL }} />
                </div>
                <div>
                  <p className="font-bold text-base mb-2 uppercase tracking-wider text-sm">Telefone</p>
                  <p className="text-white/40 text-sm">(11) 99999-0000</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div
                  className="shrink-0 w-10 h-10 flex items-center justify-center"
                  style={{ backgroundColor: `${TEAL}10` }}
                >
                  <Mail size={18} style={{ color: TEAL }} />
                </div>
                <div>
                  <p className="font-bold text-base mb-2 uppercase tracking-wider text-sm">E-mail</p>
                  <p className="text-white/40 text-sm">contato@miranteskate.com.br</p>
                </div>
              </div>
            </motion.div>

            {/* Hours */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#0a0a0a] p-10"
            >
              <div className="flex items-center gap-4 mb-8">
                <div
                  className="shrink-0 w-10 h-10 flex items-center justify-center"
                  style={{ backgroundColor: `${TEAL}10` }}
                >
                  <Clock size={18} style={{ color: TEAL }} />
                </div>
                <p className="font-bold text-sm uppercase tracking-wider">Horários de Funcionamento</p>
              </div>

              <div className="space-y-0">
                {hours.map((item, i) => (
                  <div
                    key={item.day}
                    className="flex justify-between items-center py-4"
                    style={{
                      borderBottom: i < hours.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                    }}
                  >
                    <span className="text-white/35 text-sm">{item.day}</span>
                    <span className="text-white text-sm font-bold tabular-nums">{item.time}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm font-bold uppercase tracking-wider transition-colors"
                  style={{ color: TEAL }}
                >
                  <InstagramIcon size={16} />
                  @miranteskate
                </a>
              </div>
            </motion.div>
          </div>

          {/* map placeholder */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative mt-px overflow-hidden"
            style={{ aspectRatio: '16 / 4', backgroundColor: '#0d0d0d', borderTop: `1px solid rgba(255,255,255,0.03)` }}
          >
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `linear-gradient(${TEAL}04 1px, transparent 1px), linear-gradient(90deg, ${TEAL}04 1px, transparent 1px)`,
                backgroundSize: '48px 48px',
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center gap-3 text-white/15 text-xs uppercase tracking-[0.4em]">
              <MapPin size={14} style={{ color: TEAL }} />
              São Paulo, SP — Consolação
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────────── */}
      <footer className="border-t py-10" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-white/30 text-xs uppercase tracking-wider">
              Site desenvolvido por{' '}
              <span className="font-bold" style={{ color: TEAL }}>Gabriel</span>
              {' '}— Dev &amp; Skatista
            </p>

            <div className="flex items-center gap-5">
              {[
                { icon: <GithubIcon size={20} />, href: 'https://github.com/Bielcx', label: 'GitHub' },
                { icon: <LinkedinIcon size={20} />, href: 'https://www.linkedin.com/in/gabrielcavalcanti-dev/', label: 'LinkedIn' },
                { icon: <Mail size={20} />, href: 'mailto:biel.cavalcanti1@hotmail.com', label: 'Email' },
              ].map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="transition-opacity duration-200 hover:opacity-70"
                  style={{ color: TEAL }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <p
            className="mt-8 pt-6 border-t text-center text-white/15 text-xs uppercase tracking-wider"
            style={{ borderColor: 'rgba(255,255,255,0.05)' }}
          >
            © 2025 Mirante Skateshop. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}
