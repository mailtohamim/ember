import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

// Note: Radix Slot is used for polymorphism (asChild), but if not installed, we can fall back to standard button.
// I didn't install @radix-ui/react-slot. I'll implement a simpler version or just install it?
// The prompt didn't ask for Radix. I will build a standard flexible button.

const buttonVariants = cva(
    "inline-flex items-center justify-center whitespace-nowrap text-sm font-bold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
    {
        variants: {
            variant: {
                default:
                    "bg-ember-orange text-white hover:bg-gradient-to-r hover:from-ember-orange hover:to-ember-red-dark transition-all duration-300 border-none shadow-none",
                destructive:
                    "bg-red-500 text-white shadow-sm hover:bg-red-600",
                outline:
                    "border-2 border-white/20 bg-transparent text-white hover:bg-white/10 hover:border-white",
                secondary:
                    "bg-ember-light text-ember-dark hover:bg-white",
                ghost: "hover:bg-white/10 text-white",
                link: "text-primary underline-offset-4 hover:underline",
                fire: "border-2 border-ember-orange text-ember-orange bg-transparent hover:bg-ember-orange hover:text-white transition-all duration-300",
            },
            size: {
                default: "h-12 px-8 py-2",
                sm: "h-9 rounded-md px-3 text-xs",
                lg: "h-14 px-10 text-base",
                icon: "h-9 w-9",
            },
            shape: {
                default: "rounded-none", // Sharp corners as requested
                rounded: "rounded-md",
            }
        },
        defaultVariants: {
            variant: "default",
            size: "default",
            shape: "default",
        },
    }
)

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, shape, ...props }, ref) => {
        return (
            <button
                className={cn(buttonVariants({ variant, size, shape, className }))}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button, buttonVariants }
