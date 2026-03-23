export default function NuovaScheda() {
  const giorni = ['LUN', 'MAR', 'MER', 'GIO', 'VEN']

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <a href="/trainer" className="text-purple-600 text-sm mb-6 block">← Torna indietro</a>
      <h1 className="text-2xl font-bold text-purple-700 mb-1">Nuovo programma</h1>

      <div className="bg-white rounded-xl p-4 border border-gray-200 mb-6">
        <label className="text-sm text-gray-500 block mb-1">Nome settimana</label>
        <input className="w-full outline-none text-gray-800 font-medium text-lg" placeholder="es. Week 4" />
      </div>

      <div className="space-y-4">
        {giorni.map((giorno) => (
          <div key={giorno} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="bg-purple-600 px-4 py-2">
              <p className="text-white font-medium">{giorno}</p>
            </div>
            <div className="p-4 space-y-3">

              <div className="border border-gray-100 rounded-lg p-3">
                <p className="text-xs text-gray-400 uppercase mb-2">Riscaldamento</p>
                <textarea className="w-full outline-none text-sm text-gray-700 resize-none" rows={2} placeholder="Descrivi il riscaldamento..." />
              </div>

              <div className="border border-gray-100 rounded-lg p-3">
                <p className="text-xs text-gray-400 uppercase mb-2">Power & Strength</p>
                <textarea className="w-full outline-none text-sm text-gray-700 resize-none" rows={3} placeholder="Aggiungi esercizi, serie, reps, percentuali..." />
                <div className="mt-2 pt-2 border-t border-gray-100">
                  <p className="text-xs text-blue-400 uppercase mb-1">Note Alice</p>
                  <textarea className="w-full outline-none text-sm text-blue-500 resize-none" rows={2} placeholder="Le tue note tecniche..." />
                </div>
                <div className="mt-2 pt-2 border-t border-gray-100">
                  <p className="text-xs text-red-400 uppercase mb-1">Note cliente</p>
                  <textarea className="w-full outline-none text-sm text-red-400 resize-none" rows={2} placeholder="Note personali del cliente..." />
                </div>
              </div>

              <div className="border border-gray-100 rounded-lg p-3">
                <p className="text-xs text-gray-400 uppercase mb-2">Workout</p>
                <div className="mb-2">
                  <select className="outline-none text-sm text-gray-600 bg-gray-50 rounded px-2 py-1 border border-gray-200">
                    <option>For Time</option>
                    <option>AMRAP</option>
                    <option>EMOM</option>
                    <option>Round of</option>
                    <option>Not For Time</option>
                    <option>Tabata</option>
                  </select>
                </div>
                <textarea className="w-full outline-none text-sm text-gray-700 resize-none" rows={3} placeholder="Esercizi del workout..." />
                <div className="mt-2 pt-2 border-t border-gray-100">
                  <p className="text-xs text-blue-400 uppercase mb-1">Note Alice</p>
                  <textarea className="w-full outline-none text-sm text-blue-500 resize-none" rows={2} placeholder="Le tue note tecniche..." />
                </div>
                <div className="mt-2 pt-2 border-t border-gray-100">
                  <p className="text-xs text-green-500 uppercase mb-1">Score</p>
                  <input className="w-full outline-none text-sm text-green-600 font-medium" placeholder="es. 7:19 / 5 rounds + 3 reps / 80 kg..." />
                </div>
                <div className="mt-2 pt-2 border-t border-gray-100">
                  <p className="text-xs text-red-400 uppercase mb-1">Note cliente</p>
                  <textarea className="w-full outline-none text-sm text-red-400 resize-none" rows={2} placeholder="Note personali del cliente..." />
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      <button className="mt-6 w-full bg-purple-600 text-white py-3 rounded-xl font-medium">
        Salva programma
      </button>
    </main>
  )
}