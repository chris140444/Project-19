import React from 'react';
import { Search, Calendar, ClipboardList, MapPin, ShieldCheck, User } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-medical-500 rounded-lg flex items-center justify-center">
                <ShieldCheck className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">RedMédica</span>
            </div>

            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-600 hover:text-medical-600 transition-colors">Servicios</a>
              <a href="#" className="text-gray-600 hover:text-medical-600 transition-colors">Aseguradoras</a>
              <a href="#" className="text-gray-600 hover:text-medical-600 transition-colors">Médicos</a>
            </nav>

            <div className="flex items-center gap-4">
              <button className="text-gray-600 font-medium hover:text-gray-900">Iniciar Sesión</button>
              <button className="bg-medical-500 text-white px-5 py-2 rounded-full font-medium hover:bg-medical-600 transition-all shadow-lg shadow-medical-500/20">
                Registrarse
              </button>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 bg-gradient-to-b from-medical-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
                Tu salud, <span className="text-medical-500">conectada</span> y simple.
              </h1>
              <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                La plataforma que une aseguradoras, médicos y pacientes en un solo lugar.
                Encuentra especialistas, agenda citas y gestiona tu expediente digital.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-lg mx-auto">
                <div className="relative flex-1">
                  <MapPin className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Tu ubicación..."
                    className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-medical-500 focus:border-transparent outline-none transition-all shadow-sm"
                  />
                </div>
                <button className="bg-medical-500 text-white px-8 py-3 rounded-2xl font-semibold hover:bg-medical-600 transition-all shadow-xl shadow-medical-500/25 flex items-center justify-center gap-2">
                  <Search className="w-5 h-5" />
                  Buscar Médicos
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900">Servicios diseñados para ti</h2>
              <p className="text-gray-500 mt-4">Todo lo que necesitas para gestionar tu atención médica.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Service Card 1 */}
              <div className="p-8 rounded-3xl bg-white border border-gray-100 hover:border-medical-200 hover:shadow-2xl hover:shadow-medical-100/50 transition-all group">
                <div className="w-14 h-14 bg-medical-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-medical-500 transition-colors">
                  <Search className="text-medical-600 w-7 h-7 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Búsqueda Inteligente</h3>
                <p className="text-gray-600 mb-6">Encuentra médicos por especialidad, ubicación y aseguradora disponible.</p>
                <a href="#" className="text-medical-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                  Explorar catálogo <span>→</span>
                </a>
              </div>

              {/* Service Card 2 */}
              <div className="p-8 rounded-3xl bg-white border border-gray-100 hover:border-medical-200 hover:shadow-2xl hover:shadow-medical-100/50 transition-all group">
                <div className="w-14 h-14 bg-medical-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-medical-500 transition-colors">
                  <Calendar className="text-medical-600 w-7 h-7 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Agenda y Pago</h3>
                <p className="text-gray-600 mb-6">Reserva tu cita al instante y realiza el pago de forma segura desde la app.</p>
                <a href="#" className="text-medical-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                  Ver disponibilidad <span>→</span>
                </a>
              </div>

              {/* Service Card 3 */}
              <div className="p-8 rounded-3xl bg-white border border-gray-100 hover:border-medical-200 hover:shadow-2xl hover:shadow-medical-100/50 transition-all group">
                <div className="w-14 h-14 bg-medical-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-medical-500 transition-colors">
                  <ClipboardList className="text-medical-600 w-7 h-7 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Expediente Digital</h3>
                <p className="text-gray-600 mb-6">Accede a tus diagnósticos, recetas y pagos en un historial clínico único.</p>
                <a href="#" className="text-medical-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                  Mi historial <span>→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-gray-50 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="flex-1">
                <span className="text-medical-600 font-bold tracking-widest text-sm uppercase">Para Médicos</span>
                <h2 className="text-4xl font-bold text-gray-900 mt-4 mb-6">Optimiza tu consulta y gestiona tus pacientes.</h2>
                <div className="space-y-4">
                  {[
                    "Control total de tu agenda diaria.",
                    "Sincronización directa con aseguradoras.",
                    "Expedientes clínicos automatizados.",
                    "Pagos recibidos de forma puntual."
                  ].map((benefit, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-medical-100 rounded-full flex items-center justify-center">
                        <ShieldCheck className="text-medical-600 w-3 h-3" />
                      </div>
                      <p className="text-gray-700">{benefit}</p>
                    </div>
                  ))}
                </div>
                <button className="mt-10 bg-gray-900 text-white px-8 py-3 rounded-2xl font-semibold hover:bg-gray-800 transition-all shadow-xl">
                  Unirse como Médico
                </button>
              </div>
              <div className="flex-1 relative">
                <div className="w-full h-[400px] bg-medical-200 rounded-[40px] rotate-3 relative z-10 overflow-hidden shadow-2xl">
                   <div className="absolute inset-0 bg-gradient-to-br from-medical-400 to-medical-600 flex items-center justify-center text-white p-12">
                      <div className="text-center">
                        <User className="w-20 h-20 mx-auto mb-6 opacity-50" />
                        <p className="text-2xl font-medium">Panel de Control Médico</p>
                        <p className="opacity-70 mt-2">Próximamente disponible</p>
                      </div>
                   </div>
                </div>
                <div className="absolute inset-0 bg-medical-100 rounded-[40px] -rotate-3"></div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-medical-500 rounded flex items-center justify-center">
              <ShieldCheck className="text-white w-4 h-4" />
            </div>
            <span className="text-lg font-bold text-gray-900">RedMédica</span>
          </div>
          <p className="text-gray-500 text-sm">© 2024 RedMédica MVP. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-medical-500 transition-colors text-sm">Términos</a>
            <a href="#" className="text-gray-400 hover:text-medical-500 transition-colors text-sm">Privacidad</a>
            <a href="#" className="text-gray-400 hover:text-medical-500 transition-colors text-sm">Contacto</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
