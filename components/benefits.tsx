"use client"

import { Badge } from "@/components/ui/badge"
import { Sparkles, Clock, Heart, Star } from "lucide-react"
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver"

const benefits = [
  {
    icon: Sparkles,
    title: "Martes 2x1",
    description: "Todos los martes disfruta de nuestra promoción especial. ¡Llévate dos platos al precio de uno!"
  },
  {
    icon: Clock,
    title: "Siempre Fresco",
    description: "Trabajamos con productos del día para garantizar la máxima frescura en cada bocado."
  },
  {
    icon: Heart,
    title: "Recetas Únicas",
    description: "Combinaciones exclusivas que no encontrarás en ningún otro lugar. Sabores que sorprenden."
  },
  {
    icon: Star,
    title: "Calidad Premium",
    description: "Seleccionamos los mejores ingredientes para ofrecerte una experiencia gastronómica excepcional."
  }
]

export function Benefits() {
  const [sectionRef, isIntersecting] = useIntersectionObserver()

  return (
    <section className="py-24 bg-white text-black" ref={sectionRef}>
      <div className="container mx-auto px-4">
        <div className={`text-center mb-20 transition-all duration-1000 transform ${
          isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          <h2 className="text-5xl md:text-7xl font-serif font-black text-black mb-6 tracking-tight">
            Lo Que Nos Hace Diferentes
          </h2>
          <div className={`w-24 h-1 bg-black mx-auto mb-8 transition-all duration-800 delay-300 transform ${
            isIntersecting ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
          }`}></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light leading-relaxed">
            En El pulpo feliz nos apasiona ofrecer la mejor experiencia de mariscos frescos.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className="text-center group"
            >
              <div className={`w-16 h-16 bg-black rounded-full flex items-center justify-center mb-6 mx-auto group-hover:bg-gray-800 transition-all duration-500 transform ${
                isIntersecting ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
              }`}
              style={{ transitionDelay: `${isIntersecting ? index * 150 : 0}ms` }}
              >
                <benefit.icon className="h-8 w-8 text-white transition-transform duration-300 group-hover:scale-110" />
              </div>
              <h3 className={`text-xl font-serif font-bold text-black mb-3 transition-all duration-700 transform ${
                isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${isIntersecting ? index * 150 + 150 : 0}ms` }}
              >{benefit.title}</h3>
              <p className={`text-gray-600 leading-relaxed transition-all duration-700 transform ${
                isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${isIntersecting ? index * 150 + 250 : 0}ms` }}
              >{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
