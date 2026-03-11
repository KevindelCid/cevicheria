"use client"

import Link from "next/link"
import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 animate-fade-in">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 animate-slide-in-left">
          <span className="text-2xl font-serif font-bold text-black">El pulpo feliz</span>
        </Link>
        
        <Button asChild className="bg-black text-white hover:bg-gray-800 transition-all duration-300 hover:scale-105 transform animate-scale-in">
          <a 
            href="https://wa.me/50241124830" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2"
          >
            <MessageCircle className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
            <span className="hidden sm:inline">Contactános</span>
          </a>
        </Button>
      </div>
    </header>
  )
}
