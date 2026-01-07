import Image from "next/image"
import Link from "next/link"
import { Star, ShoppingCart } from "lucide-react"
import { Button } from "./Button"
import { cn } from "@/lib/utils"
import { useCart } from "@/context/CartContext"

interface ProductCardProps {
    id: string
    name: string
    category: string
    flavor: string
    rating: number
    reviews: number
    price: string
    image: string
}

export function ProductCard({ id, name, category, flavor, rating, reviews, price, image }: ProductCardProps) {
    const { addToCart } = useCart()

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault() // Prevent navigation
        e.stopPropagation()
        addToCart({ id, name, price, image, flavor })
    }

    return (
        <Link href={`/product/${id}`} className="block h-full perspective-1000 group">
            <div className="relative flex flex-col border border-white/10 bg-ember-dark transition-all duration-500 ease-out hover:rotate-x-2 hover:rotate-y-2 hover:shadow-2xl hover:shadow-ember-orange/20 hover:-translate-y-2 h-full transform-style-3d">
                <div className="relative aspect-square w-full overflow-hidden bg-[#1a1a1a] p-6">
                    <Image
                        src={image}
                        alt={name}
                        fill
                        className="object-contain" // Removed scale on hover, added static contain
                    />
                    {/* Overlay gradient only on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>

                <div className="flex flex-1 flex-col p-4">
                    <div className="mb-1 text-xs font-bold uppercase text-ember-orange tracking-wider">
                        {flavor}
                    </div>
                    <h3 className="mb-2 font-heading text-xl font-black italic uppercase leading-tight text-white line-clamp-2">
                        {name}
                    </h3>

                    <div className="mt-auto flex items-center justify-between gap-4">
                        <span className="text-xl font-bold text-white">{price}</span>
                        <Button
                            size="sm"
                            className="w-full max-w-[140px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            onClick={handleAddToCart}
                        >
                            ADD TO CART
                        </Button>
                        <Button
                            size="sm"
                            className="w-full max-w-[140px] md:hidden"
                            onClick={handleAddToCart}
                        >
                            ADD
                        </Button>
                    </div>
                </div>
            </div>
        </Link>
    )
}
