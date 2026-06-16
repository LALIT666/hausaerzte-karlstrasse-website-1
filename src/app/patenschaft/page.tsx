import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";

export default function Patenschaft() {
  return (
    <>
      <Navbar />
      <PageHero
        title="Unsere Patenschaft"
        subtitle="Die kahlen Wände unserer Praxisräume verschönern Werke von unseren Patenkindern"
        image="https://images.pexels.com/photos/31009527/pexels-photo-31009527.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Natalie */}
          <AnimatedSection className="mb-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-plant-100 rounded-full text-plant-700 text-sm font-medium mb-4">
                  Künstlerin
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  Natalie Ruzickova
                </h2>
                <p className="text-plant-600 font-medium mb-6">
                  Olmütz, Tschechien
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Ihre Bilder veranschaulichen Geschichten, Eindrücke,
                  Erlebnisse, und auch Träume. Natalie hat einen sehr
                  strukturierten Sinn für Farbigkeit, ihre Werke sind nicht
                  nur visuell anziehend, im Hintergrund erzählen sie uns von
                  ihren Eltern, über Lieblingsplätze oder von einem Urlaub am
                  Meer…
                </p>
                <div className="bg-plant-50 rounded-xl p-4 border border-plant-100">
                  <p className="text-sm text-gray-600 italic">
                    Bilder stammen aus der Ausstellung{" "}
                    <strong>Blickwinkel</strong>, Museum für moderne Kunst,
                    Olmütz, Juli – November 2013
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-pink-100 to-yellow-100 rounded-2xl h-48 flex items-center justify-center text-6xl shadow-lg hover:scale-105 transition-transform">
                  🎨
                </div>
                <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl h-48 flex items-center justify-center text-6xl shadow-lg hover:scale-105 transition-transform">
                  🖼️
                </div>
                <div className="bg-gradient-to-br from-green-100 to-teal-100 rounded-2xl h-48 flex items-center justify-center text-6xl shadow-lg hover:scale-105 transition-transform">
                  🌈
                </div>
                <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl h-48 flex items-center justify-center text-6xl shadow-lg hover:scale-105 transition-transform">
                  🌸
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-20">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-plant-200" />
            <div className="w-4 h-4 bg-plant-300 rounded-full" />
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-plant-200" />
          </div>

          {/* Kinder */}
          <AnimatedSection>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 grid grid-cols-3 gap-4">
                {["🦉", "🎄", "🌊", "🏔️", "🌻", "⭐"].map((emoji, i) => (
                  <div
                    key={i}
                    className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl h-32 flex items-center justify-center text-4xl shadow-lg hover:scale-110 transition-transform duration-300"
                  >
                    {emoji}
                  </div>
                ))}
              </div>
              <div className="order-1 lg:order-2">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-100 rounded-full text-blue-700 text-sm font-medium mb-4">
                  Schulklasse
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  Kinder „von blauen Eulen"
                </h2>
                <p className="text-plant-600 font-medium mb-6">
                  Schüler der Klasse 7.A der Spezialschule für Kinder mit
                  besonderen Ausbildungsbedürfnissen in Uhersky Brod,
                  Tschechien
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Die Freude und Spontaneität ausstrahlenden Bilder von
                  Kindern „von blauen Eulen" entstanden im Rahmen des
                  alltäglichen Schulunterrichts. Sie thematisieren die
                  unvermittelten Horizonte der Kinder aus
                  Märchengeschichten, Weihnachten, Ferienerlebnisse…
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Eine klare, direkte Darstellung ohne Spekulation, Kalkül
                  und Trick, mit innerer Wahrheit und Liebe im Dasein,
                  verbindet ihre unreflektierte Ästhetik mit Aufnahmen etwas
                  eigentümlicher Lebenswelt von Natalie.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </>
  );
}
