import Link from "next/link"

export function Footer() {
  return (
    <footer className="py-8 bg-foreground border-t border-card/10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-card">El pulpo feliz</span>
          </Link>
          
          <p className="text-card/60 text-sm text-center">
            © {new Date().getFullYear()} El pulpo feliz Cevichería. Todos los derechos reservados.
          </p>
          
          <nav className="flex items-center gap-6">
            <a 
              href="https://wa.me/50241124830" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-card/60 hover:text-card transition-colors text-sm"
            >
              WhatsApp
            </a>
            <a 
              href="mailto:ckontacto@empresa.com"
              className="text-card/60 hover:text-card transition-colors text-sm"
            >
              Correo
            </a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
