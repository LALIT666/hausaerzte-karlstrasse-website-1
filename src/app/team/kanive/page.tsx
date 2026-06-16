import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Sidebar from "@/components/Sidebar";
import AnimatedSection from "@/components/AnimatedSection";

export default function AndreKanive() {
  return (
    <>
      <Navbar />
      <PageHero
        title="André Kanivé"
        subtitle="Internist · Hausarzt · Notfallmedizin"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <AnimatedSection>
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-28 h-28 bg-gradient-to-br from-plant-100 to-plant-200 rounded-full flex items-center justify-center text-6xl shadow-xl">
                    👨‍⚕️
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900">André Kanivé</h2>
                    <p className="text-plant-600 font-medium mt-1">Internist, Hausarzt</p>
                    <p className="text-gray-500 text-sm mt-1">Geboren 1977 in Darmstadt · verheiratet, 2 Töchter</p>
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={200}>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Beruflicher Werdegang</h3>
                <div className="relative pl-8 border-l-2 border-plant-200 space-y-8">
                  {[
                    { year: "2001–2008", text: "Studium an der Johann Wolfgang Goethe-Universität Frankfurt am Main" },
                    { year: "Assistenzarzt", text: "Weiterbildung Innere Medizin im Paulinenkrankenhaus Wiesbaden sowie Klinikum Darmstadt" },
                    { year: "Pädiatrie", text: "4 Monate Assistenzarzt in der Prinzessin Margaret von Hessen Kinderklinik Darmstadt" },
                    { year: "Dissertation", text: "Im Bereich der Kinderkardiologie, Spektralanalyse von Herzfrequenzvariabilitäten" },
                    { year: "Februar 2016", text: "Facharzt für Innere Medizin" },
                    { year: "Zusatz", text: "Zusatzbezeichnung Notfallmedizin" },
                  ].map((item, i) => (
                    <div key={i} className="relative group">
                      <div className="absolute -left-[25px] top-1 w-4 h-4 bg-plant-500 rounded-full border-4 border-white shadow group-hover:scale-125 transition-transform" />
                      <div className="bg-white rounded-xl p-4 border border-plant-100 hover:border-plant-300 hover:shadow-md transition-all duration-300">
                        <div className="text-xs font-bold text-plant-600 uppercase tracking-wider mb-1">
                          {item.year}
                        </div>
                        <p className="text-gray-700 text-sm">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </AnimatedSection>

              <AnimatedSection delay={400} className="mt-12">
                <div className="bg-gradient-to-r from-plant-50 to-white rounded-2xl border border-plant-100 p-8">
                  <h3 className="text-xl font-bold text-plant-800 mb-4">Qualifikationen</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      "Facharzt für Innere Medizin",
                      "Zusatzbezeichnung Notfallmedizin",
                      "Kinderkardiologische Forschung",
                      "Hausärztliche Versorgung",
                    ].map((q, i) => (
                      <div key={i} className="flex items-center gap-3 bg-white rounded-lg p-3 border border-plant-100">
                        <div className="w-8 h-8 bg-gradient-to-br from-plant-500 to-plant-600 rounded-lg flex items-center justify-center text-white text-sm">
                          ✓
                        </div>
                        <span className="text-gray-700 text-sm font-medium">{q}</span>
                      </div>
                    ))}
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
