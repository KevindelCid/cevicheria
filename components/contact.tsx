"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle, Mail } from "lucide-react"
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver"

export function Contact() {
  const [sectionRef, isIntersecting] = useIntersectionObserver()

  return (
    <section id="contacto" className="py-24 bg-black text-white" ref={sectionRef}>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className={`text-5xl md:text-7xl font-serif font-black text-white mb-6 tracking-tight transition-all duration-1000 transform ${
            isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}>
            ¿Listo Para Probar?
          </h2>
          <div className={`w-24 h-1 bg-white mx-auto mb-8 transition-all duration-800 delay-300 transform ${
            isIntersecting ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
          }`}></div>
          <p className={`text-xl text-gray-300 mb-12 font-light leading-relaxed transition-all duration-700 transform ${
            isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            Contáctanos y descubre los sabores únicos que El pulpo feliz tiene para ti. ¡Te esperamos!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              asChild 
              size="lg" 
              className={`bg-white text-black hover:bg-gray-100 text-lg px-12 py-4 font-medium transition-all duration-500 hover:scale-105 transform ${
                isIntersecting ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
              }`}
              style={{ transitionDelay: `${isIntersecting ? 200 : 0}ms` }}
            >
              <a 
                href="https://wa.me/50241124830" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3"
              >
                <MessageCircle className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
                WhatsApp
              </a>
            </Button>
            
            <Button 
              asChild 
              size="lg" 
              variant="outline"
              className={`border-white text-black hover:bg-white hover:text-black text-lg px-12 py-4 font-medium transition-all duration-500 hover:scale-105 transform ${
                isIntersecting ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
              }`}
              style={{ transitionDelay: `${isIntersecting ? 400 : 0}ms` }}
            >
              <a 
                href="mailto:ckontacto@empresa.com"
                className="flex items-center gap-3"
              >
                <Mail className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
                Correo Electrónico
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
