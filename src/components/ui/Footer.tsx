import Link from "next/link"
import { Flame, Instagram, Youtube, Twitter } from "lucide-react"
import { Button } from "./Button"

export function Footer() {
    return (
        <footer className="bg-black border-t border-white/10 pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

                    {/* Col 1: Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2">
                            <img src="/assets/EMBER Logo.svg" alt="EMBER" className="h-8 w-auto" />
                        </Link>
                        <p className="text-gray-400 text-sm">Fueling athletes since 2024. Ignite your true potential with scientifically formulated supplements.</p>
                    </div>

                    {/* Col 2: Links */}
                    <div>
                        <h4 className="font-heading font-bold text-white mb-6 uppercase tracking-wider">Help & Support</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link href="#" className="hover:text-ember-orange transition-colors">Shipping Policy</Link></li>
                            <li><Link href="#" className="hover:text-ember-orange transition-colors">Returns & Refunds</Link></li>
                            <li><Link href="#" className="hover:text-ember-orange transition-colors">Contact Support</Link></li>
                            <li><Link href="#" className="hover:text-ember-orange transition-colors">Store Locator</Link></li>
                        </ul>
                    </div>

                    {/* Col 3: Socials */}
                    <div>
                        <h4 className="font-heading font-bold text-white mb-6 uppercase tracking-wider">Connect</h4>
                        <div className="flex gap-4">
                            <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-ember-orange transition-colors text-white hover:text-black">
                                <Instagram className="h-5 w-5" />
                            </a>
                            <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-ember-orange transition-colors text-white hover:text-black">
                                <Twitter className="h-5 w-5" /> {/* Use Twitter as TikTok proxy or just Twitter */}
                            </a>
                            <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-ember-orange transition-colors text-white hover:text-black">
                                <Youtube className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Col 4: Newsletter */}
                    <div>
                        <h4 className="font-heading font-bold text-white mb-6 uppercase tracking-wider">Join The Heat</h4>
                        <p className="text-gray-400 text-sm mb-4">Get 10% off your first order.</p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 bg-white/5 border border-white/10 px-4 py-2 text-sm text-white focus:outline-none focus:border-ember-orange transition-colors"
                            />
                            <Button size="sm">SUBSCRIBE</Button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                    <div className="flex flex-col md:items-start items-center gap-1">
                        <p>EMBER is manufactured by UB Nutraceuticals Ltd.</p>
                        <p>&copy; 2024 EMBER Nutrition. All rights reserved.</p>
                    </div>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <Link href="#">Privacy Policy</Link>
                        <Link href="#">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
