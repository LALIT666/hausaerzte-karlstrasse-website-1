import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";

export default function Leistungen() {
  return (
    <>
      <Navbar />
      <PageHero
        title="Unsere Leistungen"
        subtitle="Hausarzt | Internist | Nephrologe"
        image="https://images.pexels.com/photos/7088835/pexels-photo-7088835.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Service 1 – Allgemeinmedizin */}
          <AnimatedSection className="mb-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-plant-100 rounded-full text-plant-700 text-sm font-medium mb-4">
                  01
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Allgemeinmedizinische Leistungen
                </h2>
                <h3 className="text-xl text-plant-600 font-semibold mb-6">
                  Vorsorge – Diagnostik – Therapie
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Beratung sowie kontinuierliche Weiterversorgung und
                  Betreuung im Sinne einer ersten Anlaufstelle in allen
                  gesundheitlichen Fragen und Problemen.
                </p>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Dabei bieten wir Ihnen neben einer gründlichen
                  körperlichen Untersuchung apparativ folgende
                  Untersuchungen an.
                </p>
                <Link
                  href="/leistungen/allgemeinmedizin"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-plant-500 to-plant-600 text-white rounded-full font-semibold shadow-lg hover:shadow-plant-300 transition-all duration-300 transform hover:scale-105"
                >
                  Mehr erfahren
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                </Link>
              </div>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/7089288/pexels-photo-7089288.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                  alt="Ultraschall Diagnostik"
                  className="rounded-3xl shadow-2xl w-full h-[400px] object-cover"
                />
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-gradient-to-br from-plant-400 to-plant-600 rounded-2xl flex items-center justify-center text-4xl shadow-lg">
                  🩺
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Service 2 – Internistisch */}
          <AnimatedSection className="mb-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 relative">
                <img
                  src="https://images.pexels.com/photos/7089623/pexels-photo-7089623.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                  alt="Internistische Untersuchung"
                  className="rounded-3xl shadow-2xl w-full h-[400px] object-cover"
                />
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-plant-400 to-plant-600 rounded-2xl flex items-center justify-center text-4xl shadow-lg">
                  💓
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-plant-100 rounded-full text-plant-700 text-sm font-medium mb-4">
                  02
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Internistische Standardleistungen
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Wir schauen uns Ihre Beschwerden mit allgemein
                  internistischem Blick an und verfügen über klinische
                  Erfahrung in Behandlung von komplexen Erkrankungen.
                </p>
                <Link
                  href="/leistungen/internistisch"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-plant-500 to-plant-600 text-white rounded-full font-semibold shadow-lg hover:shadow-plant-300 transition-all duration-300 transform hover:scale-105"
                >
                  Mehr erfahren
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                </Link>
              </div>
            </div>
          </AnimatedSection>

          {/* Service 3 – Nephrologie */}
          <AnimatedSection>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-plant-100 rounded-full text-plant-700 text-sm font-medium mb-4">
                  03
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Nephrologische und weitere Leistungen
                </h2>
                <h3 className="text-xl text-plant-600 font-semibold mb-4">
                  Was ist Nephrologie?
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Die Nephrologie ist ein Spezialgebiet der Internisten und
                  beschäftigt sich mit der Diagnostik und Therapie von
                  Nierenerkrankungen. Die Niere ist ein wichtiges Organ in
                  unserem Körper, das sich oft erst meldet, wenn es zu spät
                  ist. Durch gezielte Untersuchungen können so
                  Nierenerkrankungen frühzeitig erkannt und Nierenschäden
                  verhindert werden.
                </p>
                <Link
                  href="/leistungen/nephrologie"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-plant-500 to-plant-600 text-white rounded-full font-semibold shadow-lg hover:shadow-plant-300 transition-all duration-300 transform hover:scale-105"
                >
                  Mehr erfahren
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                </Link>
              </div>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/7088835/pexels-photo-7088835.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                  alt="Nephrologie"
                  className="rounded-3xl shadow-2xl w-full h-[400px] object-cover"
                />
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-gradient-to-br from-plant-400 to-plant-600 rounded-2xl flex items-center justify-center text-4xl shadow-lg">
                  🫘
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
