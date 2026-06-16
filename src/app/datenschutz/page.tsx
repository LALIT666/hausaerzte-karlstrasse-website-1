import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";

export default function Datenschutz() {
  return (
    <>
      <Navbar />
      <PageHero
        title="Datenschutz"
        subtitle="Patienteninformation zum Datenschutz"
      />

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="bg-gradient-to-r from-plant-50 to-white rounded-3xl border border-plant-100 p-8 md:p-12 mb-8">
              <h2 className="text-2xl font-bold text-plant-800 mb-4">
                Sehr geehrte Patientin, sehr geehrter Patient,
              </h2>
              <p className="text-gray-600 leading-relaxed">
                der Schutz Ihrer personenbezogenen Daten ist uns wichtig. Nach
                der EU-Datenschutz-Grundverordnung (DSGVO) sind wir
                verpflichtet, Sie darüber zu informieren, zu welchem Zweck
                unsere Praxis Daten erhebt, speichert oder weiterleitet.
              </p>
            </div>
          </AnimatedSection>

          <div className="space-y-8">
            {/* Section 1 */}
            <AnimatedSection delay={100}>
              <div className="bg-white rounded-2xl border border-plant-100 p-8 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-plant-500 to-plant-600 rounded-xl flex items-center justify-center text-white font-bold">1</div>
                  <h3 className="text-xl font-bold text-gray-900">Verantwortlichkeit für die Datenverarbeitung</h3>
                </div>
                <div className="text-gray-600 leading-relaxed text-sm space-y-2">
                  <p><strong>Verantwortlich:</strong> Frau Silvana Hose</p>
                  <p><strong>Praxis:</strong> Hausärzte Karlstrasse</p>
                  <p><strong>Adresse:</strong> Karlstrasse 45, 64283 Darmstadt</p>
                  <p><strong>Kontakt:</strong> 06151 / 41199 · praxis@hausaerzte-karlstrasse.de</p>
                  <p className="mt-4"><strong>Datenschutzbeauftragte:</strong> Frau Silvana Hose</p>
                  <p>Anschrift: Karlstrasse 45, 64283 Darmstadt</p>
                </div>
              </div>
            </AnimatedSection>

            {/* Section 2 */}
            <AnimatedSection delay={200}>
              <div className="bg-white rounded-2xl border border-plant-100 p-8 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-plant-500 to-plant-600 rounded-xl flex items-center justify-center text-white font-bold">2</div>
                  <h3 className="text-xl font-bold text-gray-900">Zweck der Datenverarbeitung</h3>
                </div>
                <div className="text-gray-600 leading-relaxed text-sm space-y-3">
                  <p>Die Datenverarbeitung erfolgt aufgrund gesetzlicher Vorgaben, um den Behandlungsvertrag zwischen Ihnen und Ihrem Arzt und die damit verbundenen Pflichten zu erfüllen.</p>
                  <p>Hierzu verarbeiten wir Ihre personenbezogenen Daten, insbesondere Ihre Gesundheitsdaten. Dazu zählen Anamnesen, Diagnosen, Therapievorschläge und Befunde.</p>
                  <p className="bg-plant-50 rounded-lg p-4 border border-plant-100">
                    <strong className="text-plant-700">Wichtig:</strong> Die Erhebung von Gesundheitsdaten ist Voraussetzung für Ihre Behandlung. Werden die notwendigen Informationen nicht bereitgestellt, kann eine sorgfältige Behandlung nicht erfolgen.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Section 3 */}
            <AnimatedSection delay={300}>
              <div className="bg-white rounded-2xl border border-plant-100 p-8 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-plant-500 to-plant-600 rounded-xl flex items-center justify-center text-white font-bold">3</div>
                  <h3 className="text-xl font-bold text-gray-900">Empfänger Ihrer Daten</h3>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm mb-4">
                  Wir übermitteln Ihre personenbezogenen Daten nur dann an Dritte, wenn dies gesetzlich erlaubt ist oder Sie eingewilligt haben.
                </p>
                <p className="text-gray-600 leading-relaxed text-sm">
                  Empfänger können vor allem andere Ärzte/Psychotherapeuten, Kassenärztliche Vereinigungen, Krankenkassen, der Medizinische Dienst der Krankenversicherung, Ärztekammern und privatärztliche Verrechnungsstellen sein.
                </p>
              </div>
            </AnimatedSection>

            {/* Section 4 */}
            <AnimatedSection delay={400}>
              <div className="bg-white rounded-2xl border border-plant-100 p-8 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-plant-500 to-plant-600 rounded-xl flex items-center justify-center text-white font-bold">4</div>
                  <h3 className="text-xl font-bold text-gray-900">Speicherung Ihrer Daten</h3>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm">
                  Wir bewahren Ihre personenbezogenen Daten nur solange auf, wie dies für die Durchführung der Behandlung erforderlich ist. Aufgrund rechtlicher Vorgaben sind wir verpflichtet, diese Daten mindestens 10 Jahre nach Abschluss der Behandlung aufzubewahren. Nach anderen Vorschriften können sich längere Aufbewahrungsfristen ergeben, z.B. 30 Jahre bei Röntgenaufzeichnungen.
                </p>
              </div>
            </AnimatedSection>

            {/* Section 5 */}
            <AnimatedSection delay={500}>
              <div className="bg-white rounded-2xl border border-plant-100 p-8 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-plant-500 to-plant-600 rounded-xl flex items-center justify-center text-white font-bold">5</div>
                  <h3 className="text-xl font-bold text-gray-900">Ihre Rechte</h3>
                </div>
                <div className="text-gray-600 leading-relaxed text-sm space-y-3">
                  <p>Sie haben das Recht, über die Sie betreffenden personenbezogenen Daten Auskunft zu erhalten. Auch können Sie die Berichtigung unrichtiger Daten verlangen.</p>
                  <p>Darüber hinaus steht Ihnen unter bestimmten Voraussetzungen das Recht auf Löschung von Daten, das Recht auf Einschränkung der Datenverarbeitung sowie das Recht auf Datenübertragbarkeit zu.</p>
                  <p>Sie haben ferner das Recht, sich bei der zuständigen Aufsichtsbehörde für den Datenschutz zu beschweren.</p>
                </div>
              </div>
            </AnimatedSection>

            {/* Section 6 */}
            <AnimatedSection delay={600}>
              <div className="bg-white rounded-2xl border border-plant-100 p-8 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-plant-500 to-plant-600 rounded-xl flex items-center justify-center text-white font-bold">6</div>
                  <h3 className="text-xl font-bold text-gray-900">Rechtliche Grundlagen</h3>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm">
                  Rechtsgrundlage für die Verarbeitung Ihrer Daten ist Artikel 9 Absatz 2 lit. h) DSGVO in Verbindung mit Paragraf 22 Absatz 1 Nr. 1 lit. b) Bundesdatenschutzgesetz.
                </p>
                <p className="text-gray-600 mt-4 text-sm">
                  Sollten Sie Fragen haben, können Sie sich gern an uns wenden.
                </p>
                <p className="text-plant-700 font-semibold mt-4 text-sm">Ihr Praxisteam</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
