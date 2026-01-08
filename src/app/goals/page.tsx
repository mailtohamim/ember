"use client"

import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/ui/Navbar"
import { Footer } from "@/components/ui/Footer"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/Button"

const GOALS = [
    {
        id: "build-muscle",
        title: "Build Lean Muscle",
        description: "Maximize hypertrophy and strength gains with our scientifically formulated protein and creatine blends.",
        image: "/assets/anastase-maragos-7kEpUPB8vNk-unsplash.jpg",
        products: ["1", "4", "5"],
        link: "/shop?cat=Protein"
    },
    {
        id: "boost-energy",
        title: "Explosive Energy",
        description: "Ignite your workouts with high-stimulant pre-workouts designed for laser focus and endurance.",
        image: "/assets/alonso-reyes-0HlI76m4jxU-unsplash.jpg",
        products: ["2", "3"],
        link: "/shop?cat=Pre-Workout"
    },
    {
        id: "recovery",
        title: "Rapid Recovery",
        description: "Bounce back faster with BCAAs, EAAs, and hydration formulas that repair muscle tissue overnight.",
        image: "/assets/valery-sysoev-LDAirERNzew-unsplash.jpg",
        products: ["1", "3"],
        link: "/shop?cat=Recovery"
    }
]

export default function GoalsPage() {
    return (
        <div className="min-h-screen bg-ember-black text-white">
            <Navbar />

            <main className="container mx-auto px-4 pt-32 pb-16 md:pb-24">
                <h1 className="font-heading text-4xl md:text-5xl font-black uppercase italic mb-4 text-center">CHOOSE YOUR MISSION</h1>
                <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
                    Every athlete has a different target. Select yours to find the perfect fuel.
                </p>

                <div className="grid grid-cols-1 gap-8">
                    {GOALS.map((goal, idx) => (
                        <div key={goal.id} className={`flex flex-col md:flex-row gap-8 items-center bg-[#1a1a1a] border border-white/10 overflow-hidden group ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                            {/* Image Side */}
                            <div className="relative w-full md:w-1/2 h-64 md:h-96 overflow-hidden">
                                <Image
                                    src={goal.image}
                                    alt={goal.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                            </div>

                            {/* Content Side */}
                            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center items-start">
                                <h2 className="font-heading text-3xl md:text-4xl font-black uppercase italic mb-4 text-white">
                                    {goal.title}
                                </h2>
                                <p className="text-gray-400 mb-8 leading-relaxed">
                                    {goal.description}
                                </p>
                                <Link href={goal.link}>
                                    <Button size="lg" className="px-8">
                                        SHOP THE COLLECTION <ArrowRight className="ml-2 h-5 w-5" />
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            <Footer />
        </div>
    )
}
