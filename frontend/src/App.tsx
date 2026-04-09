import { useState } from 'react';
import { AppointmentForm } from './components/appointments/AppointmentForm';
import { AppointmentList } from './components/appointments/AppointmentList';
import { Scissors, Sparkles } from 'lucide-react';

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleAppointmentCreated = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-slate-50 relative overflow-x-hidden selection:bg-indigo-100 selection:text-indigo-900">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-200/20 blur-[120px] rounded-full animate-pulse [animation-delay:2s]" />
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto min-h-screen flex flex-col p-4 sm:p-6 lg:p-10">

        {/* Header */}
        <header className="mb-12 flex flex-col items-center justify-center text-center space-y-4">
          <div className="group relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
            <div className="relative w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center border border-slate-100">
              <Scissors className="w-8 h-8 text-indigo-600" />
            </div>
            <div className="absolute -top-2 -right-2 bg-indigo-500 text-white p-1 rounded-lg shadow-lg">
              <Sparkles className="w-3 h-3" />
            </div>
          </div>

          <div className="space-y-1">
            <h1 className="text-5xl font-black tracking-tight text-slate-900 sm:text-6xl">
              Book<span className="text-indigo-600">It</span>
            </h1>
            <p className="text-slate-500 font-semibold tracking-wide uppercase text-xs">
              Elite Appointment Management System
            </p>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 min-h-0">
          {/* Left Column - Form Section */}
          <div className="lg:col-span-5 xl:col-span-4 flex flex-col min-h-0">
            <AppointmentForm onSuccess={handleAppointmentCreated} />

            <div className="mt-8 p-6 bg-indigo-900 rounded-3xl text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-700">
                <Scissors className="w-24 h-24" />
              </div>
              <h4 className="text-lg font-bold mb-2 relative z-10">¿Necesitas ayuda?</h4>
              <p className="text-indigo-100 text-sm font-medium relative z-10 leading-relaxed">
                Nuestro sistema está optimizado para brindarte la mejor experiencia de usuario.
              </p>
            </div>
          </div>

          {/* Right Column - Agenda Section */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col min-h-0">
            <AppointmentList refreshTrigger={refreshTrigger} />
          </div>
        </main>

        <footer className="mt-12 text-center">
          <p className="text-slate-400 text-sm font-bold tracking-widest uppercase">
            &copy; 2026 BookIt Professional • All rights reserved
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
