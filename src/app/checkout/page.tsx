"use client"

import { Navbar } from "@/components/ui/Navbar"
import { Footer } from "@/components/ui/Footer"
import { Button } from "@/components/ui/Button"
import { ShieldCheck, Lock } from "lucide-react"
import { useCart } from "@/context/CartContext"

export default function CheckoutPage() {
    const { items, cartTotal } = useCart()
    const taxes = cartTotal * 0.07 // 7% tax
    const total = cartTotal + taxes

    return (
        <div className="min-h-screen bg-ember-black text-white">
            <Navbar />

            <main className="container mx-auto px-4 py-8 md:py-16">
                <h1 className="font-heading text-4xl font-black uppercase italic mb-8">SECURE CHECKOUT</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* Left: Forms */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Section 1: Contact */}
                        <div className="p-6 border border-white/10 bg-[#1a1a1a]">
                            <h2 className="font-bold uppercase text-lg mb-4 flex items-center gap-2">1. Contact Information <Lock className="h-4 w-4 text-gray-500" /></h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input type="email" placeholder="Email Address" className="bg-black border border-white/10 p-3 text-sm focus:border-ember-orange focus:outline-none w-full" />
                                <input type="tel" placeholder="Phone Number" className="bg-black border border-white/10 p-3 text-sm focus:border-ember-orange focus:outline-none w-full" />
                            </div>
                        </div>

                        {/* Section 2: Shipping */}
                        <div className="p-6 border border-white/10 bg-[#1a1a1a]">
                            <h2 className="font-bold uppercase text-lg mb-4">2. Shipping Address</h2>
                            <div className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input type="text" placeholder="First Name" className="bg-black border border-white/10 p-3 text-sm focus:border-ember-orange focus:outline-none w-full" />
                                    <input type="text" placeholder="Last Name" className="bg-black border border-white/10 p-3 text-sm focus:border-ember-orange focus:outline-none w-full" />
                                </div>
                                <input type="text" placeholder="Address" className="bg-black border border-white/10 p-3 text-sm focus:border-ember-orange focus:outline-none w-full" />
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <input type="text" placeholder="City" className="bg-black border border-white/10 p-3 text-sm focus:border-ember-orange focus:outline-none w-full" />
                                    <input type="text" placeholder="State/Province" className="bg-black border border-white/10 p-3 text-sm focus:border-ember-orange focus:outline-none w-full" />
                                    <input type="text" placeholder="Zip Code" className="bg-black border border-white/10 p-3 text-sm focus:border-ember-orange focus:outline-none w-full" />
                                </div>
                            </div>
                        </div>

                        {/* Section 3: Payment */}
                        <div className="p-6 border border-white/10 bg-[#1a1a1a]">
                            <h2 className="font-bold uppercase text-lg mb-4 flex items-center gap-2">3. Payment <ShieldCheck className="h-4 w-4 text-green-500" /></h2>
                            <div className="bg-black border border-white/10 p-4 text-center text-gray-400 text-sm">
                                Payment Gateway Integration Placeholder
                            </div>
                        </div>
                    </div>

                    {/* Right: Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-[#1a1a1a] border border-white/10 p-6 sticky top-24">
                            <h2 className="font-heading text-xl font-bold uppercase italic mb-6">Order Summary</h2>

                            {/* Cart Items */}
                            <div className="space-y-4 mb-6 border-b border-white/10 pb-6">
                                {items.length === 0 ? (
                                    <div className="text-gray-500 text-sm">Cart is empty</div>
                                ) : (
                                    items.map((item) => (
                                        <div key={item.id} className="flex justify-between items-center text-sm">
                                            <span>{item.name} (x{item.quantity})</span>
                                            <span>${(item.price * item.quantity).toFixed(2)}</span>
                                        </div>
                                    ))
                                )}
                            </div>

                            <div className="space-y-2 text-sm text-gray-400 mb-6">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Shipping</span>
                                    <span>$0.00</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Taxes (7%)</span>
                                    <span>${taxes.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="flex justify-between text-xl font-bold text-white mb-6 border-t border-white/10 pt-4">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>

                            <Button className="w-full h-14 text-lg">PLACE ORDER</Button>

                            <p className="text-center text-xs text-gray-500 mt-4">
                                By placing this order, you agree to our Terms of Service.
                            </p>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
