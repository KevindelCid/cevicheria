import Image from "next/image"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/ceviche.webp"
          alt="Ceviche fresco de El pulpo feliz"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/60" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-card mb-6 text-balance">
          Los reyes de los pulpos <br className="hidden md:block" />
          <span className="text-accent">Sabores que NO OLVIDARÁS</span>
        </h1>
        <p className="text-lg md:text-xl text-card/90 max-w-2xl mx-auto mb-8 text-pretty">
          Cevichería que va más allá con sabores únicos. Cada plato es una experiencia fresca y auténtica del océano.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            asChild 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8"
          >
            <a 
              href="https://wa.me/50241124830" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp
            </a>
          </Button>
          <Button 
            asChild 
            size="lg" 
            variant="outline"
            className="bg-card/10 border-card text-card hover:bg-card/20 hover:text-card text-lg px-8"
          >
            <a href="#servicios">
              Ver Menú
            </a>
          </Button>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-card/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-card/50 rounded-full" />
        </div>
      </div>
    </section>
  )
}
