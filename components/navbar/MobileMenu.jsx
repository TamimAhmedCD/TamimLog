"use client"
import { Menu, X } from 'lucide-react'
import Link from "next/link"
import { usePathname } from "next/navigation"
import { navItem } from "./navItem"
import { Button } from '../ui/button'

export default function MobileMenu({ mobileMenuOpen, setMobileMenuOpen }) {
    const pathname = usePathname()

    return (
        <>
            {/* Mobile menu button */}
            <Button
                variant="ghost"
                size="sm"
                className="md:hidden text-white hover:bg-gray-800"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle mobile menu"
            >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>

            {/* Mobile menu overlay */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-50 md:hidden">
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
                        onClick={() => setMobileMenuOpen(false)}
                    />

                    {/* Menu panel */}
                    <div className="fixed top-16 left-0 right-0 bg-[#1A1A1A]/98 backdrop-blur-md border-b border-gray-800 shadow-lg">
                        <div className="px-4 py-6 space-y-4">
                            {/* Navigation links */}
                            <div className="space-y-3">
                                {navItem.map((item) => {
                                    const isActive = pathname === item.url
                                    return (
                                        <Link
                                            key={item.title}
                                            href={item.url}
                                            className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${isActive
                                                ? "bg-background text-white border"
                                                : "text-[#98989A] hover:text-white hover:bg-[#262626]"
                                                }`}
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            {item.title}
                                        </Link>
                                    )
                                })}
                            </div>

                            {/* Mobile subscribe button */}
                            <div className="pt-4 border-t border-gray-800">
                                <Button className="w-full bg-[#FFD11A] text-[#1A1A1A] hover:bg-yellow-300 font-medium">
                                    Subscribe
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
