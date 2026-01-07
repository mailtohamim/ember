"use client"

import { useRef, useState, useEffect } from "react"
import { ProductCard } from "./ProductCard"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface ProductCarouselProps {
    title: string
    products: any[] // Using any for simplicity as Product type isn't fully exported shared yet
    viewAllLink?: string
}

export function ProductCarousel({ title, products, viewAllLink = "/shop" }: ProductCarouselProps) {
    const scrollContainerRef = useRef<HTMLDivElement>(null)
    const [progress, setProgress] = useState(0)
    const [canScrollLeft, setCanScrollLeft] = useState(false)
    const [canScrollRight, setCanScrollRight] = useState(true)

    const checkScroll = () => {
        if (scrollContainerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current
            const maxScroll = scrollWidth - clientWidth
            const currentProgress = (scrollLeft / maxScroll) * 100

            setProgress(isNaN(currentProgress) ? 0 : currentProgress)
            setCanScrollLeft(scrollLeft > 0)
            setCanScrollRight(scrollLeft < maxScroll - 5) // buffer
        }
    }

    useEffect(() => {
        checkScroll()
        window.addEventListener("resize", checkScroll)
        return () => window.removeEventListener("resize", checkScroll)
    }, [products])

    const scroll = (direction: "left" | "right") => {
        if (scrollContainerRef.current) {
            const { clientWidth } = scrollContainerRef.current
            const scrollAmount = clientWidth * 0.8
            scrollContainerRef.current.scrollBy({
                left: direction === "left" ? -scrollAmount : scrollAmount,
                behavior: "smooth"
            })
        }
    }

    return (
        <section className="py-16 bg-transparent">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-8">
                    <h2 className="font-heading text-4xl font-black uppercase italic text-white">{title}</h2>
                    {viewAllLink && (
                        <a href={viewAllLink} className="text-ember-orange text-sm font-bold uppercase hover:underline">View All</a>
                    )}
                </div>

                {/* Carousel */}
                <div
                    ref={scrollContainerRef}
                    onScroll={checkScroll}
                    className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x snap-mandatory scroll-smooth"
                >
                    {products.map((product, idx) => (
                        <div key={`${product.id}-${idx}`} className="min-w-[280px] md:min-w-[320px] snap-start h-full">
                            <ProductCard {...product} />
                        </div>
                    ))}
                </div>

                {/* Controls: Progress Bar (Left) + Buttons (Right) */}
                <div className="flex items-center justify-between mt-6">
                    {/* Progress Bar */}
                    <div className="flex-1 max-w-md h-[1px] bg-white/20 relative">
                        <div
                            className="absolute top-0 left-0 h-full bg-ember-orange transition-all duration-300"
                            style={{ width: `${Math.max(10, progress)}%` }} // Minimum width so it's visible
                        />
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex gap-4 ml-8">
                        <button
                            onClick={() => scroll("left")}
                            disabled={!canScrollLeft}
                            className="h-12 w-12 rounded-full border border-white/20 flex items-center justify-center text-white transition-all hover:border-ember-orange hover:text-ember-orange disabled:opacity-30 disabled:border-white/10 disabled:cursor-not-allowed group"
                        >
                            <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={() => scroll("right")}
                            disabled={!canScrollRight}
                            className="h-12 w-12 rounded-full border border-white/20 flex items-center justify-center text-white transition-all hover:border-ember-orange hover:text-ember-orange disabled:opacity-30 disabled:border-white/10 disabled:cursor-not-allowed group"
                        >
                            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}
