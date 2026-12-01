import { useEffect, useState } from 'react'
import './App.css'
import type { Character, CharactersResponse } from './types'
import { getCharacters, getAllCharacters } from './api/simpsons'
import CharacterCard from './components/CharacterCard'
import CharacterDetail from './components/CharacterDetail'

function App() {
  const [data, setData] = useState<CharactersResponse | null>(null)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Character | null>(null)
  const [all, setAll] = useState<Character[] | null>(null)
  const [loadingAll, setLoadingAll] = useState(false)

  useEffect(() => {
    setLoading(true)
    setError(null)
    getCharacters(page)
      .then(setData)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [page])

  function handleSearch(value: string) {
    setSearch(value)
    // La primera vez que se busca, se descargan todos los personajes (una sola vez)
    if (value.trim() !== '' && !all && !loadingAll) {
      setLoadingAll(true)
      getAllCharacters()
        .then(setAll)
        .catch((err: Error) => setError(err.message))
        .finally(() => setLoadingAll(false))
    }
  }

  const isSearching = search.trim() !== ''

  const results = isSearching
    ? (all ?? []).filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
      )
    : data?.results ?? []

  const showLoading = loading || (isSearching && loadingAll)

  return (
    <main>
      <h1>Personajes de Los Simpson</h1>
      {data && <p>Total de personajes: {data.count}</p>}

      <input
        className="search"
        type="text"
        placeholder="Buscar personaje..."
        value={search}
        onChange={(e) => handleSearch(e.target.value)}
      />

      {showLoading && (
        <p>{isSearching ? 'Buscando en todos los personajes...' : 'Cargando...'}</p>
      )}
      {error && <p className="error">{error}</p>}

      {!showLoading && !error && (
        <>
          {isSearching && <p>{results.length} resultado(s) para "{search}"</p>}

          <div className="grid">
            {results.map((c) => (
              <CharacterCard key={c.id} character={c} onSelect={setSelected} />
            ))}
          </div>

          {results.length === 0 && <p>No hay resultados</p>}

          {!isSearching && (
            <div className="pagination">
              <button disabled={page === 1} onClick={() => setPage(page - 1)}>
                Anterior
              </button>
              <span>Página {page} de {data?.pages}</span>
              <button disabled={page === data?.pages} onClick={() => setPage(page + 1)}>
                Siguiente
              </button>
            </div>
          )}
        </>
      )}

      {selected && (
        <CharacterDetail character={selected} onClose={() => setSelected(null)} />
      )}
    </main>
  )
}

export default App
