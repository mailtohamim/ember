"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

export interface CartItem {
    id: string
    name: string
    price: number
    image: string
    flavor?: string
    quantity: number
}

interface CartContextType {
    items: CartItem[]
    addToCart: (product: any, quantity?: number) => void
    removeFromCart: (id: string) => void
    updateQuantity: (id: string, delta: number) => void
    clearCart: () => void
    cartTotal: number
    cartCount: number
    isCartOpen: boolean
    setIsCartOpen: (isOpen: boolean) => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([])
    const [isCartOpen, setIsCartOpen] = useState(false)
    const [isMounted, setIsMounted] = useState(false)

    // Load from local storage on mount
    useEffect(() => {
        setIsMounted(true)
        const savedCart = localStorage.getItem("ember-cart")
        if (savedCart) {
            try {
                setItems(JSON.parse(savedCart))
            } catch (e) {
                console.error("Failed to parse cart", e)
            }
        }
    }, [])

    // Save to local storage on change
    useEffect(() => {
        if (isMounted) {
            localStorage.setItem("ember-cart", JSON.stringify(items))
        }
    }, [items, isMounted])

    const addToCart = (product: any, quantity = 1) => {
        setItems((prev) => {
            const existing = prev.find((item) => item.id === product.id)
            // Parse price string to number ("$59.99" -> 59.99)
            const priceNum = typeof product.price === 'string'
                ? parseFloat(product.price.replace('$', ''))
                : product.price

            if (existing) {
                return prev.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                )
            }
            return [...prev, {
                id: product.id,
                name: product.name,
                price: priceNum,
                image: product.image,
                flavor: product.flavor,
                quantity
            }]
        })
        setIsCartOpen(true) // Open cart/drawer feedback
    }

    const removeFromCart = (id: string) => {
        setItems((prev) => prev.filter((item) => item.id !== id))
    }

    const updateQuantity = (id: string, delta: number) => {
        setItems((prev) => prev.map((item) => {
            if (item.id === id) {
                const newQty = Math.max(1, item.quantity + delta)
                return { ...item, quantity: newQty }
            }
            return item
        }))
    }

    const clearCart = () => setItems([])

    const cartTotal = items.reduce((total, item) => total + (item.price * item.quantity), 0)
    const cartCount = items.reduce((count, item) => count + item.quantity, 0)

    return (
        <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount, isCartOpen, setIsCartOpen }}>
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const context = useContext(CartContext)
    if (context === undefined) {
        throw new Error("useCart must be used within a CartProvider")
    }
    return context
}
