import { useEffect, useState } from 'react'
import { useDashboardStore } from '../store'
import CategoryCard from './CategoryCard'
import AddWidgetModal from './AddWidgetModal'
import SearchBar from './SearchBar'

export default function Dashboard({ initialData }){
  const { categories, setInitial, addWidget, removeWidget } = useDashboardStore()

  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [modalCategory, setModalCategory] = useState(null)

  useEffect(()=>{
    if(initialData && categories.length === 0){
      setInitial(initialData.categories)
    }
  }, [])

  const onAddClick = (categoryId) => {
    const cat = categories.find(c=>c.id === categoryId)
    setModalCategory(cat)
    setModalOpen(true)
  }

  return (
    <div>
      <SearchBar value={search} onChange={setSearch} />
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
        {categories.map(cat => (
          <CategoryCard
            key={cat.id}
            category={cat}
            search={search}
            onAddClick={onAddClick}
            onRemoveWidget={removeWidget}
          />
        ))}
      </div>
      <AddWidgetModal
        open={modalOpen}
        onClose={()=>setModalOpen(false)}
        category={modalCategory}
        onSave={(widget)=>{
          addWidget(modalCategory.id, widget)
          setModalOpen(false)
        }}
      />
    </div>
  )
}