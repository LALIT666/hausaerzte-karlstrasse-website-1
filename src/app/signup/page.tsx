import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SignupForm from "./SignupForm";

export default function SignupPage() {
  return (
    <>
      <Navbar />
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-plant-50 via-white to-plant-50 pt-24 pb-12">
        <div className="w-full max-w-md mx-4">
          <div className="text-center mb-8 animate-fade-in-up">
            <div className="w-16 h-16 bg-gradient-to-br from-plant-500 to-plant-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Registrieren</h1>
            <p className="text-gray-500 mt-2">Erstellen Sie Ihr Patientenkonto</p>
          </div>
          <SignupForm />
        </div>
      </section>
      <Footer />
    </>
  );
}
