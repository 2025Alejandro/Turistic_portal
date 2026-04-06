import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-mexico-secondary text-white py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <p className="font-bold text-2xl mb-4">MÉXICO EXPLORER</p>
            <p className="text-gray-300 text-sm">
              La guía interactiva definitiva para conocer lo mejor de México. Descubre destinos, compara opciones y planifica tu próxima aventura.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Explorar</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/explorar" className="hover:text-mexico-accent transition-colors">Todos los destinos</Link></li>
              <li><Link href="/mapa" className="hover:text-mexico-accent transition-colors">Mapa interactivo</Link></li>
              <li><Link href="/estadisticas" className="hover:text-mexico-accent transition-colors">Estadísticas</Link></li>
              <li><Link href="/buscar" className="hover:text-mexico-accent transition-colors">Buscar</Link></li>
              <li><Link href="/planificador" className="hover:text-mexico-accent transition-colors">Planificador</Link></li>
              <li><Link href="/comparar" className="hover:text-mexico-accent transition-colors">Comparar destinos</Link></li>
              <li><Link href="/acerca" className="hover:text-mexico-accent transition-colors">Acerca del proyecto</Link></li>
              <li><Link href="/recorridos" className="hover:text-mexico-accent transition-colors">Recorridos temáticos</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Categorías</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/categorias/playas" className="hover:text-mexico-accent transition-colors">Playas</Link></li>
              <li><Link href="/categorias/ciudades" className="hover:text-mexico-accent transition-colors">Ciudades</Link></li>
              <li><Link href="/categorias/arqueologia" className="hover:text-mexico-accent transition-colors">Arqueología</Link></li>
              <li><Link href="/categorias/naturaleza" className="hover:text-mexico-accent transition-colors">Naturaleza</Link></li>
              <li><Link href="/categorias/pueblos-magicos" className="hover:text-mexico-accent transition-colors">Pueblos Mágicos</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 mt-8 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} México Explorer. Diseñado para Turismo.
        </div>
      </div>
    </footer>
  );
}
