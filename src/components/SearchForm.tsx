import { useState, type FormEvent } from 'react'

const MIN_QUERY_LENGTH = 2

interface SearchFormProps {
  /** Вызывается с запросом без пробелов по краям, только если он прошёл проверку. */
  onSearch: (query: string) => void
}

/** Управляемая форма поиска по названию: проверка запроса и ошибка рядом с полем. */
export default function SearchForm({ onSearch }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = value.trim()

    if (query === '') {
      setError('Введите название товара')
      return
    }
    if (query.length < MIN_QUERY_LENGTH) {
      setError('Введите минимум 2 символа')
      return
    }

    setError('')
    onSearch(query)
  }

  return (
    <form className="flex flex-col gap-2" onSubmit={handleSubmit} noValidate>
      <label className="font-medium text-slate-800" htmlFor="search">
        Поиск по названию
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="search"
          className="w-full min-w-0 rounded-md border border-slate-300 px-3 py-2 focus:border-blue-600 focus:outline-none"
          type="search"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          aria-invalid={error !== ''}
          aria-describedby={error ? 'search-error' : undefined}
        />
        <button className="rounded-md bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800" type="submit">
          Найти
        </button>
      </div>
      {error && (
        <p id="search-error" className="text-sm text-red-700" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}
