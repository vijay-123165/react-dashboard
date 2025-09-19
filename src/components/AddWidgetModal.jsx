import { useState, useEffect } from 'react'

export default function AddWidgetModal({ open, onClose, onSave, category }){
  const [name, setName] = useState('')
  const [text, setText] = useState('')

  useEffect(()=>{
    if(open){ setName(''); setText('') }
  }, [open])

  if(!open) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
      <div className="bg-white rounded p-6 w-full max-w-md">
        <h3 className="text-lg font-bold mb-3">Add widget to: {category?.title}</h3>
        <input className="w-full p-2 border rounded mb-2" placeholder="Widget name" value={name} onChange={e=>setName(e.target.value)} />
        <textarea className="w-full p-2 border rounded mb-3" placeholder="Widget text" value={text} onChange={e=>setText(e.target.value)} />
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-3 py-1">Cancel</button>
          <button onClick={() => {
            if(!name) return alert('Please provide widget name')
            const id = 'w' + Date.now()
            onSave({ id, name, text: text || 'Random text' })
          }} className="px-3 py-1 bg-indigo-600 text-white rounded">Save</button>
        </div>
      </div>
    </div>
  )
}