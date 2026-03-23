export default function Allenamento() {
  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <a href="/client" className="text-green-600 text-sm mb-6 block">← Torna indietro</a>
      <h1 className="text-2xl font-bold text-green-700 mb-1">Forza — Settimana A</h1>
      <p className="text-gray-500 mb-6">Registra i pesi di oggi</p>

      <div className="space-y-3">
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <div className="flex justify-between items-center mb-2">
            <p className="font-medium text-gray-800">Squat</p>
            <span className="text-sm text-gray-400">4×8</span>
          </div>
          <input
            className="w-full outline-none border border-gray-200 rounded-lg p-2 text-gray-800 text-sm"
            placeholder="es. 80 kg"
          />
        </div>

        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <div className="flex justify-between items-center mb-2">
            <p className="font-medium text-gray-800">Panca piana</p>
            <span className="text-sm text-gray-400">3×10</span>
          </div>
          <input
            className="w-full outline-none border border-gray-200 rounded-lg p-2 text-gray-800 text-sm"
            placeholder="es. 60 kg"
          />
        </div>

        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <div className="flex justify-between items-center mb-2">
            <p className="font-medium text-gray-800">Stacco</p>
            <span className="text-sm text-gray-400">3×6</span>
          </div>
          <input
            className="w-full outline-none border border-gray-200 rounded-lg p-2 text-gray-800 text-sm"
            placeholder="es. 100 kg"
          />
        </div>
      </div>

      <button className="mt-6 w-full bg-green-600 text-white py-3 rounded-xl font-medium">
        Salva allenamento ✓
      </button>
    </main>
  )
}