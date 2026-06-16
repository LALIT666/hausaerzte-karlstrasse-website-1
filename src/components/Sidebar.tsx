export default function Sidebar() {
  return (
    <aside className="space-y-6">
      {/* Termin buchen */}
      <div className="bg-gradient-to-br from-plant-500 to-plant-700 rounded-2xl p-6 text-white shadow-xl shadow-plant-200/50">
        <h3 className="text-lg font-bold mb-2">Termin online buchen</h3>
        <p className="text-plant-100 text-sm mb-4">
          Über Doctolib können Sie bequem online einen Termin vereinbaren.
        </p>
        <a
          href="https://www.doctolib.de"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block w-full text-center px-6 py-3 bg-white text-plant-700 rounded-xl font-bold hover:bg-plant-50 transition-all duration-300 shadow-lg"
        >
          Doctolib →
        </a>
      </div>

      {/* Sprechzeiten */}
      <div className="bg-white rounded-2xl border border-plant-100 p-6 shadow-lg">
        <h3 className="text-lg font-bold text-plant-800 mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-plant-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          Sprechzeiten
        </h3>
        <ul className="space-y-2 text-sm text-gray-600">
          <li className="flex justify-between"><span>Montag</span><span className="font-medium">08:00 – 16:00</span></li>
          <li className="flex justify-between"><span>Dienstag</span><span className="font-medium">08:00 – 16:00</span></li>
          <li className="flex justify-between"><span>Mittwoch</span><span className="font-medium">08:00 – 13:00</span></li>
          <li className="flex justify-between"><span>Donnerstag</span><span className="font-medium">08:00 – 16:00</span></li>
          <li className="flex justify-between"><span>Freitag</span><span className="font-medium">08:00 – 13:00</span></li>
        </ul>
        <p className="mt-4 text-xs text-plant-600 bg-plant-50 rounded-lg p-3">
          Um unnötige Wartezeiten zu verhindern führen wir eine Bestellpraxis und bitten daher um <strong>VORHERIGE ANMELDUNG</strong>.
        </p>
      </div>

      {/* Kontakt */}
      <div className="bg-white rounded-2xl border border-plant-100 p-6 shadow-lg">
        <h3 className="text-lg font-bold text-plant-800 mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-plant-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
          Kontakt
        </h3>
        <ul className="space-y-3 text-sm text-gray-600">
          <li>Karlstrasse 45<br />64283 Darmstadt</li>
          <li>
            <a href="mailto:praxis@hausaerzte-karlstrasse.de" className="text-plant-600 hover:text-plant-800 transition-colors">
              praxis@hausaerzte-karlstrasse.de
            </a>
          </li>
          <li>Tel: 06151 41199</li>
          <li>Fax: 06151 41069</li>
        </ul>
      </div>
    </aside>
  );
}
