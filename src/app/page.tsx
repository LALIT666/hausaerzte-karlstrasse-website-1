import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";

const IMG = {
  hero: "https://images.pexels.com/photos/8135119/pexels-photo-8135119.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600",
  team: "https://images.pexels.com/photos/6129502/pexels-photo-6129502.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ultrasound: "https://images.pexels.com/photos/7088835/pexels-photo-7088835.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  office: "https://images.pexels.com/photos/28461046/pexels-photo-28461046.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
};

const advantages = [
  { icon: "⚡", title: "Rasche Terminvergabe", desc: "Schnell und unkompliziert zu Ihrem Termin" },
  { icon: "⏱️", title: "Kurze Wartezeiten", desc: "Effiziente Praxisorganisation für Sie" },
  { icon: "🤝", title: "Persönliche Betreuung", desc: "Individuelle Beratung und Begleitung" },
  { icon: "🕐", title: "Genug Zeit für Sie", desc: "Ausreichend Zeit für Ihre Anliegen" },
  { icon: "🏥", title: "Großes Leistungsangebot", desc: "Umfassende medizinische Versorgung" },
  { icon: "♿", title: "Barrierefreiheit", desc: "Zugang für alle Patienten gewährleistet" },
];

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${IMG.hero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-plant-950/90 via-plant-900/80 to-plant-800/70" />

        {/* Animated blobs */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-plant-500/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-plant-400/15 rounded-full blur-3xl animate-pulse-slow delay-500" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-plant-300/10 rounded-full blur-3xl animate-float" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-plant-500/20 backdrop-blur-sm rounded-full text-plant-200 text-sm font-medium mb-8 animate-fade-in-up border border-plant-500/30">
              <span className="w-2 h-2 bg-plant-400 rounded-full animate-pulse-slow" />
              Hausärzte | Internisten | Nephrologie
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight animate-fade-in-up delay-100">
              André Kanivé &<br />
              <span className="bg-gradient-to-r from-plant-300 to-plant-400 bg-clip-text text-transparent">
                Dr. Vladko Horcicka
              </span>
              <span className="text-plant-300 text-3xl">, Ph.D.</span>
            </h1>

            <p className="mt-8 text-lg md:text-xl text-plant-100/90 leading-relaxed max-w-2xl animate-fade-in-up delay-200">
              Diese moderne Gemeinschaftspraxis von hausärztlich tätigen
              Internisten bietet Leistungen im Bereich Allgemein Medizin, Innere
              Medizin, Nephrologie, Reisemedizin, Impfungen und
              Vorsorgeuntersuchungen.
            </p>

            <div className="mt-10 flex flex-wrap gap-4 animate-fade-in-up delay-300">
              <a
                href="https://www.doctolib.de"
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-4 bg-gradient-to-r from-plant-500 to-plant-600 text-white rounded-full font-bold text-lg shadow-2xl shadow-plant-500/30 hover:shadow-plant-400/40 transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
              >
                Termin online buchen
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </a>
              <Link
                href="/leistungen"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full font-bold text-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                Unsere Leistungen
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-8 h-12 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/60 rounded-full animate-pulse-slow" />
          </div>
        </div>
      </section>

      {/* Hygiene Notice Banner */}
      <section className="bg-gradient-to-r from-plant-50 via-white to-plant-50 py-16 relative overflow-hidden">
        <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-plant-300 to-plant-600" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="bg-white rounded-3xl shadow-xl border border-plant-100 p-8 md:p-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-plant-100 rounded-xl flex items-center justify-center">
                  <span className="text-2xl">🛡️</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-plant-800">
                    Liebe Patientinnen und Patienten
                  </h2>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">
                Um Ihnen einen sicheren Aufenthalt bei uns zu gewährleisten,
                haben wir ein Hygienekonzept entwickelt, um die Virusübertragung
                zu minimieren.
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { icon: "🌿", text: "Erweiterter Warteraum – offene Terrasse in unserem Minigarten" },
                  { icon: "🧹", text: "Regelmäßige Desinfektion der Oberflächen" },
                  { icon: "↔️", text: "Abstand im durchgehend gelüftetem Wartezimmer" },
                ].map((item, i) => (
                  <div key={i} className="bg-plant-50 rounded-xl p-4 flex items-start gap-3">
                    <span className="text-xl">{item.icon}</span>
                    <span className="text-sm text-gray-700">{item.text}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 text-center">
                <Link
                  href="/hygienekonzept"
                  className="text-plant-600 font-semibold hover:text-plant-800 transition-colors inline-flex items-center gap-1"
                >
                  Zum vollständigen Hygienekonzept
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Why us section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-plant-100 rounded-full blur-3xl opacity-50" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection animation="fade-in-left">
              <div className="relative">
                <img
                  src={IMG.team}
                  alt="Ärzteteam"
                  className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
                />
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-to-br from-plant-400 to-plant-600 rounded-3xl flex items-center justify-center text-white shadow-xl">
                  <div className="text-center">
                    <div className="text-4xl font-bold">20+</div>
                    <div className="text-sm mt-1">Jahre Erfahrung</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-in-right" delay={200}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-plant-100 rounded-full text-plant-700 text-sm font-medium mb-4">
                Über Uns
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Warum haben sich zwei erfahrene Klinikärzte für die
                Selbständigkeit entschieden?
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                <strong className="text-plant-700">Die Antwort ist einfach:</strong>{" "}
                Weil wir unseren Beruf lieben. Weil wir bereit sind,
                Verantwortung zu übernehmen. Und weil wir unsere
                Vorstellungen vom Arztberuf auf diese Weise am besten
                verwirklichen konnten.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                So vielfältig die Funktionen und die Krankheiten unseres
                Körpers, so unterschiedlich sind auch die Leistungen, die wir
                Ihnen in unserer Gemeinschaftspraxis anbieten. Der Vorteil: Sie
                haben zwei erfahrene Spezialisten vor Ort.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Übrigens: Weil wir uns gegenseitig vertreten können, ist unsere
                Praxis meistens auch in den Ferienzeiten immer geöffnet.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-24 bg-gradient-to-b from-plant-50 to-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-plant-100 rounded-full text-plant-700 text-sm font-medium mb-4">
              Ihre Vorteile
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Weitere Vorteile unserer Praxis
            </h2>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((adv, i) => (
              <AnimatedSection key={i} delay={i * 100} animation="scale-in">
                <div className="group bg-white rounded-2xl border border-plant-100 p-8 shadow-lg hover:shadow-xl hover:border-plant-300 transition-all duration-500 hover:-translate-y-1">
                  <div className="w-14 h-14 bg-gradient-to-br from-plant-100 to-plant-200 rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform duration-300">
                    {adv.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{adv.title}</h3>
                  <p className="text-gray-600 text-sm">{adv.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="mt-12 text-center" delay={600}>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto bg-white rounded-2xl border border-plant-100 p-8 shadow-lg">
              <span className="text-plant-600 font-semibold">Und außerdem:</span>{" "}
              Empathie, Respekt und Professionalität gehören zu den alltäglichen
              Werkzeugen des gesamten Teams.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-plant-100 rounded-full text-plant-700 text-sm font-medium mb-4">
              Unsere Leistungen
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Hausarzt | Internist | Nephrologe
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Allgemeinmedizin",
                desc: "Vorsorge – Diagnostik – Therapie und Beratung sowie kontinuierliche Weiterversorgung und Betreuung.",
                icon: "🩺",
                href: "/leistungen/allgemeinmedizin",
              },
              {
                title: "Innere Medizin",
                desc: "Wir schauen uns Ihre Beschwerden mit allgemein internistischem Blick an und verfügen über klinische Erfahrung.",
                icon: "💓",
                href: "/leistungen/internistisch",
              },
              {
                title: "Nephrologie",
                desc: "Die Nephrologie beschäftigt sich mit der Diagnostik und Therapie von Nierenerkrankungen.",
                icon: "🫘",
                href: "/leistungen/nephrologie",
              },
            ].map((svc, i) => (
              <AnimatedSection key={i} delay={i * 150} animation="fade-in-up">
                <Link href={svc.href} className="group block">
                  <div className="bg-gradient-to-b from-plant-50 to-white rounded-3xl border border-plant-100 p-8 h-full hover:shadow-2xl hover:border-plant-300 transition-all duration-500 hover:-translate-y-2">
                    <div className="w-16 h-16 bg-gradient-to-br from-plant-500 to-plant-700 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-plant-200">
                      {svc.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-plant-700 transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {svc.desc}
                    </p>
                    <span className="inline-flex items-center gap-1 text-plant-600 font-semibold text-sm group-hover:gap-2 transition-all">
                      Mehr erfahren
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                    </span>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Sprechzeiten Section */}
      <section className="py-24 bg-gradient-to-br from-plant-800 to-plant-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Unsere Sprechzeiten</h2>
            <p className="text-plant-200">Durchgehend geöffnet – auch in den Ferienzeiten</p>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-sm rounded-3xl border border-white/20 p-8 md:p-12">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                {[
                  { day: "Mo", time: "08 – 16" },
                  { day: "Di", time: "08 – 16" },
                  { day: "Mi", time: "08 – 13" },
                  { day: "Do", time: "08 – 16" },
                  { day: "Fr", time: "08 – 13" },
                ].map((d, i) => (
                  <div key={i} className="bg-white/10 rounded-2xl p-4 hover:bg-white/20 transition-colors">
                    <div className="text-sm text-plant-300 font-medium">{d.day}</div>
                    <div className="text-lg font-bold mt-1">{d.time}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 text-center">
                <p className="text-plant-200 text-sm mb-4">
                  Um unnötige Wartezeiten zu verhindern führen wir eine Bestellpraxis und bitten daher um <strong className="text-white">VORHERIGE ANMELDUNG</strong>.
                </p>
                <a
                  href="https://www.doctolib.de"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-plant-400 to-plant-500 text-white rounded-full font-bold shadow-lg hover:shadow-plant-400/30 transition-all duration-300 transform hover:scale-105"
                >
                  Termin online buchen
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Quick */}
      <section className="py-24 bg-plant-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="fade-in-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-plant-100 rounded-full text-plant-700 text-sm font-medium mb-4">
                So finden Sie uns
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Besuchen Sie uns in Darmstadt
              </h2>
              <div className="space-y-4 text-gray-600">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-plant-100 rounded-xl flex items-center justify-center shrink-0 text-lg">📍</div>
                  <div><strong className="text-gray-900">Adresse</strong><br />Karlstrasse 45, 64283 Darmstadt</div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-plant-100 rounded-xl flex items-center justify-center shrink-0 text-lg">📞</div>
                  <div><strong className="text-gray-900">Telefon</strong><br />06151 41199</div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-plant-100 rounded-xl flex items-center justify-center shrink-0 text-lg">📧</div>
                  <div><strong className="text-gray-900">E-Mail</strong><br />praxis@hausaerzte-karlstrasse.de</div>
                </div>
              </div>
              <div className="mt-8">
                <Link
                  href="/kontakt"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-plant-500 to-plant-600 text-white rounded-full font-semibold shadow-lg hover:shadow-plant-300 transition-all duration-300 transform hover:scale-105"
                >
                  Zum Kontaktformular
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                </Link>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-in-right" delay={200}>
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-plant-100">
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
        </div>
      </section>

      <Footer />
    </>
  );
}
