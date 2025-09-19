import Dashboard from './components/Dashboard'
import sample from './data.json'

export default function App(){
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4 text-center">Dynamic Dashboard</h1>
        <Dashboard initialData={sample} />
      </div>
    </div>
  )
}
