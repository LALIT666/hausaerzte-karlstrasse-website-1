import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Sidebar from "@/components/Sidebar";
import AnimatedSection from "@/components/AnimatedSection";

export default function Nephrologie() {
  return (
    <>
      <Navbar />
      <PageHero
        title="Nephrologie & Weitere Leistungen"
        subtitle="Spezialisierte Diagnostik und Therapie"
        image="https://images.pexels.com/photos/7088835/pexels-photo-7088835.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-16">
              {/* Nephrologie */}
              <AnimatedSection>
                <div className="bg-gradient-to-r from-plant-50 to-white rounded-3xl border border-plant-100 p-8 md:p-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-plant-500 to-plant-700 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
                      🫘
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Nephrologische Leistungen</h2>
                      <p className="text-plant-600 text-sm">Abklärung und Therapie von Nierenerkrankungen</p>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3 mb-6">
                    {[
                      "Niereninsuffizienz / Nierenleistungsschwäche",
                      "Primäre Nierenerkrankungen",
                      "Sekundäre Nierenerkrankungen",
                      "Nierenultraschall",
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 bg-white rounded-lg p-3 border border-plant-100">
                        <span className="w-2 h-2 bg-plant-500 rounded-full shrink-0" />
                        <span className="text-gray-700 text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>

              {/* Impfungen */}
              <AnimatedSection>
                <div className="bg-white rounded-3xl border border-plant-100 p-8 md:p-10 shadow-lg">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-plant-500 to-plant-700 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
                      💉
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">Impfungen</h2>
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Impfungen sind wie Versicherungen – man hofft, sie nicht
                    zu benötigen. Im Ernstfall können aber nur Impfungen vor
                    schweren Erkrankungen schützen. Impfungen haben wie keine
                    andere Maßnahme in der Medizin die Erkrankungshäufigkeit
                    und Sterblichkeit (insbesondere bei Kindern) gesenkt.
                  </p>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Es gibt keine wissenschaftlich begründeten Argumente
                    gegen Impfungen. Wir kontrollieren Ihren Impfpass.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    In der Erkältungszeit sind grippale Infekte sehr häufig.
                    Ob Sie erkranken oder nicht, hängt von Ihrem Immunsystem
                    ab. Die wichtigste Maßnahme zur Stärkung des
                    Immunsystems ist eine ausgewogene Ernährung mit viel Obst
                    sowie regelmäßige sportliche Aktivität – am besten
                    draußen und bei jedem Wetter.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <span className="px-4 py-2 bg-plant-50 text-plant-700 rounded-full text-sm font-medium border border-plant-200">
                      Impfungen gemäß STIKO-Empfehlung
                    </span>
                    <span className="px-4 py-2 bg-plant-50 text-plant-700 rounded-full text-sm font-medium border border-plant-200">
                      Reiseimpfungen
                    </span>
                  </div>
                </div>
              </AnimatedSection>

              {/* Reiseberatung */}
              <AnimatedSection>
                <div className="relative rounded-3xl overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/5598760/pexels-photo-5598760.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=1200"
                    alt="Reise"
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-plant-900/90 to-plant-900/20 flex items-end">
                    <div className="p-8 text-white">
                      <h2 className="text-2xl font-bold mb-2">Reiseberatung und Reiseimpfungen</h2>
                      <p className="text-plant-100 text-sm">
                        Planen Sie die Reiseberatung mindestens 4 Monate vor Ihrer geplanten Reise ein.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-b-3xl border-x border-b border-plant-100 p-8">
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Planen Sie eine Reise, dann lassen Sie sich rechtzeitig
                    beraten, welche Impfungen notwendig sind. Die Auswahl
                    hängt ab von Ihren Reiseplänen, Ihrer Reisedauer und den
                    aktuellen Empfehlungen der medizinischen Gesellschaften.
                  </p>
                  <div className="bg-gradient-to-r from-plant-500 to-plant-600 rounded-2xl p-6 text-white">
                    <p className="font-bold text-center text-lg">
                      🌍 WIR WOLLEN, DASS SIE DIE REISE GENIESSEN KÖNNEN,
                      GESUND ÜBERSTEHEN UND IN ERINNERUNG BEHALTEN KÖNNEN!
                    </p>
                  </div>
                </div>
              </AnimatedSection>

              {/* IMT */}
              <AnimatedSection>
                <div className="bg-gradient-to-br from-plant-50 to-white rounded-3xl border border-plant-100 p-8 md:p-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-plant-500 to-plant-700 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
                      🔬
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">IMT – Intima-Media-Thickness</h2>
                      <p className="text-plant-600 text-sm">Gefäßrisiko-Messung</p>
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Mit modernem hoch auflösendem Ultraschall ist es möglich,
                    die Innenschicht der Halsschlagadern an genau bestimmten
                    Stellen zu vermessen. Hier spiegeln sich Veränderungen an
                    den Gefäßen im ganzen Körper wieder.
                  </p>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Die Atherosklerose (Gefäßverkalkung) nimmt in dieser
                    Schicht ihren Anfang und allmählich engen sich die Gefäße
                    zunehmend ein. Dadurch wird das Gefäß verschlossen und
                    die lebenswichtige Blutzufuhr zu den Organgebieten
                    dahinter unterbrochen.
                  </p>

                  <div className="bg-white rounded-2xl border border-plant-200 p-6 mb-6">
                    <h3 className="font-bold text-plant-800 mb-3">Klare Risikofaktoren:</h3>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {[
                        "Bluthochdruck",
                        "Rauchen",
                        "Zuckerkrankheit",
                        "Zu hohe Blutfettwerte",
                        "Bewegungsarmut",
                        "Stress",
                        "Übergewicht",
                        "Familiäre Belastung",
                      ].map((r, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                          <span className="w-1.5 h-1.5 bg-red-400 rounded-full shrink-0" />
                          {r}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-plant-100 rounded-2xl p-6">
                    <h3 className="font-bold text-plant-800 mb-2">Ihr Nutzen</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Die IMT-Messung zeigt sehr frühzeitig den Beginn der
                      Arteriosklerose, sodass vorbeugende Maßnahmen
                      rechtzeitig empfohlen und durchgeführt werden können.
                      Auf diese Weise kann das Herzinfarkt und
                      Schlaganfallrisiko erfolgreich minimiert werden.
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            <Sidebar />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
