export default function WidgetCard({ widget, onRemove }){
  return (
    <div className="bg-white rounded shadow p-3 relative">
      <button onClick={() => onRemove(widget.id)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500">✕</button>
      <h4 className="font-semibold">{widget.name}</h4>
      <p className="text-sm mt-2">{widget.text}</p>
    </div>
  )
}