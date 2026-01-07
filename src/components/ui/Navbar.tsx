import Link from "next/link"
import { ShoppingCart, Search, User, Menu, X } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { useCart } from "@/context/CartContext"

export function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const { cartCount } = useCart()

    const NAV_LINKS = [
        { label: "SHOP", href: "/shop" },
        { label: "GOALS", href: "/goals" },
        { label: "SCIENCE", href: "/science" },
        { label: "ABOUT US", href: "/about-us" },
    ]

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-ember-black/80 backdrop-blur-md">
            <div className="container mx-auto flex h-20 items-center justify-between px-4 relative">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <div className="relative h-28 w-28 -my-6 z-50">
                        <Image
                            src="/assets/EMBER Logo.svg"
                            alt="EMBER"
                            fill
                            className="object-contain drop-shadow-2xl"
                        />
                    </div>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden items-center gap-8 md:flex">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="text-sm font-bold tracking-wide text-white transition-colors hover:text-ember-orange"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Icons */}
                <div className="flex items-center gap-4">
                    <button className="text-white hover:text-ember-orange transition-colors">
                        <Search className="h-5 w-5" />
                    </button>
                    <button className="text-white hover:text-ember-orange transition-colors hidden sm:block">
                        <User className="h-5 w-5" />
                    </button>
                    <Link href="/cart" className="group relative text-white hover:text-ember-orange transition-colors">
                        <ShoppingCart className="h-5 w-5" />
                        {cartCount > 0 && (
                            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-ember-orange text-[10px] font-bold text-white group-hover:bg-white group-hover:text-ember-orange transition-colors">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                    <button
                        className="md:hidden text-white"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="absolute top-20 left-0 w-full bg-ember-black border-b border-white/10 p-4 md:hidden flex flex-col gap-4">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="text-lg font-bold text-white hover:text-ember-orange"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            )}
        </nav>
    )
}
