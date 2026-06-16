import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Sidebar from "@/components/Sidebar";
import AnimatedSection from "@/components/AnimatedSection";

const services = [
  "Sonographie der Bauchorgane (Ultraschall)",
  "Elektrocardiographie (EKG)",
  "Langzeit Blutdruck",
  "Langzeit EKG",
  "Lungenfunktionstest",
  "Urintest",
  "Blutuntersuchungen",
  "Akutlabor",
  "Wundbehandlungen, Kompressionsverbänden",
  "Gesundheits-Check-up",
  "Hautkrebsscreening",
  "Darmkrebsscreening",
];

export default function Allgemeinmedizin() {
  return (
    <>
      <Navbar />
      <PageHero
        title="Allgemeinmedizin"
        subtitle="Vorsorge – Diagnostik – Therapie"
        image="https://images.pexels.com/photos/7089288/pexels-photo-7089288.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <AnimatedSection>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Unsere allgemeinmedizinischen Leistungen
                </h2>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Neben einer gründlichen körperlichen Untersuchung bieten wir
                  Ihnen apparativ folgende Untersuchungen an:
                </p>
              </AnimatedSection>

              <div className="grid sm:grid-cols-2 gap-4 mb-12">
                {services.map((svc, i) => (
                  <AnimatedSection key={i} delay={i * 60} animation="fade-in-left">
                    <div className="flex items-center gap-3 bg-plant-50 rounded-xl p-4 border border-plant-100 hover:border-plant-300 hover:shadow-md transition-all duration-300">
                      <div className="w-8 h-8 bg-gradient-to-br from-plant-500 to-plant-600 rounded-lg flex items-center justify-center text-white text-sm font-bold shrink-0">
                        ✓
                      </div>
                      <span className="text-gray-700 text-sm font-medium">{svc}</span>
                    </div>
                  </AnimatedSection>
                ))}
              </div>

              <AnimatedSection delay={300}>
                <div className="bg-gradient-to-r from-plant-50 to-white rounded-2xl border border-plant-100 p-8">
                  <p className="text-gray-600 leading-relaxed mb-4">
                    <strong className="text-plant-700">Eine Vorsorgeuntersuchung ist wie ein TÜV.</strong>{" "}
                    Man sollte sie regelmäßig durchführen, auch wenn man sich
                    gesund fühlt. Auch Krebserkrankungen sind heilbar, wenn
                    sie nur früh genug entdeckt werden.
                  </p>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Im Rahmen unserer medizinischen Verpflichtung leiten wir
                    Sie, wenn nötig, an Spezialisten, Kliniken,
                    Rehabilitationszentren und weiteren Therapieoptionen wie
                    z.B. Kur weiter.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Wir beteiligen uns an DMP-Programmen sowie
                    Hausarztmodellen und der Hausärztlichen Grundversorgung.
                  </p>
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
