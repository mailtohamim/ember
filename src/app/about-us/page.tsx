"use client"

import Image from "next/image"
import { Navbar } from "@/components/ui/Navbar"
import { Footer } from "@/components/ui/Footer"

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-ember-black text-white">
            <Navbar />
            <main>
                {/* Simple Text Hero */}
                <section className="py-32 container mx-auto px-4 text-center">
                    <h1 className="text-5xl md:text-7xl font-heading font-black uppercase mb-8">
                        NOT FOR THE <span className="text-gray-700">PASSIVE</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        EMBER was born from a simple frustration: the supplement industry is full of noise. Weak formulas, hidden blends, and flashy marketing with zero substance. We built EMBER for the athletes who demand more.
                    </p>
                    <p className="text-sm text-gray-500 mt-6 uppercase tracking-widest">
                        EMBER is manufactured by UB Nutraceuticals Ltd.
                    </p>
                </section>

                {/* Mission Statement */}
                <section className="py-20 bg-white text-black">
                    <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl font-heading font-black uppercase mb-6">OUR MISSION</h2>
                            <p className="text-lg font-medium leading-relaxed">
                                To provide the highest quality, most effective sports nutrition products on the planet. We exist to fuel the fire of ambition in every athlete, bodybuilder, and fitness enthusiast who refuses to settle for average.
                            </p>
                        </div>
                        <div className="h-[400px] relative overflow-hidden">
                            <Image
                                src="/assets/luke-witter-k47w6BeapCs-unsplash.jpg"
                                alt="Ember Community"
                                fill
                                className="object-cover hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-black/20" />
                        </div>
                    </div>
                </section>

                {/* Values */}
                <section className="py-24 container mx-auto px-4">
                    <h2 className="text-center text-3xl font-heading font-black uppercase mb-16 text-ember-orange">CORE VALUES</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="p-6 border border-white/10">
                            <h3 className="text-2xl font-bold uppercase mb-4">Transparency</h3>
                            <p className="text-gray-400">No secrets. Just science.</p>
                        </div>
                        <div className="p-6 border border-white/10">
                            <h3 className="text-2xl font-bold uppercase mb-4">Potency</h3>
                            <p className="text-gray-400">Dosed for results, not margins.</p>
                        </div>
                        <div className="p-6 border border-white/10">
                            <h3 className="text-2xl font-bold uppercase mb-4">Passion</h3>
                            <p className="text-gray-400">We live this lifestyle.</p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div >
    )
}
