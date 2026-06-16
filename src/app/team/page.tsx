import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";

const teamMembers = [
  {
    name: "Dr. Vladko Horcicka, Ph.D.",
    role: "Internist, Nephrologe, Hausarzt",
    desc: "Nach 20 Jahren klinischer Tätigkeit arbeite ich seit 2014 mit großer Freude als hausärztlicher Internist und Nephrologe.",
    href: "/team/horcicka",
    color: "from-plant-500 to-plant-700",
  },
  {
    name: "André Kanivé",
    role: "Internist, Hausarzt",
    desc: "Facharzt für Innere Medizin seit Februar 2016. Zusatzbezeichnung Notfallmedizin.",
    href: "/team/kanive",
    color: "from-plant-600 to-plant-800",
  },
];

const staff = [
  {
    name: "Silvana Hose",
    role: "Verwaltungsangestellte, Schwesternhelferin",
    desc: "Es empfängt Sie persönlich oder telefonisch Frau Hose, zuständig für die Rezeption, Terminvergabe, Patientenbetreuung und -beratung.",
    skills: "Weiterbildung in Wundversorgung, Notfallmedizin, Qualitätsmanagement, Impfmanagement, Reisemedizinische Beratung",
  },
  {
    name: "Iliyana Tarpanova-Savov",
    role: "Arztfachhelferin, Krankenschwester",
    desc: "Frau Savov ist zuständig für das Labor, medizinische Anwendungen, Patientenbetreuung und -beratung. Mitarbeiterin in DMP-Programmen.",
    skills: "Abgeschlossenes Studium als Intensivkrankenschwester in Bulgarien, ausgebildet als Altenpflegerin in Darmstadt, Weiterbildung im Bereich Wundversorgung, Notfallmedizin, Impfmanagement",
  },
];

export default function Team() {
  return (
    <>
      <Navbar />
      <PageHero
        title="Unser Team"
        subtitle="Erfahrene Spezialisten und engagierte Mitarbeiterinnen"
        image="https://images.pexels.com/photos/8460371/pexels-photo-8460371.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600"
      />

      {/* Doctors */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-plant-100 rounded-full text-plant-700 text-sm font-medium mb-4">
              Ärzte
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Ihre behandelnden Ärzte
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            {teamMembers.map((member, i) => (
              <AnimatedSection key={i} delay={i * 200} animation="scale-in">
                <div className="group bg-white rounded-3xl border border-plant-100 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  <div className={`h-4 bg-gradient-to-r ${member.color}`} />
                  <div className="p-8">
                    <div className="w-24 h-24 bg-gradient-to-br from-plant-100 to-plant-200 rounded-full flex items-center justify-center text-5xl mb-6 mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      👨‍⚕️
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 text-center mb-2">
                      {member.name}
                    </h3>
                    <p className="text-plant-600 font-medium text-center mb-4">
                      {member.role}
                    </p>
                    <p className="text-gray-600 text-center leading-relaxed mb-6">
                      {member.desc}
                    </p>
                    <div className="text-center">
                      <Link
                        href={member.href}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-plant-500 to-plant-600 text-white rounded-full font-semibold shadow-lg hover:shadow-plant-300 transition-all duration-300 transform hover:scale-105"
                      >
                        Mehr erfahren
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Staff */}
      <section className="py-20 bg-gradient-to-b from-plant-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-plant-100 rounded-full text-plant-700 text-sm font-medium mb-4">
              Praxisteam
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Unsere Mitarbeiterinnen
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            {staff.map((member, i) => (
              <AnimatedSection key={i} delay={i * 200} animation="fade-in-up">
                <div className="bg-white rounded-3xl border border-plant-100 p-8 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                  <div className="w-20 h-20 bg-gradient-to-br from-plant-100 to-plant-200 rounded-full flex items-center justify-center text-4xl mb-6 mx-auto">
                    👩‍⚕️
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 text-center mb-1">
                    {member.name}
                  </h3>
                  <p className="text-plant-600 font-medium text-center text-sm mb-4">
                    {member.role}
                  </p>
                  <p className="text-gray-600 leading-relaxed mb-4 text-sm">
                    {member.desc}
                  </p>
                  <div className="bg-plant-50 rounded-xl p-4 border border-plant-100">
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Qualifikationen</p>
                    <p className="text-sm text-gray-600">{member.skills}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
