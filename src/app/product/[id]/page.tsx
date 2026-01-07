"use client"

import { useState } from "react"
import Image from "next/image"
import { Navbar } from "@/components/ui/Navbar"
import { Footer } from "@/components/ui/Footer"
import { Button } from "@/components/ui/Button"
import { PRODUCTS } from "@/lib/data"
import { Star, Truck, ShieldCheck, Zap, ChevronDown } from "lucide-react"
import { useCart } from "@/context/CartContext"

export default function ProductPage({ params }: { params: { id: string } }) {
    const product = PRODUCTS.find((p) => p.id === params.id) || PRODUCTS[0]
    const { addToCart } = useCart()

    // Data adaptation
    // variations in data.ts is string[] (flavors) or undefined
    const flavors = Array.isArray(product.variations) ? product.variations : [product.flavor]
    const sizes = ["30 Servings", "60 Servings"] // Default sizes

    const [selectedFlavor, setSelectedFlavor] = useState(flavors[0])
    const [selectedSize, setSelectedSize] = useState(sizes[0])

    if (!product) {
        return (
            <div className="min-h-screen bg-ember-black text-white flex flex-col">
                <Navbar />
                <div className="flex-1 flex items-center justify-center">
                    <h1 className="text-2xl">Product Not Found</h1>
                </div>
                <Footer />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-ember-black text-white">
            <Navbar />

            <main className="container mx-auto px-4 py-8 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
                    {/* Left: Image Gallery */}
                    <div className="space-y-4">
                        <div className="relative aspect-square w-full bg-[#1a1a1a] border border-white/5 overflow-hidden rounded-none p-8 flex items-center justify-center group">
                            <Image
                                src={product.image}
                                alt={product.name}
                                width={600}
                                height={600}
                                className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-500"
                                priority
                            />
                        </div>
                        {/* Thumbnails */}
                        <div className="grid grid-cols-4 gap-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className={`aspect-square bg-[#1a1a1a] border ${i === 1 ? 'border-ember-orange' : 'border-white/5'} flex items-center justify-center p-2 cursor-pointer hover:border-white/20`}>
                                    <div className="w-full h-full bg-white/5 rounded-none" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Product Info */}
                    <div className="flex flex-col">
                        <div className="mb-2">
                            <span className="text-ember-orange text-sm font-bold uppercase tracking-wider">{product.category}</span>
                        </div>
                        <h1 className="font-heading text-4xl md:text-5xl font-black uppercase italic mb-4">{product.name}</h1>

                        <div className="flex items-center gap-4 mb-6">
                            <div className="flex text-ember-orange">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? "fill-current" : "text-gray-600"}`} />
                                ))}
                            </div>
                            <span className="text-gray-400 text-sm">{product.reviews} Reviews</span>
                        </div>

                        <div className="text-3xl font-bold mb-6">{product.price}</div>

                        <p className="text-gray-300 mb-8 leading-relaxed">
                            {product.description}
                        </p>

                        {/* Enhanced Detail Tabs */}
                        <div className="mb-8 border-y border-white/10 py-6 space-y-4">
                            <details className="group" open>
                                <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none">
                                    <span className="uppercase">Description</span>
                                    <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" />
                                </summary>
                                <p className="mt-4 text-gray-400 leading-relaxed text-sm">
                                    {product.description_long || product.description}
                                </p>
                            </details>

                            {product.ingredients && (
                                <details className="group">
                                    <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none">
                                        <span className="uppercase">Ingredients</span>
                                        <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" />
                                    </summary>
                                    <ul className="mt-4 list-disc pl-5 text-gray-400 text-sm space-y-1">
                                        {product.ingredients.map((ing: string, i: number) => (
                                            <li key={i}>{ing}</li>
                                        ))}
                                    </ul>
                                </details>
                            )}

                            {product.dosage && (
                                <details className="group">
                                    <summary className="flex cursor-pointer items-center justify-between font-bold text-white list-none">
                                        <span className="uppercase">Suggested Use</span>
                                        <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" />
                                    </summary>
                                    <p className="mt-4 text-gray-400 leading-relaxed text-sm">
                                        {product.dosage}
                                    </p>
                                </details>
                            )}
                        </div>

                        {/* Selectors */}
                        <div className="space-y-6 mb-8">
                            <div>
                                <label className="block text-sm font-bold uppercase text-gray-400 mb-2">Flavor</label>
                                <div className="flex flex-wrap gap-2">
                                    {flavors.map((f: string) => (
                                        <button
                                            key={f}
                                            onClick={() => setSelectedFlavor(f)}
                                            className={`px-4 py-2 border text-sm font-bold uppercase transition-all ${f === selectedFlavor ? 'border-ember-orange bg-ember-orange/10 text-ember-orange' : 'border-white/20 text-gray-400 hover:border-white'}`}
                                        >
                                            {f}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold uppercase text-gray-400 mb-2">Size</label>
                                <div className="flex gap-2">
                                    {sizes.map((s) => (
                                        <button
                                            key={s}
                                            onClick={() => setSelectedSize(s)}
                                            className={`px-4 py-2 border text-sm font-bold uppercase transition-all ${s === selectedSize ? 'border-ember-orange bg-ember-orange/10 text-ember-orange' : 'border-white/20 text-gray-400 hover:border-white'}`}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4 mb-8">
                            <input type="number" min="1" defaultValue="1" className="w-20 bg-black border border-white/20 text-center font-bold text-lg focus:border-ember-orange focus:outline-none text-white" />
                            <Button
                                size="lg"
                                className="flex-1 text-base"
                                onClick={() => addToCart({
                                    ...product,
                                    flavor: selectedFlavor,
                                })}
                            >
                                ADD TO CART
                            </Button>
                        </div>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-3 gap-4 font-heading">
                            <div className="flex flex-col items-center text-center gap-2 p-4 border border-white/5 bg-white/5">
                                <Truck className="h-6 w-6 text-ember-orange" />
                                <span className="text-xs text-white font-bold uppercase">Free Shipping</span>
                            </div>
                            <div className="flex flex-col items-center text-center gap-2 p-4 border border-white/5 bg-white/5">
                                <ShieldCheck className="h-6 w-6 text-ember-orange" />
                                <span className="text-xs text-white font-bold uppercase">Lab Tested</span>
                            </div>
                            <div className="flex flex-col items-center text-center gap-2 p-4 border border-white/5 bg-white/5">
                                <Zap className="h-6 w-6 text-ember-orange" />
                                <span className="text-xs text-white font-bold uppercase">Fast Acting</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Reviews Section Placeholder */}
                <section className="mt-20 border-t border-white/10 pt-10">
                    <h2 className="font-heading text-2xl font-black uppercase italic mb-8">Ratings & Reviews</h2>
                    <div className="bg-[#1a1a1a] p-8 text-center border border-white/5">
                        <p className="text-gray-400">Reviews widget loaded here...</p>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
