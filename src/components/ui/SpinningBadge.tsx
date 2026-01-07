"use client"

import { motion } from "framer-motion"

export function SpinningBadge() {
    return (
        <div className="relative flex items-center justify-center w-32 h-32">
            {/* Rotating Text Circle */}
            <motion.div
                className="absolute inset-0 w-full h-full"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
            >
                <svg viewBox="0 0 100 100" width="100%" height="100%" className="overflow-visible">
                    <path
                        id="circlePath"
                        d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                        fill="none"
                    />
                    <text className="fill-white text-[10px] font-bold uppercase tracking-[2px]">
                        <textPath href="#circlePath" startOffset="0%">
                            • 100% PURE FORMULA • LAB TESTED QUALITY
                        </textPath>
                    </text>
                </svg>
            </motion.div>

            {/* Glassmorphic Center */}
            <div className="absolute inset-0 w-full h-full rounded-full bg-white/5 backdrop-blur-md border border-white/20 shadow-lg" />

            {/* Inner Content */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-black text-ember-orange">100%</span>
                <span className="text-[10px] font-bold uppercase text-white tracking-widest">POTENCY</span>
            </div>
        </div>
    )
}
