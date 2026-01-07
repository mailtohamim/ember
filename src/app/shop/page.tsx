"use client"

import { useState } from "react"
import { Navbar } from "@/components/ui/Navbar"
import { Footer } from "@/components/ui/Footer"
import { ProductCard } from "@/components/ui/ProductCard"
import { Button } from "@/components/ui/Button"
import { PRODUCTS } from "@/lib/data"
import { Filter, ChevronDown } from "lucide-react"

const CATEGORIES = ["All", "Protein", "Pre-Workout", "Hydration", "Essentials"]

export default function ShopPage() {
    const [activeCategory, setActiveCategory] = useState("All")

    const filteredProducts = activeCategory === "All"
        ? PRODUCTS
        : PRODUCTS.filter(p => p.category === activeCategory)

    return (
        <div className="min-h-screen bg-ember-black text-white">
            <Navbar />

            <main className="container mx-auto px-4 py-8 md:py-16">
                <div className="flex flex-col md:flex-row justify-between items-baseline mb-8 border-b border-white/10 pb-6">
                    <h1 className="font-heading text-4xl font-black uppercase italic">SHOP ALL</h1>
                    <p className="text-gray-400 text-sm mt-2 md:mt-0">Showing {filteredProducts.length} results</p>
                </div>

                <div className="flex flex-col md:flex-row gap-8">
                    {/* Sidebar Filters */}
                    <aside className="w-full md:w-64 space-y-8">
                        <div>
                            <h3 className="font-bold text-lg mb-4 flex items-center justify-between">
                                Categories <Filter className="h-4 w-4 md:hidden" />
                            </h3>
                            <div className="flex flex-wrap md:flex-col gap-2">
                                {CATEGORIES.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveCategory(cat)}
                                        className={`text-left px-3 py-2 text-sm uppercase transition-colors rounded-sm ${activeCategory === cat
                                                ? "bg-ember-orange text-black font-bold"
                                                : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="hidden md:block">
                            <h3 className="font-bold text-lg mb-4">Price</h3>
                            {/* Mock Price Range */}
                            <div className="space-y-2 text-sm text-gray-400">
                                <label className="flex items-center gap-2"><input type="checkbox" className="accent-ember-orange" /> Under $30</label>
                                <label className="flex items-center gap-2"><input type="checkbox" className="accent-ember-orange" /> $30 - $50</label>
                                <label className="flex items-center gap-2"><input type="checkbox" className="accent-ember-orange" /> $50+</label>
                            </div>
                        </div>
                    </aside>

                    {/* Product Grid */}
                    <div className="flex-1">
                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredProducts.map((product) => (
                                    <ProductCard key={product.id} {...product} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 text-gray-500">
                                No products found in this category.
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
