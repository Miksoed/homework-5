import { useState, type FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = value.trim()
    if (query === '') return setError('Введите название товара')
    if (query.length < 2) return setError('Введите минимум 2 символа')
    setError('')
    onSearch(query)
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          aria-label="Название товара"
          placeholder="Название товара"
          className="min-w-0 flex-1 rounded-md border border-slate-300 bg-white px-3 py-2"
        />
        <button type="submit" className="rounded-md bg-teal-700 px-5 py-2 text-white">Найти</button>
      </div>
      {error && <p role="alert" className="mt-2 text-red-700">{error}</p>}
    </form>
  )
}
