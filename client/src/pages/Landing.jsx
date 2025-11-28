import React from 'react';
import { FileText, ArrowRight, CheckCircle, PieChart, Users, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

function Landing() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Navigation */}
      <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-blue-500">
                Vaido Pasiūlymai
              </span>
            </Link>
            <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-600">
              <a href="#" className="hover:text-blue-600 transition-colors">Produktai</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Sprendimai</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Kainos</a>
            </div>
            <div className="flex items-center gap-4">
              <button className="text-gray-600 hover:text-blue-600 font-medium text-sm hidden sm:block">
                Prisijungti
              </button>
              <Link to="/dashboard" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40">
                Išbandyti nemokamai
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100 via-white to-white"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-medium mb-8 border border-blue-100">
            <Star className="w-4 h-4 fill-blue-700" />
            <span>Naujas dizainas ir funkcijos</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-6 max-w-4xl">
            Kurkite profesionalius <span className="text-blue-600">pasiūlymus</span> per kelias sekundes
          </h1>
          <p className="text-xl text-gray-500 mb-10 max-w-2xl leading-relaxed">
            Padidinkite pardavimus naudodami mūsų automatizuotą įrankį. Gražus dizainas, lengvas valdymas ir greiti rezultatai.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link to="/dashboard" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-2">
              Pradėti dabar
              <ArrowRight className="w-5 h-5" />
            </Link>
            <button className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 px-8 py-4 rounded-xl text-lg font-bold transition-all flex items-center justify-center gap-2">
              Žiūrėti demonstraciją
            </button>
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Viskas, ko reikia sėkmei</h2>
            <p className="text-lg text-gray-500">Mūsų platforma sukurta taupyti jūsų laiką ir didinti konversijas.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-6">
                <PieChart className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Analitika</h3>
              <p className="text-gray-500">
                Stebėkite, kaip klientai peržiūri jūsų pasiūlymus ir gaukite įžvalgas realiuoju laiku.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
                <CheckCircle className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Automatizacija</h3>
              <p className="text-gray-500">
                Pamirškite rankinį darbą. Generuokite dokumentus automatiškai pagal šablonus.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-rose-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Komandinis darbas</h3>
              <p className="text-gray-500">
                Dirbkite kartu su komanda, dalinkitės šablonais ir valdykite prieigas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500">
          <p>© 2025 Vaido Pasiūlymai. Visos teisės saugomos.</p>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
