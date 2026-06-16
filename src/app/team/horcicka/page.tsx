import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Sidebar from "@/components/Sidebar";
import AnimatedSection from "@/components/AnimatedSection";

export default function DrHorcicka() {
  return (
    <>
      <Navbar />
      <PageHero
        title="Dr. Vladko Horcicka, Ph.D."
        subtitle="Internist · Nephrologe · Hausarzt"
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
                    <h2 className="text-3xl font-bold text-gray-900">Dr. Vladko Horcicka, Ph.D.</h2>
                    <p className="text-plant-600 font-medium mt-1">Internist, Nephrologe, Hausarzt</p>
                    <p className="text-gray-500 text-sm mt-1">Geboren 1970 in Olmütz, Tschechien · verheiratet, 1 Sohn</p>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-plant-50 to-white rounded-2xl border border-plant-100 p-8 mb-8">
                  <p className="text-gray-700 text-lg leading-relaxed italic">
                    &ldquo;Nach 20 Jahren klinischer Tätigkeit arbeite ich seit 2014
                    mit großer Freude als hausärztlicher Internist und
                    Nephrologe.&rdquo;
                  </p>
                </div>
              </AnimatedSection>

              {/* Career Timeline */}
              <AnimatedSection delay={200}>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Beruflicher Werdegang</h3>
                <div className="relative pl-8 border-l-2 border-plant-200 space-y-8">
                  {[
                    { year: "1988", text: "Abitur" },
                    { year: "1989–1994", text: "Studium der Medizin an der LF UP Olmütz. Mehrere Studienaufenthalte in England, Deutschland, Island." },
                    { year: "1994–1998", text: "Internistischer Stationsarzt in der Klinik Stadt Prerov, Tschechien" },
                    { year: "1994–2011", text: "Fachassistent der III. Uniklinik für Innere Medizin in Olmütz. Leiter der Ambulanz für Peritoneal Dialyse, Mitglied des Transplantationsteams." },
                    { year: "1996–1997", text: "Wehrdienst als Stabsarzt" },
                    { year: "Seit 1998", text: "Facharzt für Innere Medizin" },
                    { year: "Seit 2003", text: "Facharzt für Innere Medizin mit Schwerpunkt Nephrologie" },
                    { year: "Seit 2011", text: "Nephrologe und Dialysearzt bei KfH in Bad König, Erbach und Darmstadt" },
                    { year: "2014–2016", text: "Hausärztlich internistische Gemeinschaftspraxis bei Dr. J. Dörfel in Reinheim" },
                    { year: "Seit 2016", text: "Hausärzte Karlstrasse, Darmstadt" },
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

              {/* Publications */}
              <AnimatedSection delay={400} className="mt-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Ausgewählte Publikationen</h3>
                <div className="bg-plant-50 rounded-2xl border border-plant-100 p-6 space-y-4 max-h-96 overflow-y-auto">
                  {[
                    "Horčička V. et al.: A Down syndrome patient treated with peritoneal dialysis. Dial Transpl 35, 2006",
                    "Horčička V. et al.: Significance of HLA nondependent risk factors of chronic transplant nephropathy. Transpl Proceedings 41, 2009",
                    "Horčička V. et al.: Relationship of clinical markers of systemic endothelial dysfunction. Transplant Int 22, 2009",
                    "Horčička V.: Treatment of steroid resistant acute allograft rejection. Medreport 34, 2010",
                    "Horčička V. et al.: Idiopatische fokale granulomatöse Myositis. Rheumatologia, 1999",
                    "Horčička V. et al.: Arteriovenöse Fistel als Komplikation der Nierenbiopsie. Vnitř. lék., 2002",
                    "Horčička V. et al.: Peritonitis durch Alcaligenes xylosoxidans. Vnitř Lék 51, 2005",
                  ].map((pub, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm text-gray-600">
                      <span className="w-2 h-2 bg-plant-400 rounded-full mt-1.5 shrink-0" />
                      {pub}
                    </div>
                  ))}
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
