import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-plant-900 to-plant-950 text-white">
      {/* CTA Strip */}
      <div className="bg-gradient-to-r from-plant-600 to-plant-700 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold">Termin online buchen</h3>
            <p className="text-plant-100 text-sm mt-1">
              Um unnötige Wartezeiten zu verhindern führen wir eine Bestellpraxis.
            </p>
          </div>
          <a
            href="https://www.doctolib.de"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-white text-plant-700 rounded-full font-bold shadow-lg hover:bg-plant-50 transition-all duration-300 transform hover:scale-105"
          >
            Doctolib öffnen →
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Col 1 */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-plant-400 to-plant-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <span className="text-lg font-bold">Hausärzte Karlstrasse</span>
            </div>
            <p className="text-plant-200 text-sm leading-relaxed">
              Moderne Gemeinschaftspraxis von hausärztlich tätigen Internisten in
              Darmstadt. Empathie, Respekt und Professionalität.
            </p>
          </div>

          {/* Col 2 – Sprechzeiten */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-plant-300 mb-6">
              Sprechzeiten
            </h4>
            <ul className="space-y-3 text-sm text-plant-100">
              <li className="flex justify-between"><span>Montag</span><span>08:00 – 16:00</span></li>
              <li className="flex justify-between"><span>Dienstag</span><span>08:00 – 16:00</span></li>
              <li className="flex justify-between"><span>Mittwoch</span><span>08:00 – 13:00</span></li>
              <li className="flex justify-between"><span>Donnerstag</span><span>08:00 – 16:00</span></li>
              <li className="flex justify-between"><span>Freitag</span><span>08:00 – 13:00</span></li>
            </ul>
          </div>

          {/* Col 3 – Kontakt */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-plant-300 mb-6">
              Kontakt
            </h4>
            <ul className="space-y-3 text-sm text-plant-100">
              <li className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 text-plant-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                Karlstrasse 45, 64283 Darmstadt
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-plant-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                06151 41199
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-plant-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                praxis@hausaerzte-karlstrasse.de
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-plant-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                Fax: 06151 41069
              </li>
            </ul>
          </div>

          {/* Col 4 – Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-plant-300 mb-6">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/leistungen", label: "Leistungen" },
                { href: "/team", label: "Team" },
                { href: "/kontakt", label: "Kontakt" },
                { href: "/impressum", label: "Impressum" },
                { href: "/datenschutz", label: "Datenschutz" },
                { href: "/login", label: "Login" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-plant-200 hover:text-white transition-colors duration-200"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-plant-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-plant-400">
          <p>© {new Date().getFullYear()} Hausärzte Karlstrasse – Dr. Vladko Horcicka, Ph.D. & André Kanivé</p>
          <div className="flex gap-4">
            <Link href="/impressum" className="hover:text-white transition-colors">Impressum</Link>
            <Link href="/datenschutz" className="hover:text-white transition-colors">Datenschutz</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
