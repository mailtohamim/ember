"use client"

import Link from "next/link"
import Image from "next/image"
import { Navbar } from "@/components/ui/Navbar"
import { Footer } from "@/components/ui/Footer"
import { Button } from "@/components/ui/Button"
import { useCart } from "@/context/CartContext"
import { Trash2, Plus, Minus, ArrowRight } from "lucide-react"

export default function CartPage() {
    const { items, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart()

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-ember-black text-white flex flex-col">
                <Navbar />
                <main className="flex-1 flex flex-col items-center justify-center p-4">
                    <h1 className="font-heading text-4xl font-black uppercase italic mb-4">YOUR CART IS EMPTY</h1>
                    <p className="text-gray-400 mb-8">Fuel up before you burn out.</p>
                    <Link href="/shop">
                        <Button size="lg">GO TO SHOP</Button>
                    </Link>
                </main>
                <Footer />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-ember-black text-white flex flex-col">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 pt-32 pb-16 md:pb-24">
                <h1 className="font-heading text-4xl font-black uppercase italic mb-8 border-b border-white/10 pb-4">YOUR CART</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Cart Items List */}
                    <div className="lg:col-span-2 space-y-6">
                        {items.map((item) => (
                            <div key={item.id} className="flex gap-4 md:gap-6 p-4 border border-white/10 bg-[#1a1a1a] items-center">
                                {/* Image */}
                                <div className="relative h-24 w-24 bg-black/50 shrink-0">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className="object-contain p-2"
                                    />
                                </div>

                                {/* Details */}
                                <div className="flex-1">
                                    <h3 className="font-heading text-xl font-bold uppercase italic">{item.name}</h3>
                                    {item.flavor && <p className="text-sm text-ember-orange mb-2">{item.flavor}</p>}
                                    <div className="text-lg font-bold">${item.price.toFixed(2)}</div>
                                </div>

                                {/* Quantity Controls */}
                                <div className="flex flex-col items-end gap-4">
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-gray-500 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 className="h-5 w-5" />
                                    </button>

                                    <div className="flex items-center border border-white/20">
                                        <button
                                            onClick={() => updateQuantity(item.id, -1)}
                                            className="p-2 hover:bg-white/10"
                                        >
                                            <Minus className="h-4 w-4" />
                                        </button>
                                        <span className="w-8 text-center font-bold">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, 1)}
                                            className="p-2 hover:bg-white/10"
                                        >
                                            <Plus className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-[#1a1a1a] border border-white/10 p-6 sticky top-24">
                            <h2 className="font-heading text-xl font-bold uppercase italic mb-6">Order Summary</h2>

                            <div className="space-y-4 text-sm text-gray-300 mb-6 border-b border-white/10 pb-6">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Shipping</span>
                                    <span className="text-green-500">Calculated at checkout</span>
                                </div>
                            </div>

                            <div className="flex justify-between text-xl font-bold text-white mb-6">
                                <span>Total</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>

                            <Link href="/checkout" className="block">
                                <Button className="w-full h-14 text-lg flex items-center justify-center gap-2">
                                    CHECKOUT <ArrowRight className="h-5 w-5" />
                                </Button>
                            </Link>

                            <button
                                onClick={clearCart}
                                className="w-full text-center text-xs text-gray-500 mt-4 hover:text-white underline"
                            >
                                Clear Cart
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
