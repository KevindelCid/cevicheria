"use client"

import Image from "next/image"
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver"

const services = [
  {
    image: "/images/ceviche.webp",
    title: "Ceviche",
    description: "Pescado fresco marinado en limón con la mezcla perfecta de especias, cebolla morada y cilantro. Un clásico irresistible."
  },
  {
    image: "/images/hero-ceviche.jpg",
    title: "Agua Chile",
    description: "Mariscos frescos bañados en una explosión cítrica con chile serrano, pepino y aguacate. Picante y refrescante."
  },
  {
    image: "/images/tostada.webp",
    title: "Tostadas",
    description: "Crujientes tostadas coronadas con los mejores mariscos frescos, aguacate y nuestras salsas artesanales."
  }
]

export function Services() {
  const [sectionRef, isIntersecting] = useIntersectionObserver()

  return (
    <section id="servicios" className="py-24 bg-black text-white" ref={sectionRef}>
      <div className="container mx-auto px-4">
        <div className={`text-center mb-20 transition-all duration-1000 transform ${
          isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          <h2 className="text-5xl md:text-7xl font-serif font-black text-white mb-6 tracking-tight">
            Nuestras Especialidades
          </h2>
          <div className={`w-24 h-1 bg-white mx-auto mb-8 transition-all duration-800 delay-300 transform ${
            isIntersecting ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
          }`}></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
            Cada plato está preparado con ingredientes frescos del día y la sazón que nos caracteriza.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group text-center"
            >
              <div className={`relative w-full h-64 mb-8 overflow-hidden border border-gray-800 transition-all duration-1000 transform ${
                isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${isIntersecting ? index * 200 : 0}ms` }}
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              </div>
              <h3 className={`text-2xl font-serif font-bold text-white mb-4 transition-all duration-700 transform ${
                isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${isIntersecting ? index * 200 + 200 : 0}ms` }}
              >{service.title}</h3>
              <p className={`text-gray-400 leading-relaxed transition-all duration-700 transform ${
                isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${isIntersecting ? index * 200 + 300 : 0}ms` }}
              >{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
