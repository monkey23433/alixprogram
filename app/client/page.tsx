export default function ProgrammaCliente() {
  const giorni = [
    {
      nome: 'LUN',
      riscaldamento: '3 giri: 400mt run, 10 pull up, 15 air squat',
      strength: {
        esercizi: [
          { nome: 'Pause Back Squat', dettaglio: '5r x 5s @ 1,25 Kg per lato' },
          { nome: 'Strict Hspu', dettaglio: '3 mt HSW' },
          { nome: 'T30 Row', dettaglio: 'Active Rest - 1 Rest' },
        ],
        noteAlice: 'Scendi lenta, risali senza rimbalzare. Pausa vera in buca!',
      },
      workout: {
        formato: 'For Time',
        esercizi: [
          { nome: 'Toes to Bar', dettaglio: '21-15-9' },
          { nome: 'Front Squat', dettaglio: '@ 55 Kg' },
          { nome: 'Russian Swing', dettaglio: '@ 24 Kg' },
        ],
        noteAlice: 'Almeno 1 min unbroken. Non andare troppo forte!',
      },
    },
  ]

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <a href="/client" className="text-green-600 text-sm mb-6 block">← Torna indietro</a>
      <h1 className="text-2xl font-bold text-green-700 mb-1">Week 4</h1>
      <p className="text-gray-500 mb-6">Il tuo programma settimanale</p>

      <div className="space-y-4">
        {giorni.map((giorno) => (
          <div key={giorno.nome} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="bg-green-600 px-4 py-2">
              <p className="text-white font-medium">{giorno.nome}</p>
            </div>
            <div className="p-4 space-y-3">

              <div className="border border-gray-100 rounded-lg p-3">
                <p className="text-xs text-gray-400 uppercase mb-2">Riscaldamento</p>
                <p className="text-sm text-gray-700">{giorno.riscaldamento}</p>
              </div>

              <div className="border border-gray-100 rounded-lg p-3">
                <p className="text-xs text-gray-400 uppercase mb-3">Power & Strength</p>
                <div className="space-y-2 mb-3">
                  {giorno.strength.esercizi.map((es, i) => (
                    <div key={i} className="flex justify-between items-center py-1 border-b border-gray-50">
                      <p className="text-sm font-medium text-gray-800">{es.nome}</p>
                      <p className="text-sm text-gray-500">{es.dettaglio}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-blue-50 rounded p-2 mb-2">
                  <p className="text-xs text-blue-400 uppercase mb-1">Note di Alice</p>
                  <p className="text-sm text-blue-500">{giorno.strength.noteAlice}</p>
                </div>
                <div className="mb-2">
                  <p className="text-xs text-red-400 uppercase mb-1">Le mie note</p>
                  <textarea className="w-full outline-none text-sm text-red-400 resize-none" rows={2} placeholder="Scrivi le tue note..." />
                </div>
                <div className="border border-dashed border-gray-200 rounded-lg p-3 text-center">
                  <p className="text-xs text-gray-400 uppercase mb-2">Carica video</p>
                  <label className="cursor-pointer">
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 text-lg">+</div>
                      <p className="text-xs text-gray-400">Tocca per caricare un video</p>
                    </div>
                    <input type="file" accept="video/*" className="hidden" />
                  </label>
                </div>
              </div>

              <div className="border border-gray-100 rounded-lg p-3">
                <div className="flex justify-between items-center mb-3">
                  <p className="text-xs text-gray-400 uppercase">Workout</p>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">{giorno.workout.formato}</span>
                </div>
                <div className="space-y-2 mb-3">
                  {giorno.workout.esercizi.map((es, i) => (
                    <div key={i} className="flex justify-between items-center py-1 border-b border-gray-50">
                      <p className="text-sm font-medium text-gray-800">{es.nome}</p>
                      <p className="text-sm text-gray-500">{es.dettaglio}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-blue-50 rounded p-2 mb-2">
                  <p className="text-xs text-blue-400 uppercase mb-1">Note di Alice</p>
                  <p className="text-sm text-blue-500">{giorno.workout.noteAlice}</p>
                </div>
                <div className="bg-green-50 rounded p-2 mb-2">
                  <p className="text-xs text-green-500 uppercase mb-1">Score</p>
                  <input className="w-full outline-none text-sm text-green-600 font-medium bg-transparent" placeholder="es. 7:19" />
                </div>
                <div className="mb-2">
                  <p className="text-xs text-red-400 uppercase mb-1">Le mie note</p>
                  <textarea className="w-full outline-none text-sm text-red-400 resize-none" rows={2} placeholder="Scrivi le tue note..." />
                </div>
                <div className="border border-dashed border-gray-200 rounded-lg p-3 text-center">
                  <p className="text-xs text-gray-400 uppercase mb-2">Carica video</p>
                  <label className="cursor-pointer">
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 text-lg">+</div>
                      <p className="text-xs text-gray-400">Tocca per caricare un video</p>
                    </div>
                    <input type="file" accept="video/*" className="hidden" />
                  </label>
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