export default function ProgrammaCliente() {
  const giorni = ['LUN', 'MAR', 'MER', 'GIO', 'VEN']

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <a href="/client" className="text-green-600 text-sm mb-6 block">← Torna indietro</a>
      <h1 className="text-2xl font-bold text-green-700 mb-1">Week 4</h1>
      <p className="text-gray-500 mb-6">Il tuo programma settimanale</p>

      <div className="space-y-4">
        {giorni.map((giorno) => (
          <div key={giorno} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="bg-green-600 px-4 py-2">
              <p className="text-white font-medium">{giorno}</p>
            </div>
            <div className="p-4 space-y-3">

              <div className="border border-gray-100 rounded-lg p-3">
                <p className="text-xs text-gray-400 uppercase mb-2">Riscaldamento</p>
                <p className="text-sm text-gray-700">3 giri: 400mt run, 10 pull up, 15 air squat</p>
              </div>

              <div className="border border-gray-100 rounded-lg p-3">
                <p className="text-xs text-gray-400 uppercase mb-2">Power & Strength</p>
                <p className="text-sm text-gray-700">Pause Back Squat{'\n'}5r x 5s @ 1,25 Kg per lato</p>
                <div className="mt-2 pt-2 border-t border-blue-100 bg-blue-50 rounded p-2">
                  <p className="text-xs text-blue-400 uppercase mb-1">Note di Alice</p>
                  <p className="text-sm text-blue-500">Scendi lenta, risali senza rimbalzare. Pausa vera in buca!</p>
                </div>
                <div className="mt-2 pt-2 border-t border-gray-100">
                  <p className="text-xs text-red-400 uppercase mb-1">Le mie note</p>
                  <textarea
                    className="w-full outline-none text-sm text-red-400 resize-none"
                    rows={2}
                    placeholder="Scrivi le tue note..."
                  />
                </div>
              </div>

              <div className="border border-gray-100 rounded-lg p-3">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-xs text-gray-400 uppercase">Workout</p>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">For Time</span>
                </div>
                <p className="text-sm text-gray-700">21-15-9{'\n'}Toes to Bar{'\n'}Front Squat @ 55 Kg{'\n'}Russian Swing @ 24 Kg</p>
                <div className="mt-2 pt-2 border-t border-blue-100 bg-blue-50 rounded p-2">
                  <p className="text-xs text-blue-400 uppercase mb-1">Note di Alice</p>
                  <p className="text-sm text-blue-500">Almeno 1 min unbroken all'inizio. Non andare troppo forte!</p>
                </div>
                <div className="mt-2 pt-2 border-t border-green-100 bg-green-50 rounded p-2">
                  <p className="text-xs text-green-500 uppercase mb-1">Score</p>
                  <input
                    className="w-full outline-none text-sm text-green-600 font-medium bg-transparent"
                    placeholder="es. 7:19"
                  />
                </div>
                <div className="mt-2 pt-2 border-t border-gray-100">
                  <p className="text-xs text-red-400 uppercase mb-1">Le mie note</p>
                  <textarea
                    className="w-full outline-none text-sm text-red-400 resize-none"
                    rows={2}
                    placeholder="Scrivi le tue note..."
                  />
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      <button className="mt-6 w-full bg-green-600 text-white py-3 rounded-xl font-medium">
        Salva allenamento
      </button>
    </main>
  )
}