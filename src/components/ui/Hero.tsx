"use client"

import * as React from "react"
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion"
import Image from "next/image"
import { Button } from "./Button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { SpinningBadge } from "./SpinningBadge"

const HERO_SLIDES = [
    {
        id: 1,
        image: "/assets/victor-freitas-hOuJYX2K5DA-unsplash.jpg", // Intense Gym
        headline: "IGNITE YOUR TRUE POTENTIAL",
        subheadline: "Premium scientifically formulated supplements designed to fuel your ambition. From the first rep to the last.",
    },
    {
        id: 2,
        image: "/assets/anastase-maragos-HyvE5SiKMUs-unsplash.jpg", // Dynamic Motion
        headline: "UNLEASH THE FIRE WITHIN",
        subheadline: "Push past your limits with high-performance formulas. Speed, endurance, and power in every scoop.",
    },
    {
        id: 3,
        image: "/assets/john-arano-h4i9G-de7Po-unsplash.jpg", // Dedicated Focus
        headline: "REDEFINE YOUR LIMITS",
        subheadline: "Recovery is just as important as the work. Rebuild stronger with our clinical blends.",
    },
]

export function Hero() {
    const [currentSlide, setCurrentSlide] = React.useState(0)

    React.useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
        }, 6000)
        return () => clearInterval(timer)
    }, [])

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)

    const { scrollY } = useScroll()
    const y = useTransform(scrollY, [0, 1000], [0, 400]) // Move background slower

    return (
        <section className="relative h-screen min-h-[600px] w-full overflow-hidden bg-black text-white">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    style={{ y }} // Apply parallax y
                    className="absolute inset-0 h-[120%] w-full -top-[10%]" // Increased height to prevent clipping
                >
                    <Image
                        src={HERO_SLIDES[currentSlide].image}
                        alt="Hero Background"
                        fill
                        className="object-cover object-center"
                        priority
                    />
                    {/* Subtle gradient from top (for text visibility) and bottom (for transition) */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/60" />
                </motion.div>
            </AnimatePresence>

            <div className="container relative z-10 flex h-full flex-col justify-center pt-20 px-4 md:px-6">
                {/* Align to center (justify-center) for full screen impact */}
                <div className="max-w-4xl space-y-8">
                    <motion.h1
                        key={`h1-${currentSlide}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="font-heading text-6xl font-black uppercase tracking-tight sm:text-7xl md:text-9xl leading-[0.9]"
                    >
                        {HERO_SLIDES[currentSlide].headline}
                    </motion.h1>

                    <motion.p
                        key={`p-${currentSlide}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="text-lg text-gray-200 md:text-2xl font-body max-w-2xl font-medium"
                    >
                        {HERO_SLIDES[currentSlide].subheadline}
                    </motion.p>

                    <motion.div
                        key={`btn-${currentSlide}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.8 }}
                    >
                        <Button variant="fire" className="h-12 px-8 text-base font-black tracking-widest w-full sm:w-auto">
                            FUEL YOUR FIRE
                        </Button>
                    </motion.div>
                </div>
            </div>

            {/* Spinning Badge - Bottom Right - HIDDEN FOR NOW */}
            {/* <div className="absolute bottom-12 right-12 z-20 hidden md:block">
                <SpinningBadge />
            </div> */}
        </section>
    )
}
