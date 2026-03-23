export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      <h1 className="text-3xl font-bold text-purple-700 mb-2">FitApp</h1>
      <p className="text-gray-500 mb-8">La tua app di allenamento</p>

      <div className="flex gap-4">
        <a href="/trainer" className="bg-purple-600 text-white px-6 py-3 rounded-xl font-medium">
          Sono l'allenatrice
        </a>
        <a href="/client" className="bg-green-600 text-white px-6 py-3 rounded-xl font-medium">
          Sono un cliente
        </a>
      </div>
    </main>
  )
}