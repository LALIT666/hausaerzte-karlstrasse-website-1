import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Sidebar from "@/components/Sidebar";
import AnimatedSection from "@/components/AnimatedSection";
import ContactForm from "./ContactForm";

export default function Kontakt() {
  return (
    <>
      <Navbar />
      <PageHero
        title="Kontakt"
        subtitle="Hausärzte | Internisten | Nephrologie"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              {/* Info Cards */}
              <AnimatedSection className="mb-12">
                <div className="grid sm:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-br from-plant-50 to-white rounded-2xl border border-plant-100 p-6 text-center hover:shadow-lg transition-all duration-300">
                    <div className="w-14 h-14 bg-gradient-to-br from-plant-500 to-plant-600 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 shadow-lg">
                      📍
                    </div>
                    <h3 className="font-bold text-gray-900 mb-1">Adresse</h3>
                    <p className="text-sm text-gray-600">Karlstrasse 45<br />64283 Darmstadt</p>
                  </div>
                  <div className="bg-gradient-to-br from-plant-50 to-white rounded-2xl border border-plant-100 p-6 text-center hover:shadow-lg transition-all duration-300">
                    <div className="w-14 h-14 bg-gradient-to-br from-plant-500 to-plant-600 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 shadow-lg">
                      📞
                    </div>
                    <h3 className="font-bold text-gray-900 mb-1">Telefon</h3>
                    <p className="text-sm text-gray-600">Tel: 06151 41199<br />Fax: 06151 41069</p>
                  </div>
                  <div className="bg-gradient-to-br from-plant-50 to-white rounded-2xl border border-plant-100 p-6 text-center hover:shadow-lg transition-all duration-300">
                    <div className="w-14 h-14 bg-gradient-to-br from-plant-500 to-plant-600 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 shadow-lg">
                      📧
                    </div>
                    <h3 className="font-bold text-gray-900 mb-1">E-Mail</h3>
                    <p className="text-sm text-gray-600 break-all">praxis@hausaerzte-<br />karlstrasse.de</p>
                  </div>
                </div>
              </AnimatedSection>

              {/* Sprechzeiten Table */}
              <AnimatedSection className="mb-12" delay={100}>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Aktuelle Sprechzeiten</h2>
                <div className="bg-white rounded-2xl border border-plant-100 overflow-hidden shadow-lg">
                  <div className="grid grid-cols-5 bg-gradient-to-r from-plant-600 to-plant-700 text-white">
                    {["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag"].map((d) => (
                      <div key={d} className="p-4 text-center text-sm font-bold">{d}</div>
                    ))}
                  </div>
                  <div className="grid grid-cols-5">
                    {["08:00–16:00", "08:00–16:00", "08:00–13:00", "08:00–16:00", "08:00–13:00"].map((t, i) => (
                      <div key={i} className="p-4 text-center text-sm text-gray-700 border-r border-plant-50 last:border-0">
                        {t}
                      </div>
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-sm text-gray-600 bg-plant-50 rounded-xl p-4 border border-plant-100">
                  <strong>Hinweis:</strong> Um unnötige Wartezeiten zu verhindern führen wir eine Bestellpraxis und bitten daher um vorherige Anmeldung. Terminvereinbarungen können telefonisch angenommen werden!
                </p>
              </AnimatedSection>

              {/* Contact Form */}
              <AnimatedSection delay={200}>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Kontaktformular
                </h2>
                <p className="text-gray-600 mb-6">
                  Haben Sie Fragen, Wünsche oder Anregungen? Bitte nehmen Sie
                  Kontakt mit uns auf, wir helfen Ihnen gerne weiter!
                </p>
                <ContactForm />
              </AnimatedSection>

              {/* Map */}
              <AnimatedSection delay={300} className="mt-12">
                <div className="rounded-3xl overflow-hidden shadow-xl border border-plant-100">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2565.5!2d8.6514!3d49.8728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47bd7064b5d25b5d%3A0x1!2sKarlstra%C3%9Fe+45%2C+64283+Darmstadt!5e0!3m2!1sde!2sde!4v1700000000000"
                    width="100%"
                    height="400"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Praxis Standort"
                  />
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
