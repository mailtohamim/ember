"use client"

import Image from "next/image"
import { Navbar } from "@/components/ui/Navbar"
import { Footer } from "@/components/ui/Footer"
import { FlaskConical, Microscope, ShieldCheck } from "lucide-react"

export default function SciencePage() {
    return (
        <div className="min-h-screen bg-ember-black text-white">
            <Navbar />
            <main>
                {/* Header */}
                <section className="relative py-32 bg-black overflow-hidden">
                    <div className="absolute inset-0">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-ember-orange/20 via-transparent to-transparent opacity-50" />
                    </div>
                    <div className="container mx-auto px-4 relative z-10 text-center">
                        <span className="text-ember-orange font-bold tracking-widest uppercase mb-4 block">Our Methodology</span>
                        <h1 className="text-6xl md:text-8xl font-heading font-black uppercase tracking-tight">
                            THE SCIENCE OF <span className="text-transparent bg-clip-text bg-gradient-to-r from-ember-orange to-red-600">HEAT</span>
                        </h1>
                    </div>
                </section>

                {/* Core Pillars */}
                <section className="py-20 bg-ember-dark">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            <div className="bg-white/5 p-8 border border-white/10 hover:border-ember-orange/50 transition-colors">
                                <FlaskConical className="h-12 w-12 text-ember-orange mb-6" />
                                <h3 className="text-2xl font-heading font-bold uppercase mb-4">Clinical Dosing</h3>
                                <p className="text-gray-400">We don't hide behind proprietary blends. Every ingredient is dosed at levels proven effective in clinical studies.</p>
                            </div>
                            <div className="bg-white/5 p-8 border border-white/10 hover:border-ember-orange/50 transition-colors">
                                <ShieldCheck className="h-12 w-12 text-ember-orange mb-6" />
                                <h3 className="text-2xl font-heading font-bold uppercase mb-4">3rd Party Tested</h3>
                                <p className="text-gray-400">Every batch is tested for purity and potency. What's on the label is exactly what's in the bottle.</p>
                            </div>
                            <div className="bg-white/5 p-8 border border-white/10 hover:border-ember-orange/50 transition-colors">
                                <Microscope className="h-12 w-12 text-ember-orange mb-6" />
                                <h3 className="text-2xl font-heading font-bold uppercase mb-4">Innovation First</h3>
                                <p className="text-gray-400">We constantly research emerging compounds to ensure EMBER athletes have the competitive edge.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Deep Dive Section */}
                <section className="py-20">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                            <div className="relative h-[600px] w-full border border-white/10 overflow-hidden group">
                                <Image
                                    src="/assets/mohamed-fareed-rbSNsoXk-3A-unsplash.jpg"
                                    alt="Thermogenic Science"
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-1000"
                                />
                                <div className="absolute inset-0 bg-ember-orange/10 mix-blend-overlay" />
                            </div>
                            <div className="space-y-8">
                                <h2 className="text-4xl font-heading font-black uppercase">THERMOGENIC PRECISION</h2>
                                <p className="text-lg text-gray-400 leading-relaxed">
                                    Our flagship fat-burning matrix targets metabolism through multiple pathways. By stimulating beta-adrenergic receptors and increasing lipolysis, we help your body use stored fat as a primary fuel source during exercise.
                                </p>
                                <p className="text-lg text-gray-400 leading-relaxed">
                                    But heat is nothing without control. That's why we include adaptogens like Ashwagandha to modulate cortisol levels, ensuring your energy is focused, not frantic.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div >
    )
}
