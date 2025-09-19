import WidgetCard from './WidgetCard'

export default function CategoryCard({ category, search, onAddClick, onRemoveWidget }){
  const filtered = category.widgets.filter(w =>
    !search || (
      w.name.toLowerCase().includes(search.toLowerCase()) ||
      w.text.toLowerCase().includes(search.toLowerCase())
    )
  )

  return (
    <div className="p-4 bg-gray-50 rounded">
      <div className="flex justify-between mb-3">
        <h3 className="text-lg font-bold">{category.title}</h3>
        <button onClick={() => onAddClick(category.id)} className="px-3 py-1 bg-indigo-600 text-white rounded">+ Add Widget</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.length === 0 && <div className="text-gray-500">No widgets found</div>}
        {filtered.map(w => (
          <WidgetCard key={w.id} widget={w} onRemove={(wid) => onRemoveWidget(category.id, wid)} />
        ))}
      </div>
    </div>
  )
}