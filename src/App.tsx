import { useEffect, useState } from 'react'
import './App.css'
import type { Character, CharactersResponse } from './types'
import { getCharacters } from './api/simpsons'
import CharacterCard from './components/CharacterCard'
import CharacterDetail from './components/CharacterDetail'

function App() {
  const [data, setData] = useState<CharactersResponse | null>(null)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Character | null>(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    getCharacters(page)
      .then(setData)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [page])

  const filtered =
    data?.results.filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase())
    ) ?? []

  return (
    <main>
      <h1>Personajes de Los Simpson</h1>

      <input
        className="search"
        type="text"
        placeholder="Buscar en esta página..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p>Cargando...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <>
          <div className="grid">
            {filtered.map((c) => (
              <CharacterCard key={c.id} character={c} onSelect={setSelected} />
            ))}
          </div>

          {filtered.length === 0 && <p>No hay resultados</p>}

          <div className="pagination">
            <button disabled={page === 1} onClick={() => setPage(page - 1)}>
              Anterior
            </button>
            <span>Página {page} de {data?.pages}</span>
            <button disabled={page === data?.pages} onClick={() => setPage(page + 1)}>
              Siguiente
            </button>
          </div>
        </>
      )}

      {selected && (
        <CharacterDetail character={selected} onClose={() => setSelected(null)} />
      )}
    </main>
  )
}

export default App
