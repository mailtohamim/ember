"use client"

import Image from "next/image"
import Link from "next/link"
import { FlaskConical, Zap, Truck, ArrowRight } from "lucide-react"
import { Hero } from "@/components/ui/Hero"
import { ProductCard } from "@/components/ui/ProductCard"
import { ProductCarousel } from "@/components/ui/ProductCarousel"
import { Button } from "@/components/ui/Button"
import { Navbar } from "@/components/ui/Navbar"
import { Footer } from "@/components/ui/Footer"
import { PRODUCTS } from "@/lib/data"

const FEATURES = [
  { icon: FlaskConical, text: "Lab Tested Purity" },
  { icon: Zap, text: "Fast Acting Formulas" },
  { icon: Truck, text: "Free Shipping Over $50" },
]

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

const GOALS = [
  { id: 1, title: "BUILD MUSCLE", image: "/assets/anastase-maragos-7kEpUPB8vNk-unsplash.jpg", link: "/shop?goal=muscle" },
  { id: 2, title: "BOOST ENERGY", image: "/assets/alonso-reyes-0HlI76m4jxU-unsplash.jpg", link: "/shop?goal=energy" },
  { id: 3, title: "RECOVERY", image: "/assets/valery-sysoev-LDAirERNzew-unsplash.jpg", link: "/shop?goal=recovery" },
]

// Helper component for parallax cards
function ParallaxGoalCard({ goal, index }: { goal: any, index: number }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  // Parallax the image inside the card
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])

  return (
    <Link
      ref={ref}
      href={goal.link}
      className="group relative h-[400px] overflow-hidden border border-white/10 hover:border-ember-orange transition-colors"
    >
      <div className="absolute inset-0 h-[120%] -top-[10%] overflow-hidden">
        <motion.div style={{ y }} className="relative w-full h-full">
          <Image
            src={goal.image}
            alt={goal.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
          />
        </motion.div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
      <div className="absolute bottom-8 left-8">
        <h3 className="text-3xl font-heading font-black uppercase italic text-white flex items-center gap-2">
          {goal.title} <ArrowRight className="h-6 w-6 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
        </h3>
      </div>
    </Link>
  )
}

export default function Home() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])

  return (
    <div className="min-h-screen bg-ember-black text-white" ref={containerRef}>
      <Navbar />

      <main>
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. Trust & Value Banner */}
        <section className="bg-[#1a1a1a] border-y border-white/5 py-6">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-20">
              {FEATURES.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3 text-gray-300">
                  <feature.icon className="h-6 w-6 text-ember-orange" />
                  <span className="font-bold text-sm tracking-wide uppercase">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Shop by Goal */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <h2 className="mb-12 text-center font-heading text-4xl font-black uppercase text-white italic">
              WHAT IS YOUR <span className="text-ember-gradient bg-clip-text text-transparent bg-ember-orange">MISSION?</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {GOALS.map((goal, idx) => (
                <ParallaxGoalCard key={goal.id} goal={goal} index={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* 5. Featured Products (Carousel 1 - Fan Favorites) */}
        <section className="bg-ember-dark">
          <ProductCarousel
            title="FAN FAVORITES"
            products={PRODUCTS}
            viewAllLink="/shop"
          />
        </section>

        {/* 6. Informational/Brand Section with Parallax */}
        <section className="grid grid-cols-1 md:grid-cols-2 overflow-hidden">
          <div className="relative h-[500px] md:h-auto overflow-hidden">
            <motion.div style={{ y }} className="absolute inset-0 h-[120%] -top-[10%]">
              <Image
                src="/assets/anastase-maragos-fG0p4Qh_aWI-unsplash.jpg"
                alt="Science of Heat"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </motion.div>
            <div className="absolute inset-0 bg-ember-orange/10 mix-blend-overlay pointer-events-none" />
          </div>
          <div className="flex flex-col justify-center bg-black p-12 md:p-24 space-y-6 relative z-10">
            <h2 className="font-heading text-4xl font-black uppercase leading-tight">
              THE SCIENCE OF <span className="text-ember-orange">HEAT</span>
            </h2>
            <p className="text-gray-400 leading-relaxed text-lg">
              At EMBER, we do not guess. We formulate. Our blends are crafted with clinically dosed ingredients to help you burn fat, build lean muscle, and sustain peak performance. No fillers. Just fire.
            </p>
            <Button variant="outline" size="lg" className="self-start mt-4">
              LEARN OUR PROCESS
            </Button>
          </div>
        </section>

        {/* 7. New Arrivals (Carousel 2) */}
        <section className="bg-[#0a0a0a]">
          <ProductCarousel
            title="NEW RELEASES"
            products={PRODUCTS.slice().reverse()}
            viewAllLink="/shop"
          />
        </section>

      </main>

      <Footer />
    </div>
  )
}
