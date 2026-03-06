import { FaInstagram, FaWhatsapp, FaPhone, FaMapMarkerAlt, FaTiktok } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.jpg" alt={siteConfig.shortName} className="h-10 w-auto object-contain" />
            </div>
            <p className="text-sky-200/50 text-sm leading-relaxed">
              Clínica dental con 2 sucursales en Panamá. Tu sonrisa para toda la vida.
            </p>
            <div className="flex gap-3 mt-4">
              <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-navy-800 hover:bg-navy-700 flex items-center justify-center transition-colors" aria-label="Instagram">
                <FaInstagram className="text-lg" />
              </a>
              <a href={siteConfig.tiktokUrl} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-navy-800 hover:bg-navy-700 flex items-center justify-center transition-colors" aria-label="TikTok">
                <FaTiktok className="text-lg" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sky-400 mb-4">Servicios</h4>
            <ul className="space-y-2 text-sm text-sky-200/50">
              <li>Ortodoncia</li>
              <li>Implantes Dentales</li>
              <li>Estética Dental</li>
              <li>Odontopediatría</li>
              <li>Cirugía Maxilofacial</li>
            </ul>
          </div>

          {siteConfig.locations.map((loc) => (
            <div key={loc.id}>
              <h4 className="font-semibold text-sky-400 mb-4">{loc.name}</h4>
              <ul className="space-y-2 text-sm text-sky-200/50">
                <li className="flex items-start gap-2">
                  <FaMapMarkerAlt className="text-sky-500/60 flex-shrink-0 mt-0.5" />
                  <span>{loc.address}</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaPhone className="text-sky-500/60 flex-shrink-0" />
                  {loc.phone}
                </li>
                <li className="flex items-center gap-2">
                  <FaWhatsapp className="text-sky-500/60 flex-shrink-0" />
                  {loc.whatsapp}
                </li>
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-navy-800 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-sky-300/40">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. Todos los derechos reservados.</p>
          <p>
            Desarrollado por{' '}
            <a href="https://axiomsais.org" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:text-sky-300 transition-colors">
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
