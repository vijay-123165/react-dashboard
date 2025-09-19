export default function SearchBar({ value, onChange }){
  return (
    <input
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder="Search widgets..."
      className="w-full p-2 rounded border mb-4"
    />
  )
}