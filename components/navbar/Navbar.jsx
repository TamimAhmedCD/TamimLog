"use client"
import { Button } from "../ui/button"
import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import MobileMenu from "./MobileMenu"
import { navItem } from "./navItem"
import Image from "next/image"

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const pathname = usePathname()

    const containerRef = useRef(null)
    const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 })

    useEffect(() => {
        setMobileMenuOpen(false)
    }, [pathname])

    useEffect(() => {
        const activeLink = containerRef.current?.querySelector(`[data-active="true"]`)
        if (activeLink) {
            setIndicatorStyle({
                left: activeLink.offsetLeft,
                width: activeLink.offsetWidth,
            })
        }
    }, [pathname])

    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = "unset"
        }

        return () => {
            document.body.style.overflow = "unset"
        }
    }, [mobileMenuOpen])

    return (
        <>
            <nav className="fixed top-0 w-full bg-[#1A1A1A]/95 backdrop-blur-md border-b border-gray-800 z-50">
                <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        {/* Logo */}
                        <div className="flex items-center space-x-2">
                            <Image src={"/logo.svg"} width={25} height={25} alt="TamimLog Logo" />
                            <span className="text-xl font-bold  text-white">TamimLog</span>
                        </div>

                        {/* Desktop Nav */}
                        <div ref={containerRef} className="relative hidden md:flex items-center space-x-4">
                            {/* Sliding background indicator */}
                            <span
                                className="absolute top-0 bottom-0 rounded-sm bg-background border transition-all duration-300 pointer-events-none"
                                style={{
                                    left: indicatorStyle.left,
                                    width: indicatorStyle.width,
                                    zIndex: 0,
                                }}
                            />

                            {navItem.map((item) => {
                                const isActive = pathname === item.url
                                return (
                                    <Link
                                        key={item.title}
                                        href={item.url}
                                        data-active={isActive ? "true" : "false"}
                                        className={`relative z-10 px-4 py-1 rounded-sm transition-colors duration-200 ${isActive ? "text-white" : "text-[#98989A] hover:text-white"
                                            }`}
                                    >
                                        {item.title}
                                    </Link>
                                )
                            })}
                        </div>

                        {/* Right Side */}
                        <div className="flex items-center space-x-4">
                            <div className="hidden md:block">
                                <Button className="bg-[#FFD11A] text-[#1A1A1A] hover:bg-yellow-300">Subscribe</Button>
                            </div>
                            <MobileMenu mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
                        </div>
                    </div>
                </div>
            </nav>

            <div className="h-16" />
        </>
    )
}
