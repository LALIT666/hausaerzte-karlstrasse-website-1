import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Sidebar from "@/components/Sidebar";
import AnimatedSection from "@/components/AnimatedSection";

const services = [
  "Abklärung und Therapie von Bluthochdruck",
  "Abklärung und Therapie von Herz-Kreislauf-Erkrankungen",
  "Diabetes mellitus Diagnostik, Therapie, Schulung",
  "Abklärung und Therapie von Nierenerkrankungen",
  "Diagnostik und Therapie von COPD, chronischen Bronchitis und Asthma",
  "Erkennen und Behandlung von Erkrankungen des Magen-Darm-Trakts und der Leber",
];

export default function Internistisch() {
  return (
    <>
      <Navbar />
      <PageHero
        title="Internistische Leistungen"
        subtitle="Erfahrung in Behandlung von komplexen Erkrankungen"
        image="https://images.pexels.com/photos/7089623/pexels-photo-7089623.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <AnimatedSection>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Unsere internistischen Standardleistungen
                </h2>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Wir schauen uns Ihre Beschwerden mit internistischem Blick
                  an und verfügen über klinische Erfahrung in Behandlung von
                  komplexen Erkrankungen. Auch hier gilt, je früher eine
                  Schädigung diagnostiziert und behandelt wird, desto besser
                  ist Ihr Körper vor irreversiblen Schäden geschützt.
                </p>
              </AnimatedSection>

              <AnimatedSection delay={200}>
                <h3 className="text-xl font-bold text-plant-800 mb-6">
                  Zu unseren häufigsten Aufgaben gehören:
                </h3>
              </AnimatedSection>

              <div className="space-y-4 mb-12">
                {services.map((svc, i) => (
                  <AnimatedSection key={i} delay={i * 100} animation="fade-in-left">
                    <div className="flex items-start gap-4 bg-gradient-to-r from-plant-50 to-white rounded-xl p-5 border border-plant-100 hover:border-plant-300 hover:shadow-lg transition-all duration-300">
                      <div className="w-10 h-10 bg-gradient-to-br from-plant-500 to-plant-600 rounded-xl flex items-center justify-center text-white shrink-0">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      </div>
                      <span className="text-gray-700 font-medium pt-1.5">{svc}</span>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>

            <Sidebar />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
