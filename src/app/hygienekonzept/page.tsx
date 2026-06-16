import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Sidebar from "@/components/Sidebar";
import AnimatedSection from "@/components/AnimatedSection";

const hygieneItems = [
  { icon: "↔️", title: "ABSTAND", desc: "Kontakt im Wartebereich beschränkt auf den Mindestabstand von 2m" },
  { icon: "😷", title: "MUND-NASENSCHUTZ", desc: "Bei Erkältungssymptomen oder Grippe vergessen Sie nicht Ihren Mundschutz" },
  { icon: "🧴", title: "DESINFEKTION", desc: "Von Flächen und Händen – regelmäßige Desinfektion der Oberflächen" },
  { icon: "📅", title: "TERMINPLANUNG", desc: "Nach Beschwerdebild – kommen Sie bitte sehr pünktlich" },
  { icon: "🔬", title: "TESTUNG", desc: "Wir führen Tests für Patienten unserer Praxis durch" },
  { icon: "🏥", title: "ISOLIERUNG", desc: "Patienten mit Infektionsverdacht jeglicher Art werden isoliert" },
  { icon: "📋", title: "VORAB-ANAMNESE", desc: "Symptome? Infektiöse Kontakte? Wir prüfen vorab das individuelle Risiko" },
  { icon: "👩‍⚕️", title: "MITARBEITER-TESTUNG", desc: "Wir testen unsere Mitarbeiterinnen und Mitarbeiter entsprechend den Empfehlungen" },
  { icon: "🛡️", title: "PATIENTENSICHERHEIT", desc: "Die Sicherheit unserer Patientinnen und Patienten hat höchste Priorität" },
];

export default function Hygienekonzept() {
  return (
    <>
      <Navbar />
      <PageHero
        title="Hygienekonzept"
        subtitle="Ihr Schutz ist unsere Priorität"
        image="https://images.pexels.com/photos/3987143/pexels-photo-3987143.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <AnimatedSection>
                <div className="bg-gradient-to-r from-plant-50 to-white rounded-3xl border border-plant-100 p-8 md:p-12 mb-12">
                  <h2 className="text-2xl font-bold text-plant-800 mb-6">
                    Liebe Patientinnen und Patienten,
                  </h2>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Wir möchten Sie auf einige Dinge aufmerksam machen, die den
                    momentanen Ablauf in der Patientenversorgung in unserer
                    Praxis darstellen.
                  </p>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Um Ihnen einen sicheren Aufenthalt bei uns zu gewährleisten,
                    haben wir in den letzten Wochen und Monaten ein
                    Hygienekonzept entwickelt, das wir mit Bitte um
                    Berücksichtigung Ihnen vorstellen wollen.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Unter diesem Konzept können wir jegliche Art der Versorgung
                    und Vorsorge wie zu Zeiten vor der Coronapandemie anbieten.
                    Denn Vorsorgeuntersuchungen sowie dringliche Untersuchungen
                    jeder Art dürfen auch in der aktuellen Lage nicht
                    ausbleiben, da sie ein nicht geringes medizinisches Risiko
                    darstellen.
                  </p>
                </div>
              </AnimatedSection>

              {/* Hygiene grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {hygieneItems.map((item, i) => (
                  <AnimatedSection key={i} delay={i * 80} animation="scale-in">
                    <div className="bg-white rounded-2xl border border-plant-100 p-6 shadow-lg hover:shadow-xl hover:border-plant-300 transition-all duration-300 hover:-translate-y-1 h-full">
                      <div className="w-12 h-12 bg-gradient-to-br from-plant-100 to-plant-200 rounded-xl flex items-center justify-center text-2xl mb-4">
                        {item.icon}
                      </div>
                      <h3 className="font-bold text-plant-800 text-sm uppercase tracking-wider mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 text-sm">{item.desc}</p>
                    </div>
                  </AnimatedSection>
                ))}
              </div>

              <AnimatedSection className="mt-12" delay={400}>
                <div className="bg-plant-50 rounded-2xl border border-plant-200 p-8">
                  <h3 className="text-xl font-bold text-plant-800 mb-4">
                    Bitte nehmen Sie aktiv teil an unseren Hygieneregeln:
                  </h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-center gap-3">
                      <span className="w-2 h-2 bg-plant-500 rounded-full shrink-0" />
                      Kommen Sie bitte sehr pünktlich
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="w-2 h-2 bg-plant-500 rounded-full shrink-0" />
                      Halten Sie Abstand
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="w-2 h-2 bg-plant-500 rounded-full shrink-0" />
                      Bei Erkältungssymptomen oder Grippe vergessen Sie nicht Ihren Mundschutz
                    </li>
                  </ul>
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
