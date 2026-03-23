export default function TrainerHome() {
  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-bold text-purple-700 mb-1">Alix Program</h1>
      <p className="text-gray-500 mb-6">I tuoi clienti</p>

      <div className="space-y-3 mb-6">
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-medium text-gray-800">Marco A.</p>
              <p className="text-sm text-gray-400">Week 4 in corso</p>
            </div>
            <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">Attivo</span>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-medium text-gray-800">Sara B.</p>
              <p className="text-sm text-gray-400">Week 2 in corso</p>
            </div>
            <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">Attivo</span>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-medium text-gray-800">Luca R.</p>
              <p className="text-sm text-gray-400">Nessun programma attivo</p>
            </div>
            <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full">Inattivo</span>
          </div>
        </div>
      </div>

      <a href="/nuova-scheda" className="w-full bg-purple-600 text-white py-3 rounded-xl font-medium block text-center">
        + Nuovo programma settimanale
      </a>
    </main>
  )
}