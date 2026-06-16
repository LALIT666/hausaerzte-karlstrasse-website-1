import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";

export default function Impressum() {
  return (
    <>
      <Navbar />
      <PageHero title="Impressum" subtitle="Rechtliche Angaben" />

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="prose prose-lg max-w-none">
              <div className="bg-gradient-to-r from-plant-50 to-white rounded-3xl border border-plant-100 p-8 md:p-12 mb-8">
                <h2 className="text-2xl font-bold text-plant-800 mb-6">
                  Verantwortlich i.S.d. Telemediengesetz (TMG)
                </h2>
                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <p className="text-gray-700 leading-relaxed">
                      <strong>Dr. Vladko Horcicka, Ph.D.</strong><br />
                      Karlstrasse 45<br />
                      64283 Darmstadt
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-700 leading-relaxed">
                      <strong>Kontakt:</strong><br />
                      Telefon: +49 06151 41199<br />
                      Telefax: +49 06151 41069<br />
                      E-Mail: hausaerzte.karlstrasse@gmail.com
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-plant-100 p-8 mb-8 shadow-lg">
                <h3 className="text-xl font-bold text-plant-800 mb-4">Gesetzliche Berufsbezeichnung</h3>
                <div className="space-y-4 text-gray-600">
                  <div className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-plant-500 rounded-full mt-2 shrink-0" />
                    <p><strong>Dr. V. Horcicka, Ph.D.</strong> – Facharzt für Innere Medizin und Nephrologie</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-plant-500 rounded-full mt-2 shrink-0" />
                    <p><strong>André Kanivé</strong> – Facharzt für Innere Medizin</p>
                  </div>
                </div>

                <div className="mt-6 grid sm:grid-cols-2 gap-4 text-sm text-gray-600">
                  <div>
                    <strong className="text-gray-800">Staat/Bundesland:</strong><br />
                    Bundesrepublik Deutschland / Hessen
                  </div>
                  <div>
                    <strong className="text-gray-800">USt-IdNr.:</strong><br />
                    00743307060
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-plant-100 p-8 mb-8 shadow-lg">
                <h3 className="text-xl font-bold text-plant-800 mb-4">Zuständige Aufsichtsbehörden</h3>
                <div className="grid sm:grid-cols-2 gap-6 text-sm text-gray-600">
                  <div>
                    <strong className="text-gray-800">Landesärztekammer Hessen</strong><br />
                    Hanauer Landstraße 152<br />
                    60314 Frankfurt<br />
                    <a href="https://www.laekh.de" target="_blank" rel="noopener noreferrer" className="text-plant-600 hover:text-plant-800">www.laekh.de</a>
                  </div>
                  <div>
                    <strong className="text-gray-800">Kassenärztliche Vereinigung Hessen</strong><br />
                    Europa-Allee 90<br />
                    60486 Frankfurt<br />
                    <a href="https://www.kvhessen.de" target="_blank" rel="noopener noreferrer" className="text-plant-600 hover:text-plant-800">www.kvhessen.de</a>
                  </div>
                </div>
              </div>

              {/* Haftungsausschluss */}
              <div className="space-y-6 text-gray-600 text-sm leading-relaxed">
                <h3 className="text-xl font-bold text-plant-800">Haftungsausschluss</h3>

                <div>
                  <h4 className="font-bold text-gray-800 mb-2">1. Inhalt des Onlineangebotes</h4>
                  <p>Der Autor übernimmt keinerlei Gewähr für die Aktualität, Korrektheit, Vollständigkeit oder Qualität der bereitgestellten Informationen. Haftungsansprüche gegen den Autor, welche sich auf Schäden materieller oder ideeller Art beziehen, die durch die Nutzung oder Nichtnutzung der dargebotenen Informationen verursacht wurden, sind grundsätzlich ausgeschlossen.</p>
                </div>

                <div>
                  <h4 className="font-bold text-gray-800 mb-2">2. Verweise und Links</h4>
                  <p>Bei direkten oder indirekten Verweisen auf fremde Webseiten (Hyperlinks), die außerhalb des Verantwortungsbereiches des Autors liegen, würde eine Haftungsverpflichtung ausschließlich in dem Fall in Kraft treten, in dem der Autor von den Inhalten Kenntnis hat.</p>
                </div>

                <div>
                  <h4 className="font-bold text-gray-800 mb-2">3. Urheber- und Kennzeichenrecht</h4>
                  <p>Der Autor ist bestrebt, in allen Publikationen die Urheberrechte der verwendeten Grafiken, Tondokumente, Videosequenzen und Texte zu beachten.</p>
                </div>

                <div>
                  <h4 className="font-bold text-gray-800 mb-2">4. Datenschutz</h4>
                  <p>Die Nutzung der im Rahmen des Impressums veröffentlichten Kontaktdaten durch Dritte zur Übersendung von nicht ausdrücklich angeforderten Informationen ist nicht gestattet.</p>
                </div>

                <div>
                  <h4 className="font-bold text-gray-800 mb-2">5. Rechtswirksamkeit</h4>
                  <p>Dieser Haftungsausschluss ist als Teil des Internetangebotes zu betrachten. Sofern Teile oder einzelne Formulierungen dieses Textes der geltenden Rechtslage nicht entsprechen sollten, bleiben die übrigen Teile des Dokumentes unberührt.</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </>
  );
}
